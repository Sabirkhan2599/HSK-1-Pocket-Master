import { describe, expect, it } from 'vitest';
import { STORIES } from '../stories';
import { getAllWords, getWordLevel } from '../hskRegistry';

const byId = new Map(getAllWords().map((w) => [w.id, w]));
const PUNCTUATION = /^[，。！？：；、“”‘’…（）—《》]+$/;

describe('stories', () => {
  it('has 5 short and 5 long stories for every level from 1 to 4', () => {
    [1, 2, 3, 4].forEach((level) => {
      const own = STORIES.filter((s) => s.level === level);
      expect(own.filter((s) => s.kind === 'short').length).toBe(5);
      expect(own.filter((s) => s.kind === 'long').length).toBe(5);
    });
  });

  it('has unique ids', () => {
    const ids = STORIES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('only uses HSK words at or below the story level', () => {
    const problems: string[] = [];
    STORIES.forEach((s) =>
      s.paragraphs.flat().forEach((sentence) =>
        sentence.t.forEach((tok) => {
          if (tok.length === 3) {
            // 玩儿 (wánr) is the spoken form of 玩 and links to it
            const word = byId.get(tok[2]);
            if (!word) problems.push(`${s.id}: unknown word id ${tok[2]}`);
            else if (word.hanzi !== tok[0] && `${word.hanzi}儿` !== tok[0]) problems.push(`${s.id}: ${tok[0]} is linked to ${word.hanzi}`);
            else if (getWordLevel(word) > s.level) problems.push(`${s.id}: ${word.hanzi} is above HSK ${s.level}`);
          } else if (tok.length === 2) {
            // names (people and places) are the only words outside the list, and their pinyin is capitalised
            if (!/^[A-ZÀ-Ǜ]/.test(tok[1])) problems.push(`${s.id}: "${tok[0]}" is not an HSK word`);
          } else if (!PUNCTUATION.test(tok[0])) {
            problems.push(`${s.id}: "${tok[0]}" is not punctuation`);
          }
        })
      )
    );
    expect(problems).toEqual([]);
  });

  it('splits every sentence into words that add up to the sentence', () => {
    const problems: string[] = [];
    STORIES.forEach((s) =>
      s.paragraphs.flat().forEach((sentence) => {
        const joined = sentence.t.map((tok) => tok[0]).join('');
        if (joined !== sentence.zh) problems.push(`${s.id}: ${sentence.zh}`);
        if (!sentence.en) problems.push(`${s.id}: missing English in ${sentence.zh}`);
      })
    );
    expect(problems).toEqual([]);
  });

  it('links key words that belong to the story level', () => {
    STORIES.forEach((s) =>
      s.keyVocabIds.forEach((id) => {
        expect(getWordLevel(byId.get(id)!)).toBe(s.level);
      })
    );
  });

  it('has comprehension questions with one valid answer', () => {
    STORIES.forEach((s) => {
      expect(s.questions.length).toBeGreaterThanOrEqual(3);
      s.questions.forEach((q) => {
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.answer).toBeGreaterThanOrEqual(0);
        expect(q.answer).toBeLessThan(q.options.length);
      });
    });
  });

  it('makes long stories longer than short ones at every level', () => {
    [1, 2, 3, 4].forEach((level) => {
      const own = STORIES.filter((s) => s.level === level);
      const longest = Math.max(...own.filter((s) => s.kind === 'short').map((s) => s.chars));
      const shortest = Math.min(...own.filter((s) => s.kind === 'long').map((s) => s.chars));
      expect(shortest).toBeGreaterThan(longest);
    });
  });
});
