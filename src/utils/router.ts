// Simple screen addresses (URLs) for every screen, using the part of the
// address after "#", e.g. hskpocket.com/#/practice/listening.
// Using "#" means it works on any static host (Vercel today, any other later)
// without server settings, and the browser Back button works as expected.

import { useCallback, useEffect, useState } from 'react';

export type Screen =
  | 'today'
  | 'review'
  | 'today/write'
  | 'learn'
  | 'learn/words'
  | 'learn/dialogues'
  | 'learn/stories'
  | 'learn/grammar'
  | 'practice'
  | 'practice/flashcards'
  | 'practice/listening'
  | 'practice/reading'
  | 'practice/writing'
  | 'practice/speaking'
  | 'practice/games'
  | 'me'
  | 'me/progress'
  | 'me/settings';

export type Section = 'today' | 'learn' | 'practice' | 'me';

const SCREENS: Screen[] = [
  'today',
  'review',
  'today/write',
  'learn',
  'learn/words',
  'learn/dialogues',
  'learn/stories',
  'learn/grammar',
  'practice',
  'practice/flashcards',
  'practice/listening',
  'practice/reading',
  'practice/writing',
  'practice/speaking',
  'practice/games',
  'me',
  'me/progress',
  'me/settings'
];

export function parseHash(hash: string): Screen {
  const path = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  return (SCREENS as string[]).includes(path) ? (path as Screen) : 'today';
}

/** Which of the four main tabs a screen belongs to. */
export function sectionOf(screen: Screen): Section {
  if (screen === 'today' || screen === 'review') return 'today';
  return screen.split('/')[0] as Section;
}

export function useScreen(): [Screen, (next: Screen) => void] {
  const [screen, setScreen] = useState<Screen>(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setScreen(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((next: Screen) => {
    const target = `#/${next}`;
    if (window.location.hash !== target) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0 });
  }, []);

  return [screen, navigate];
}
