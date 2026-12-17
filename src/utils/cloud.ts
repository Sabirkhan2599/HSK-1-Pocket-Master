// Optional student accounts and cloud sync, using Supabase.
//
// The app never depends on this: progress is always saved on the device first, and the cloud
// copy is a bonus. If Supabase is not set up (no environment variables), slow, or unreachable
// (for example on some networks in mainland China), everything keeps working locally and sync
// simply tries again later.
//
// The Supabase library is only downloaded when someone opens the sign-in form or is already
// signed in, so learners who never use accounts never contact Supabase at all.

import type { Session, SupabaseClient } from '@supabase/supabase-js';
import { resetInstallAnswer } from './install';
import {
  clearAllProgress,
  createDefaultStats,
  DEFAULT_SETTINGS,
  loadSettings,
  loadUserStats,
  loadWordProgressMap,
  loadWritingRecords,
  onLocalDataChange,
  saveSettings,
  saveUserStats,
  saveWordProgressMap,
  saveWritingRecords
} from './storage';
import { CLOUD_DATA_VERSION, CloudData, compactProgress, mergeCloudData, parseCloudData, SyncBase } from './sync';
import {
  blobToDataUrl,
  clearLocalAvatar,
  clearPendingAvatar,
  dataUrlToBlob,
  getLocalAvatar,
  pendingAvatarChange,
  setLocalAvatar
} from './avatar';

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim();
const SUPABASE_KEY = (
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ||
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)
)?.trim();
/** Set to "true" once Supabase can send emails to anyone (custom SMTP), to offer "Forgot password". */
export const PASSWORD_RESET_ENABLED = import.meta.env.VITE_SUPABASE_EMAIL_ENABLED === 'true';

/** True when the site has Supabase keys. Without them the account card is hidden. */
export const cloudConfigured = Boolean(SUPABASE_URL && SUPABASE_KEY);

const TABLE = 'study_progress';
/** Private Storage bucket for profile photos: one file per learner, at <user id>/avatar.jpg. */
const AVATAR_BUCKET = 'avatars';
const avatarPath = (uid: string) => `${uid}/avatar.jpg`;
const OWNER_KEY = 'hsk_cloud_owner_v1';
const BASE_KEY = 'hsk_cloud_base_v1';
const PUSH_DELAY_MS = 4000;
// Generous: Supabase can be slow from mainland China.
const REQUEST_TIMEOUT_MS = 25000;
const PHOTO_TIMEOUT_MS = 45000;
const FOCUS_SYNC_MIN_GAP_MS = 60000;

// ---------- State that the account card shows ----------

export type SyncStatus = 'off' | 'syncing' | 'synced' | 'offline' | 'error';

export interface AccountState {
  /** False until we know whether someone is signed in. */
  ready: boolean;
  email: string | null;
  name: string | null;
  status: SyncStatus;
  lastSyncedAt: string | null;
  message: string | null;
  /** The learner opened a password-reset link and should choose a new password. */
  recovering: boolean;
}

let state: AccountState = {
  ready: !cloudConfigured,
  email: null,
  name: null,
  status: 'off',
  lastSyncedAt: null,
  message: null,
  recovering: false
};
const stateListeners = new Set<() => void>();

function setState(patch: Partial<AccountState>) {
  state = { ...state, ...patch };
  stateListeners.forEach((l) => l());
}

export function getAccountState(): AccountState {
  return state;
}

export function subscribeAccount(listener: () => void): () => void {
  stateListeners.add(listener);
  return () => stateListeners.delete(listener);
}

// ---------- Supabase client (loaded on demand) ----------

let clientPromise: Promise<SupabaseClient> | null = null;
let userId: string | null = null;

