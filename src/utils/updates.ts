import { registerSW } from 'virtual:pwa-register';

/**
 * Keep installed copies of the app up to date.
 * The service worker caches the app so it opens offline; without regular checks
 * a phone can keep showing an old version for days. We check when the app
 * starts, whenever it comes back to the screen, and every 30 minutes. When a new
 * version is found it takes over and the page reloads once (autoUpdate).
 */
export function startUpdateChecks() {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  registerSW({
    immediate: true,
    onRegisteredSW(_url, registration) {
      if (!registration) return;
      const check = () => {
        if (navigator.onLine === false) return;
        registration.update().catch(() => {
          /* offline or blocked: try again later */
        });
      };
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') check();
      });
      window.setInterval(check, 30 * 60 * 1000);
    }
  });
}
