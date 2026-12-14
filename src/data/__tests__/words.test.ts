import { describe, expect, it } from 'vitest';
import { ALL_HSK1_WORDS } from '../hsk1Words';
import { ALL_HSK2_WORDS } from '../hsk2Words';

const TONE_MARKS: Record<string, number> = { '̄': 1, '́': 2, '̌': 3, '̀': 4 };

describe('word lists (HSK 3.0, 2025 syllabus)', () => {
  it('has 300 level-1 words and 200 level-2 words', () => {
    expect(ALL_HSK1_WORDS).toHaveLength(300);
    expect(ALL_HSK2_WORDS).toHaveLength(200);
  });

  it('has unique ids', () => {
    const ids = [...ALL_HSK1_WORDS, ...ALL_HSK2_WORDS].map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has tone numbers that match the pinyin tone marks', () => {
    const mismatches = [...ALL_HSK1_WORDS, ...ALL_HSK2_WORDS].filter((w) => {
      const marked = [...w.pinyin.normalize('NFD')].filter((c) => c in TONE_MARKS).map((c) => TONE_MARKS[c]);
      const full = w.tones.filter((t) => t >= 1 && t <= 4);
      return marked.join() !== full.join();
    });
    expect(mismatches.map((w) => w.hanzi)).toEqual([]);
  });
});
