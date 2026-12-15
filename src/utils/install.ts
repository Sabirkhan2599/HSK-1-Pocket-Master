/**
 * "Add to Home Screen" support.
 * Android and desktop Chrome/Edge fire `beforeinstallprompt`, which we keep so a
 * button can open the real install dialog. iPhone Safari has no such event, so
 * we show the Share > Add to Home Screen steps instead.
 */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const STATE_KEY = 'hsk_install_v1';
interface InstallState {
  /** Days the app was opened (local date keys), newest last, at most 3 kept. */
  days: string[];
  dismissedAt?: string;
  installed?: boolean;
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
    saveState({ ...loadState(), installed: true });
    notify();
  });
}

export function subscribeInstall(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function loadState(): InstallState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (raw) return { days: [], ...JSON.parse(raw) };
  } catch {
    /* storage blocked */
  }
  return { days: [] };
}

function saveState(s: InstallState) {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(s));
  } catch {
    /* storage blocked */
  }
}

/** Remember that the app was opened today. */
export function recordVisit(today: string) {
  const s = loadState();
  if (s.days[s.days.length - 1] === today) return;
  saveState({ ...s, days: [...s.days, today].slice(-3) });
}

export function dismissInstall(today: string) {
  saveState({ ...loadState(), dismissedAt: today });
}

export function isStandalone() {
  return (
    window.matchMedia?.('(display-mode: standalone)').matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

export type InstallPlatform = 'native' | 'ios' | 'none';

/** How this browser can install the app right now. */
export function installPlatform(): InstallPlatform {
  if (typeof window === 'undefined' || isStandalone()) return 'none';
  const ua = navigator.userAgent;
  // WeChat's in-app browser can't add web apps to the home screen.
  if (/MicroMessenger/i.test(ua)) return 'none';
  if (deferred) return 'native';
  const iOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const safari = /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS/i.test(ua);
  return iOS && safari ? 'ios' : 'none';
}

/** Open the browser's own install dialog. Returns true if the learner accepted. */
export async function promptInstall(): Promise<boolean> {
  if (!deferred) return false;
  const e = deferred;
  deferred = null;
  await e.prompt();
  const { outcome } = await e.userChoice;
  if (outcome === 'accepted') saveState({ ...loadState(), installed: true });
  notify();
  return outcome === 'accepted';
}

/**
 * Offer the install card once: from the second day the app is opened, never on
 * the first visit, and not again for 14 days after "Not now".
 */
export function shouldOfferInstall(today: string, daysBetween: (a: string, b: string) => number): boolean {
  const s = loadState();
  if (s.installed || installPlatform() === 'none') return false;
  if (s.days.length < 2) return false;
  if (s.dismissedAt && daysBetween(s.dismissedAt, today) < 14) return false;
  return true;
}
