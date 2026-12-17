import { describe, expect, it } from 'vitest';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { buildChoices, dialogueSpeakers, splitSpeaker } from '../rolePlay';

describe('role-play', () => {
  it('splits speaker names into Chinese and English', () => {
    expect(splitSpeaker('小红 (Xiao Hong)')).toEqual({ hanzi: '小红', english: 'Xiao Hong' });
    expect(splitSpeaker('老师')).toEqual({ hanzi: '老师', english: '' });
  });

  it('every dialogue has at least two speakers to choose from', () => {
    for (const d of SITUATIONAL_PACKS) {
      expect(dialogueSpeakers(d).length, d.id).toBeGreaterThanOrEqual(2);
    }
  });

  it('gives three different replies for every line, exactly one right, same level only', () => {
    for (const d of SITUATIONAL_PACKS) {
      const level = d.level || 1;
      const sameLevel = new Set(
        SITUATIONAL_PACKS.filter((x) => (x.level || 1) === level).flatMap((x) => x.lines.map((l) => l.hanzi))
      );
      d.lines.forEach((line, i) => {
        const choices = buildChoices(d, i, SITUATIONAL_PACKS);
        expect(choices, `${d.id} line ${i}`).toHaveLength(3);
        expect(choices.filter((c) => c.correct).map((c) => c.hanzi)).toEqual([line.hanzi]);
        expect(new Set(choices.map((c) => c.hanzi)).size).toBe(3);
        choices.forEach((c) => expect(sameLevel.has(c.hanzi)).toBe(true));
        // Stable: the same line always shows the same order.
        expect(buildChoices(d, i, SITUATIONAL_PACKS)).toEqual(choices);
      });
    }
  });

  it('puts the right answer in different places', () => {
    const spots = new Set<number>();
    SITUATIONAL_PACKS.slice(0, 6).forEach((d) =>
      d.lines.forEach((_, i) => spots.add(buildChoices(d, i, SITUATIONAL_PACKS).findIndex((c) => c.correct)))
    );
    expect(spots.size).toBe(3);
  });
});
