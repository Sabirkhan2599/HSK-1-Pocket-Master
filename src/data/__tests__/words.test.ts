import { describe, expect, it } from 'vitest';
import { ALL_HSK1_WORDS } from '../hsk1Words';
import { ALL_HSK2_WORDS } from '../hsk2Words';
import { ALL_HSK3_WORDS } from '../hsk3Words';
import { ALL_HSK4_WORDS } from '../hsk4Words';
import { HSK_LEVELS, getWordsByLevel, getWordLevel, normalizeLevel, getAllWords } from '../hskRegistry';

const TONE_MARKS: Record<string, number> = { '̄': 1, '́': 2, '̌': 3, '̀': 4 };
const ALL = [...ALL_HSK1_WORDS, ...ALL_HSK2_WORDS, ...ALL_HSK3_WORDS, ...ALL_HSK4_WORDS];

describe('word lists (HSK 3.0, 2025 syllabus)', () => {
  it('has 300 / 200 / 500 / 1000 new words for levels 1 to 4', () => {
    expect(ALL_HSK1_WORDS).toHaveLength(300);
    expect(ALL_HSK2_WORDS).toHaveLength(200);
    expect(ALL_HSK3_WORDS).toHaveLength(500);
    expect(ALL_HSK4_WORDS).toHaveLength(1000);
    expect(getAllWords()).toHaveLength(2000);
  });

  it('has unique ids', () => {
    const ids = ALL.map((w) => w.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('keeps each level in its id range and tags its level', () => {
    ALL_HSK3_WORDS.forEach((w) => {
      expect(w.level).toBe(3);
      expect(w.id >= 3001 && w.id <= 3500).toBe(true);
    });
    ALL_HSK4_WORDS.forEach((w) => {
      expect(w.level).toBe(4);
      expect(w.id >= 4001 && w.id <= 5000).toBe(true);
    });
  });

  it('has tone numbers that match the pinyin tone marks', () => {
    const mismatches = ALL.filter((w) => {
      const marked = [...w.pinyin.normalize('NFD')].filter((c) => c in TONE_MARKS).map((c) => TONE_MARKS[c]);
      const full = w.tones.filter((t) => t >= 1 && t <= 4);
      return marked.join() !== full.join();
    });
    expect(mismatches.map((w) => w.hanzi)).toEqual([]);
  });

  it('gives every HSK 3 and HSK 4 word a meaning and an example that uses it', () => {
    const bad = [...ALL_HSK3_WORDS, ...ALL_HSK4_WORDS].filter(
      (w) =>
        !w.english ||
        !w.example.pinyin ||
        !w.example.english ||
        !w.example.hanzi.includes(w.hanzi) ||
        !w.strokes
    );
    expect(bad.map((w) => w.hanzi)).toEqual([]);
  });
});

describe('level registry', () => {
  it('offers four levels whose word counts match the lists', () => {
    expect(HSK_LEVELS.map((l) => l.level)).toEqual([1, 2, 3, 4]);
    HSK_LEVELS.forEach((l) => expect(l.totalWords).toBe(getWordsByLevel(l.level).length));
  });

  it('finds the level of any word', () => {
    expect(getWordLevel(ALL_HSK1_WORDS[0])).toBe(1);
    expect(getWordLevel(ALL_HSK2_WORDS[0])).toBe(2);
    expect(getWordLevel(ALL_HSK3_WORDS[0])).toBe(3);
    expect(getWordLevel(ALL_HSK4_WORDS[0])).toBe(4);
  });

  it('turns unknown saved levels into level 1', () => {
    expect(normalizeLevel(3)).toBe(3);
    expect(normalizeLevel(7)).toBe(1);
    expect(normalizeLevel('2')).toBe(1);
    expect(normalizeLevel(undefined)).toBe(1);
  });
});
