/**
 * "Add to Home Screen" support.
 *
 * Browsers decide how a web app is installed, so we can't install it for the
 * learner. What we can do:
 * - Chrome, Edge and Samsung Internet (Android and computers) fire
 *   `beforeinstallprompt`; we keep it so our button opens the real install dialog.
 * - Everywhere else (iPhone, WeChat, Huawei/Xiaomi/QQ/UC browsers, Firefox...)
 *   we show the exact taps for that browser.
 *
 * The learner sees the install screen until they install it or tap "I've added
 * it". "Remind me later" hides it until they come back to the app (30 minutes or more later). Signing out and
 * signing in again asks once more. Opening the installed app never shows it.
 */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

// v2: everyone, signed in or not, is asked again once after this update.
const STATE_KEY = 'hsk_install_v2';
const LATER_KEY = 'hsk_install_later_at';
/** After "Remind me later", ask again when the learner comes back after this long. */
const LATER_MS = 30 * 60 * 1000;
interface InstallState {
  /** Installed through our button, or the learner said it is already on the home screen. */
  added?: boolean;
}

let deferred: InstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export function initInstallCapture() {
  if (typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    markAdded();
  });
  // Opened from the home screen: it is installed.
  if (isStandalone()) saveState({ added: true });
}

export function subscribeInstall(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function loadState(): InstallState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return JSON.parse(raw) as InstallState;
  } catch {
    /* storage blocked */
  }
  return {};
}

function saveState(s: InstallState) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(s));
  } catch {
    /* storage blocked */
  }
}

/** The learner installed it or says it is already on their home screen. */
export function markAdded() {
  saveState({ ...loadState(), added: true });
  notify();
}

/** "Remind me later": hide until the learner comes back. */
export function remindLater() {
  try {
    localStorage.setItem(LATER_KEY, String(Date.now()));
  } catch {
    /* storage blocked */
  }
  notify();
}

/** After signing out or signing in, ask once more. */
export function resetInstallAnswer() {
  saveState({ ...loadState(), added: false });
  try {
    localStorage.removeItem(LATER_KEY);
  } catch {
    /* storage blocked */
  }
  notify();
}

export function isStandalone() {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** Which install steps fit this browser. */
export type InstallGuide =
  | 'native' // our button opens the browser's own install dialog
  | 'ios-safari'
  | 'ios-other' // Chrome, Edge, Firefox on iPhone (iOS 16.4+: Share > Add to Home Screen)
  | 'wechat' // WeChat / QQ in-app browser: open in the phone's browser first
  | 'android' // other Android browsers: menu > Add to Home screen
  | 'mac-safari'
  | 'desktop'
  | 'none'; // already running as the installed app

export function installGuide(): InstallGuide {
  if (typeof window === 'undefined' || isStandalone()) return 'none';
  if (deferred) return 'native';
  const ua = navigator.userAgent;
  if (/MicroMessenger|QQ\//i.test(ua)) return 'wechat';
  const iOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (iOS) return /CriOS|FxiOS|EdgiOS|OPiOS/i.test(ua) ? 'ios-other' : 'ios-safari';
  if (/Android/i.test(ua)) return 'android';
  if (/Macintosh/i.test(ua) && /Safari/i.test(ua) && !/Chrome|Chromium|Edg/i.test(ua)) return 'mac-safari';
  return 'desktop';
}

/** Open the browser's own install dialog. Returns true if the learner accepted. */
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false;
  const e = deferred;
  deferred = null;
  await e.prompt();
  const { outcome } = await e.userChoice;
  if (outcome === 'accepted') markAdded();
  else notify();
  return outcome === 'accepted';
}

/** Show the install screen now? */
export function shouldOfferInstall(): boolean {
  if (installGuide() === 'none') return false;
  if (loadState().added) return false;
  try {
    const later = Number(localStorage.getItem(LATER_KEY) || 0);
    if (later && Date.now() - later < LATER_MS) return false;
  } catch {
    /* storage blocked */
  }
  return true;
}
