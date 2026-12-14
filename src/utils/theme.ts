// Light / dark mode. Saved on this device; "system" follows the phone or computer.
import { useEffect, useState } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'system';

const THEME_KEY = 'hsk_theme';

export function loadTheme(): ThemeChoice {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === 'light' || v === 'dark' || v === 'system') return v;
  } catch {
    /* storage blocked */
  }
  return 'system';
}

function systemPrefersDark(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches;
}

export function isDarkTheme(choice: ThemeChoice): boolean {
  return choice === 'dark' || (choice === 'system' && systemPrefersDark());
}

/** Put the right class on <html> and the right colour in the browser bar. */
export function applyTheme(choice: ThemeChoice) {
  const dark = isDarkTheme(choice);
  document.documentElement.classList.toggle('dark', dark);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#13100f' : '#f6f1ea');
}

/** Theme state shared by every toggle on the page. */
export function useTheme(): [ThemeChoice, (next: ThemeChoice) => void, boolean] {
  const [choice, setChoice] = useState<ThemeChoice>(() => loadTheme());
  const [dark, setDark] = useState(() => isDarkTheme(loadTheme()));

  useEffect(() => {
    const sync = () => {
      const c = loadTheme();
      setChoice(c);
      setDark(isDarkTheme(c));
      applyTheme(c);
    };
    window.addEventListener('hsk-theme', sync);
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    mq?.addEventListener?.('change', sync);
    return () => {
      window.removeEventListener('hsk-theme', sync);
      mq?.removeEventListener?.('change', sync);
    };
  }, []);

  const update = (next: ThemeChoice) => {
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* storage blocked */
    }
    window.dispatchEvent(new Event('hsk-theme'));
  };

  return [choice, update, dark];
}