function getClient(): Promise<SupabaseClient> {
  if (!cloudConfigured) return Promise.reject(new Error('Accounts are not set up on this site yet.'));
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) => {
      const client = createClient(SUPABASE_URL!, SUPABASE_KEY!, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          // PKCE puts the code from email links in ?code=..., which does not clash with the app's #/ routes.
          flowType: 'pkce',
          detectSessionInUrl: true
        }
      });
      client.auth.onAuthStateChange((event, session) => {
        // Defer: Supabase asks that no other Supabase calls run inside this callback.
        setTimeout(() => handleSession(event, session), 0);
      });
      return client;
    });
  }
  return clientPromise;
}

/** Supabase keeps the session in localStorage under sb-<project>-auth-token. */
function hasStoredSession(): boolean {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i) || '';
      if (key.startsWith('sb-') && key.endsWith('-auth-token')) return true;
    }
  } catch {
    // Storage blocked: treat as signed out.
  }
  return false;
}

function cameFromEmailLink(): boolean {
  return new URLSearchParams(window.location.search).has('code');
}

/** Remove ?code=... from the address bar after Supabase has used it. */
function cleanUrl() {
  if (window.location.search) {
    window.history.replaceState(null, '', window.location.pathname + window.location.hash);
  }
}

// ---------- Talking to the app ----------

let onRemoteApplied: (() => void) | null = null;
let started = false;

/**
 * Call once when the app starts. `reload` is called after progress from the cloud has been
 * merged into this device, so the screens can show it.
 */
export function startCloud(reload: () => void) {
  onRemoteApplied = reload;
  if (started || !cloudConfigured) return;
  started = true;

  if (hasStoredSession() || cameFromEmailLink()) {
    getClient().catch(() => setState({ ready: true, status: 'offline' }));
  } else {
    setState({ ready: true });
  }

  onLocalDataChange(schedulePush);
  window.addEventListener('online', () => userId && void syncNow());
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !userId) return;
    const last = state.lastSyncedAt ? Date.parse(state.lastSyncedAt) : 0;
    if (Date.now() - last > FOCUS_SYNC_MIN_GAP_MS) void syncNow();
  });
}

/** Load Supabase early, e.g. when the sign-in form opens, so signing in feels quick. */
export function preloadCloud() {
  if (cloudConfigured) getClient().catch(() => undefined);
}

async function handleSession(event: string, session: Session | null) {
  if (cameFromEmailLink()) cleanUrl();
  if (event === 'PASSWORD_RECOVERY') setState({ recovering: true });

  const user = session?.user ?? null;
  const previousUser = userId;
  userId = user?.id ?? null;
  const name = (user?.user_metadata?.display_name as string | undefined) || null;
  setState({ ready: true, email: user?.email ?? null, name });

  if (!user) {
    setState({ status: 'off', lastSyncedAt: null });
    return;
  }
  if (previousUser !== user.id) {
    // Progress on this device belonged to someone else (a shared computer): don't mix it in.
    const owner = readLocal(OWNER_KEY);
    if (owner && owner !== user.id) {
      writeLocal(BASE_KEY, null);
      await syncNow({ replaceLocal: true });
    } else {
      await syncNow();
    }
    // Greet the student by the name on their account if the app doesn't have one yet.
    if (name && !loadSettings().userName) {
      saveSettings({ ...loadSettings(), userName: name.split(/\s+/)[0].slice(0, 30) });
      onRemoteApplied?.();
    }
  }
}

// ---------- Sign in, sign up, sign out ----------

/** Turn Supabase's error messages into plain language. */
export function friendlyAuthError(err: unknown): string {
  const raw = err && typeof err === 'object' && 'message' in err ? String((err as { message: unknown }).message) : String(err ?? '');
  const msg = raw.toLowerCase();
  if (msg.includes('invalid login credentials')) return 'That email and password don’t match. Check them and try again.';
  if (msg.includes('already registered') || msg.includes('already been registered'))
    return 'This email already has an account. Sign in instead.';
  if (msg.includes('password should be') || msg.includes('weak password'))
    return 'Choose a longer password: at least 8 characters.';
  if (msg.includes('email not confirmed')) return 'Please confirm your email first: open the link we sent you.';
  if (msg.includes('rate limit') || msg.includes('too many'))
    return 'Too many tries in a short time. Wait a few minutes and try again.';
  if (msg.includes('not authorized')) return 'Emails can’t be sent from this site yet. Ask the app’s maker for help.';
  if (msg.includes('failed to fetch') || msg.includes('network') || msg.includes('timeout') || msg.includes('abort'))
    return 'Can’t reach the account server right now. Your progress is safe on this device. Try again later.';
  return raw || 'Something went wrong. Please try again.';
}

