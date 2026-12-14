import { describe, expect, it } from 'vitest';
import { SITUATIONAL_PACKS } from '../situations';
import { getAllWords, getWordLevel } from '../hskRegistry';

const byId = new Map(getAllWords().map((w) => [w.id, w]));

describe('dialogues', () => {
  it('has dialogues for every level from 1 to 4', () => {
    const levels = new Set(SITUATIONAL_PACKS.map((s) => s.level || 1));
    expect([...levels].sort()).toEqual([1, 2, 3, 4]);
  });

  it('has unique ids', () => {
    const ids = SITUATIONAL_PACKS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only links dialogues to words at or below their level', () => {
    const problems: string[] = [];
    SITUATIONAL_PACKS.forEach((s) => {
      const ids = [...s.keyVocabIds, ...s.lines.flatMap((l) => l.relatedWordIds || [])];
      ids.forEach((id) => {
        const word = byId.get(id);
        if (!word) problems.push(`${s.id}: unknown word ${id}`);
        else if (getWordLevel(word) > (s.level || 1)) problems.push(`${s.id}: ${word.hanzi} is above HSK ${s.level}`);
      });
      s.keyVocabIds.forEach((id) => {
        const word = byId.get(id);
        if (word && getWordLevel(word) !== s.level) problems.push(`${s.id}: key word ${word.hanzi} is not HSK ${s.level}`);
      });
    });
    expect(problems).toEqual([]);
  });
});

describe('dialogue content', () => {
  it('has at least 8 dialogues per level, each with 6 or more lines', () => {
    [1, 2, 3, 4].forEach((level) => {
      const packs = SITUATIONAL_PACKS.filter((s) => (s.level || 1) === level);
      expect(packs.length).toBeGreaterThanOrEqual(8);
      packs.forEach((s) => expect(s.lines.length).toBeGreaterThanOrEqual(6));
    });
  });

  it('links every word to a line that really contains it', () => {
    const problems: string[] = [];
    SITUATIONAL_PACKS.forEach((s) =>
      s.lines.forEach((l) =>
        (l.relatedWordIds || []).forEach((id) => {
          const word = byId.get(id);
          if (word && !l.hanzi.includes(word.hanzi)) problems.push(`${s.id}: ${word.hanzi} not in "${l.hanzi}"`);
        })
      )
    );
    expect(problems).toEqual([]);
  });
});
