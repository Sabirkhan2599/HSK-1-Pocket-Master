import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { beforeEach, describe, expect, it } from 'vitest';
import { getWordsByLevel } from '../../data/hskRegistry';
import { charactersOf, charsWrittenToday, dailyWritingTarget, isMastered, pickDailyWriting, pickWritingWords, recordWriting, writableChars } from '../strokes';
import type { WordProgress } from '../../types';

const pack = (level: number) =>
  JSON.parse(readFileSync(fileURLToPath(new URL(`../../../public/strokes/hsk${level}.json`, import.meta.url)), 'utf8'));

describe('stroke-order data', () => {
  it('has strokes for every character in every HSK 1-4 word', () => {
    for (const level of [1, 2, 3, 4] as const) {
      const data = pack(level);
      for (const ch of charactersOf(getWordsByLevel(level))) {
        expect(data[ch], `HSK ${level} ${ch}`).toBeTruthy();
        expect(data[ch].strokes.length).toBe(data[ch].medians.length);
      }
    }
  });

  it('only writes Chinese characters', () => {
    expect(writableChars('一点儿')).toEqual(['一', '点', '儿']);
    expect(writableChars('T恤')).toEqual(['恤']);
    expect(writableChars('弟弟')).toEqual(['弟']);
    expect(charactersOf([{ hanzi: '你好' }, { hanzi: '好的' }])).toEqual(['你', '好', '的']);
  });
});

describe('writing progress', () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    globalThis.localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
      clear: () => store.clear(),
      key: () => null,
      length: 0
    } as Storage;
  });

  it('counts a character as learned after one perfect write', () => {
    expect(isMastered(recordWriting('好', 2).好)).toBe(false);
    expect(isMastered(recordWriting('好', 0).好)).toBe(true);
    expect(recordWriting('好', 3).好).toMatchObject({ written: 3, best: 0 });
  });

  it('puts words with unlearned characters first', () => {
    const words = getWordsByLevel(1).slice(0, 20);
    const learned = Object.fromEntries(
      charactersOf(words.slice(0, 15)).map((c) => [c, { written: 1, best: 0, last: '' }])
    );
    const round = pickWritingWords(words, learned, 5, () => 0.5);
    const fresh = words.slice(15).filter((w) => writableChars(w.hanzi).some((c) => !learned[c]));
    expect(round.slice(0, fresh.length).every((w) => fresh.includes(w))).toBe(true);
  });
});

describe('daily writing', () => {
  const words = getWordsByLevel(1);
  const studied = (id: number, lastStudied: string): WordProgress => ({
    wordId: id, status: 'learning', reviewCount: 1, correctCount: 1, incorrectCount: 0, isFavorite: false, lastStudied
  });

  it('defaults to 3 characters a day and can be turned off', () => {
    expect(dailyWritingTarget({})).toBe(3);
    expect(dailyWritingTarget({ dailyWriting: 0 })).toBe(0);
    expect(dailyWritingTarget({ dailyWriting: 5 })).toBe(5);
  });

  it('starts with characters from the most recently studied words', () => {
    const [a, b] = [words[10], words[20]];
    const progress = { [a.id]: studied(a.id, '2026-12-01T10:00:00Z'), [b.id]: studied(b.id, '2026-12-17T10:00:00Z') };
    const items = pickDailyWriting(words, progress, {}, 3, '2026-12-17');
    expect(items[0].word.id).toBe(b.id);
    expect(items.reduce((n, it) => n + it.chars.length, 0)).toBe(3);
    const all = items.flatMap((it) => it.chars);
    expect(new Set(all).size).toBe(all.length);
  });

  it('skips learned characters and ones already written today', () => {
    const w = words.find((x) => writableChars(x.hanzi).length === 2)!;
    const [c1, c2] = writableChars(w.hanzi);
    const records = {
      [c1]: { written: 1, best: 0, last: '2026-12-10T08:00:00Z' },
      [c2]: { written: 1, best: 2, last: new Date(2026, 11, 17, 9).toISOString() }
    };
    expect(charsWrittenToday(records, '2026-12-17')).toEqual([c2]);
    const items = pickDailyWriting([w], { [w.id]: studied(w.id, '2026-12-17T10:00:00Z') }, records, 3, '2026-12-17');
    expect(items).toEqual([]);
    expect(pickDailyWriting(words, {}, {}, 0)).toEqual([]);
  });
});