export async function signUp(email: string, password: string, displayName: string): Promise<{ needsEmailConfirm: boolean }> {
  const client = await getClient();
  const { data, error } = await client.auth.signUp({
    email: email.trim(),
    password,
    options: {
      data: displayName.trim() ? { display_name: displayName.trim() } : undefined,
      emailRedirectTo: window.location.origin + '/'
    }
  });
  if (error) throw error;
  if (data.session) resetInstallAnswer();
  // When "Confirm email" is turned off in Supabase, the learner is signed in straight away.
  return { needsEmailConfirm: !data.session };
}

export async function signIn(email: string, password: string): Promise<void> {
  const client = await getClient();
  const { error } = await client.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw error;
  // A fresh sign-in asks once more to add the app to the home screen.
  resetInstallAnswer();
}

export async function sendPasswordReset(email: string): Promise<void> {
  const client = await getClient();
  const { error } = await client.auth.resetPasswordForEmail(email.trim(), {
    redirectTo: window.location.origin + '/'
  });
  if (error) throw error;
}

export async function setNewPassword(password: string): Promise<void> {
  const client = await getClient();
  const { error } = await client.auth.updateUser({ password });
  if (error) throw error;
  setState({ recovering: false });
}

/** Sign out. With `clearDevice`, also remove this learner's progress from this device. */
export async function signOut(clearDevice: boolean): Promise<void> {
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = null;
  // Save anything not yet uploaded before signing out.
  if (userId && pendingPush) await syncNow().catch(() => undefined);
  const client = await getClient();
  await client.auth.signOut({ scope: 'local' }).catch(() => undefined);
  userId = null;
  resetInstallAnswer();
  writeLocal(BASE_KEY, null);
  if (clearDevice) {
    writeLocal(OWNER_KEY, null);
    clearAllProgress();
    clearLocalAvatar({ pending: false });
    onRemoteApplied?.();
  }
  setState({ email: null, name: null, status: 'off', lastSyncedAt: null, message: null, recovering: false });
}

/** Delete the account and its cloud copy. Progress on this device stays. */
export async function deleteAccount(): Promise<void> {
  const client = await getClient();
  // Remove the profile photo first: deleting the account does not delete Storage files.
  if (userId) await withTimeout(client.storage.from(AVATAR_BUCKET).remove([avatarPath(userId)])).catch(() => undefined);
  const { error } = await client.rpc('delete_my_account');
  if (error) throw error;
  await client.auth.signOut({ scope: 'local' }).catch(() => undefined);
  userId = null;
  writeLocal(BASE_KEY, null);
  writeLocal(OWNER_KEY, null);
  setState({ email: null, name: null, status: 'off', lastSyncedAt: null, message: null });
}

// ---------- Sync ----------

let pushTimer: ReturnType<typeof setTimeout> | null = null;
let pendingPush = false;
let syncing: Promise<void> | null = null;
let applyingRemote = false;

const RETRY_MIN_MS = 30000;
const RETRY_MAX_MS = 10 * 60000;
let retryDelay = RETRY_MIN_MS;
let retryTimer: ReturnType<typeof setTimeout> | null = null;

/** After a failed sync, try again later, waiting longer each time (30 s, 1 min, 2 min … up to 10 min). */
function scheduleRetry() {
  if (retryTimer || !userId) return;
  retryTimer = setTimeout(() => {
    retryTimer = null;
    void syncNow();
  }, retryDelay);
  retryDelay = Math.min(retryDelay * 2, RETRY_MAX_MS);
}

