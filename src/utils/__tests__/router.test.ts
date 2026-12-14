import { describe, expect, it } from 'vitest';
import { parseHash, sectionOf } from '../router';

describe('screen addresses', () => {
  it('reads known screens from the address', () => {
    expect(parseHash('#/practice/listening')).toBe('practice/listening');
    expect(parseHash('#/me/')).toBe('me');
  });

  it('falls back to Today for empty or unknown addresses', () => {
    expect(parseHash('')).toBe('today');
    expect(parseHash('#/nope')).toBe('today');
  });

  it('groups screens under the four main tabs', () => {
    expect(sectionOf('review')).toBe('today');
    expect(sectionOf('learn/words')).toBe('learn');
    expect(sectionOf('practice/games')).toBe('practice');
    expect(sectionOf('me')).toBe('me');
  });
});