function schedulePush() {
  if (applyingRemote || !userId) return;
  pendingPush = true;
  if (pushTimer) clearTimeout(pushTimer);
  pushTimer = setTimeout(() => {
    pushTimer = null;
    void syncNow();
  }, PUSH_DELAY_MS);
}

function readLocal(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeLocal(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    // Ignore: sync still works, it just can't remember the last-sync point.
  }
}

function readBase(): SyncBase | undefined {
  const raw = readLocal(BASE_KEY);
  if (!raw) return undefined;
  try {
    return JSON.parse(raw) as SyncBase;
  } catch {
    return undefined;
  }
}

function localSnapshot(): CloudData {
  return {
    version: CLOUD_DATA_VERSION,
    savedAt: new Date().toISOString(),
    progress: compactProgress(loadWordProgressMap()),
    stats: loadUserStats(),
    settings: loadSettings(),
    writing: loadWritingRecords()
  };
}

function applyLocally(data: CloudData) {
  applyingRemote = true;
  try {
    // Words not in the cloud copy are blank; loadWordProgressMap fills them back in.
    saveWordProgressMap(data.progress, { silent: true });
    loadWordProgressMap();
    saveUserStats(data.stats, { silent: true });
    saveSettings(data.settings, { silent: true });
    saveWritingRecords(data.writing ?? {}, { silent: true });
  } finally {
    applyingRemote = false;
  }
  onRemoteApplied?.();
}

function withTimeout<T>(promise: PromiseLike<T>, ms = REQUEST_TIMEOUT_MS): Promise<T> {
  return Promise.race([
    Promise.resolve(promise),
    new Promise<T>((_, reject) => setTimeout(() => reject(new Error('timeout')), ms))
  ]);
}

interface SyncOptions {
  /** Upload this device's progress as it is, replacing the cloud copy (after a reset or a restored backup). */
  replaceRemote?: boolean;
  /** Take the cloud copy as it is, replacing this device's progress (someone else used this device before). */
  replaceLocal?: boolean;
}

/** Download the cloud copy, merge it with this device, save the result in both places. */
export function syncNow(options: SyncOptions = {}): Promise<void> {
  if (!userId) return Promise.resolve();
  // One sync at a time; a second request waits and then runs again with the newest data.
  const run = async () => {
    const uid = userId;
    if (!uid) return;
    pendingPush = false;
    setState({ status: 'syncing', message: null });
    try {
      const client = await getClient();
      let merged: CloudData;

      if (options.replaceRemote) {
        merged = localSnapshot();
      } else {
        const { data, error } = await withTimeout(
          client.from(TABLE).select('data').eq('user_id', uid).maybeSingle()
        );
        if (error) throw error;
        const remote = parseCloudData(data?.data);
        if (options.replaceLocal) {
          // The photo on this device belongs to someone else too.
          clearLocalAvatar({ pending: false });
          // Nothing in the cloud yet for this learner: start them fresh on this device.
          merged = remote ?? {
            version: CLOUD_DATA_VERSION,
            savedAt: new Date().toISOString(),
            progress: {},
            stats: createDefaultStats(),
            settings: { ...DEFAULT_SETTINGS, currentLevel: loadSettings().currentLevel },
            writing: {}
          };
        } else {
          merged = remote ? mergeCloudData(localSnapshot(), remote, readBase()) : localSnapshot();
        }
        if (uid !== userId) return; // Signed out meanwhile.
        merged = await syncAvatar(client, uid, merged);
        if (uid !== userId) return;
        applyLocally(merged);
      }
      if (options.replaceRemote) merged = await syncAvatar(client, uid, merged);

      const { error: upsertError } = await withTimeout(
        client.from(TABLE).upsert({ user_id: uid, data: merged, updated_at: new Date().toISOString() })
      );
      if (upsertError) throw upsertError;

      writeLocal(OWNER_KEY, uid);
      writeLocal(
        BASE_KEY,
        JSON.stringify({
          xp: merged.stats.xp,
          totalQuizzesTaken: merged.stats.totalQuizzesTaken,
          totalGamesPlayed: merged.stats.totalGamesPlayed
        } satisfies SyncBase)
      );
      retryDelay = RETRY_MIN_MS;
      setState({ status: 'synced', lastSyncedAt: new Date().toISOString(), message: null });
    } catch (err) {
      pendingPush = true;
      const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
      const raw = err && typeof err === 'object' && 'message' in err ? String((err as { message: unknown }).message) : String(err);
      const text = raw.toLowerCase();
      const network = offline || text.includes('fetch') || text.includes('network') || text.includes('timeout');
      setState({
        status: network ? 'offline' : 'error',
        message: network
          ? 'Saved on this device. It uploads automatically when the connection is back.'
          : 'Saved on this device. It uploads automatically in a moment.'
      });
      if (!network) console.error('Cloud sync failed', err);
      scheduleRetry();
    }
  };

  const next = (syncing ?? Promise.resolve()).then(run, run);
  syncing = next;
  void next.then(() => {
    if (syncing === next) syncing = null;
  });
  return next;
}

/** True for errors that mean "no connection", as opposed to a setup problem. */
function isNetworkError(err: unknown): boolean {
  const raw = err && typeof err === 'object' && 'message' in err ? String((err as { message: unknown }).message) : String(err);
  const text = raw.toLowerCase();
  return (typeof navigator !== 'undefined' && navigator.onLine === false) || text.includes('fetch') || text.includes('network') || text.includes('timeout');
}

/**
 * Bring the profile photo in line between this device and the cloud. Runs inside each sync,
 * before the progress row is saved, so another device never sees a new photo date before the
 * photo itself is uploaded.
 *
 * - A change made on this device (new photo or removed photo) is uploaded, and its date wins.
 * - Otherwise, if the synced settings name a newer photo than this device has, it is downloaded.
 *
 * Photo problems never block progress sync: if the upload is slow, fails or the bucket isn't set
 * up, the photo stays on this device (still marked as changed) and is tried again next sync.
 */
async function syncAvatar(client: SupabaseClient, uid: string, data: CloudData): Promise<CloudData> {
  const storage = client.storage.from(AVATAR_BUCKET);
  const pending = pendingAvatarChange();
  const local = getLocalAvatar();
  try {
    if (pending) {
      if (local && local.updatedAt === pending) {
        const blob = await dataUrlToBlob(local.dataUrl);
        const { error } = await withTimeout(
          storage.upload(avatarPath(uid), blob, { upsert: true, contentType: 'image/jpeg', cacheControl: '60' }),
          PHOTO_TIMEOUT_MS
        );
        if (error) throw error;
      } else if (!local) {
        const { error } = await withTimeout(storage.remove([avatarPath(uid)]));
        if (error) throw error;
      }
      clearPendingAvatar(pending);
      const avatar = local ? { updatedAt: local.updatedAt } : { updatedAt: pending, removed: true };
      return { ...data, settings: { ...data.settings, avatar } };
    }

    const wanted = data.settings.avatar;
    if (!wanted || wanted.updatedAt === local?.updatedAt) return data;
    if (wanted.removed) {
      if (local) clearLocalAvatar({ pending: false });
      return data;
    }
    const { data: blob, error } = await withTimeout(storage.download(avatarPath(uid)), PHOTO_TIMEOUT_MS);
    if (error || !blob) throw error || new Error('Photo not found');
    setLocalAvatar(await blobToDataUrl(blob), wanted.updatedAt, { pending: false });
  } catch (err) {
    // Keep syncing progress; a pending photo change stays pending and is tried next time.
    if (!isNetworkError(err)) console.warn('Profile photo could not be synced; it stays on this device.', err);
  }
  return data;
}

/** After a reset or a restored backup: make the cloud copy match this device. */
export function replaceCloudWithLocal(): void {
  if (userId) void syncNow({ replaceRemote: true });
}
