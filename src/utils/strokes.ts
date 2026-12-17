// Stroke-order data for Writing practice.
//
// The shapes of every HSK 1-4 character live in public/strokes/hsk<N>.json
// (built by scripts/build-strokes.ts from the free Make Me a Hanzi data).
// One file per level is downloaded the first time it is needed. The service
// worker keeps it afterwards, so writing practice works offline too.

import type { AppSettings, HSKLevel, HSKWord, WordProgress } from '../types';
import { localDateKey } from './date';
import { CharRecord, loadWritingRecords, saveWritingRecords } from './storage';

export interface CharStrokes {
  strokes: string[];
  medians: number[][][];
  radStrokes?: number[];
}

type Pack = Record<string, CharStrokes>;

const HAN = /\p{Script=Han}/u;

/** Every distinct Chinese character in these words, in order of first use. */
export function charactersOf(words: Array<Pick<HSKWord, 'hanzi'>>): string[] {
  const seen = new Set<string>();
  for (const w of words) for (const ch of w.hanzi) if (HAN.test(ch)) seen.add(ch);
  return [...seen];
}

/** The characters of one word to practise: Chinese only, each once (弟弟 gives 弟). */
export function writableChars(hanzi: string): string[] {
  return [...new Set([...hanzi].filter((ch) => HAN.test(ch)))];
}

const packs = new Map<HSKLevel, Promise<Pack>>();

function loadPack(level: HSKLevel): Promise<Pack> {
  let p = packs.get(level);
  if (!p) {
    p = fetch(`/strokes/hsk${level}.json`).then((r) => {
      if (!r.ok) throw new Error(`Stroke data for HSK ${level} could not be loaded (${r.status}).`);
      return r.json() as Promise<Pack>;
    });
    // If it fails (e.g. offline before the first download), allow a retry later.
    p.catch(() => packs.delete(level));
    packs.set(level, p);
  }
  return p;
}

/** Start downloading a level's strokes in the background. */
export function preloadStrokes(level: HSKLevel) {
  void loadPack(level).catch(() => undefined);
}

/** The stroke data for one character, looking in its own level first. */
export async function loadCharStrokes(ch: string, level: HSKLevel = 1): Promise<CharStrokes> {
  const order = [level, ...([1, 2, 3, 4] as HSKLevel[]).filter((l) => l !== level)];
  let lastError: unknown;
  for (const l of order) {
    try {
      const pack = await loadPack(l);
      if (pack[ch]) return pack[ch];
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError ?? new Error(`No stroke data for ${ch}`);
}

// ---------- What the learner has written ----------
// Saved in storage.ts, so it is in backups and syncs to the learner's account.

export type { CharRecord };
export { loadWritingRecords };

export function recordWriting(ch: string, mistakes: number): Record<string, CharRecord> {
  const all = loadWritingRecords();
  const prev = all[ch];
  all[ch] = {
    written: (prev?.written ?? 0) + 1,
    best: Math.min(prev?.best ?? Infinity, mistakes),
    last: new Date().toISOString()
  };
  saveWritingRecords(all);
  return all;
}

/** A character counts as "can write" once written from memory with no mistakes. */
export function isMastered(rec: CharRecord | undefined): boolean {
  return !!rec && rec.best === 0;
}

/**
 * Picks words for a writing round: words with characters not yet mastered come
 * first, shuffled, then the rest. Words with more than 4 characters are left out.
 */
export function pickWritingWords(
  words: HSKWord[],
  records: Record<string, CharRecord>,
  count: number,
  random: () => number = Math.random
): HSKWord[] {
  const usable = words.filter((w) => {
    const chars = writableChars(w.hanzi);
    return chars.length > 0 && chars.length <= 4;
  });
  const shuffled = usable
    .map((w) => ({ w, k: random() }))
    .sort((a, b) => a.k - b.k)
    .map((x) => x.w);
  const fresh = shuffled.filter((w) => writableChars(w.hanzi).some((c) => !isMastered(records[c])));
  const known = shuffled.filter((w) => !fresh.includes(w));
  return [...fresh, ...known].slice(0, count);
}

// ---------- Writing in the daily session ----------

/** One word in a writing round, and which of its characters to write. */
export interface WritingItem {
  word: HSKWord;
  chars: string[];
}

export const DEFAULT_DAILY_WRITING = 3;

/** How many characters the learner wants to write each day (0 = off). */
export function dailyWritingTarget(settings: Pick<AppSettings, 'dailyWriting'>): number {
  const n = settings.dailyWriting;
  return typeof n === 'number' && n >= 0 ? Math.round(n) : DEFAULT_DAILY_WRITING;
}

/** Characters written from memory today (on any synced device). */
export function charsWrittenToday(records: Record<string, CharRecord>, today: string = localDateKey()): string[] {
  return Object.entries(records)
    .filter(([, r]) => r.last && localDateKey(new Date(r.last)) === today)
    .map(([ch]) => ch);
}

/**
 * Picks today's characters to write: characters not yet learned from the words the
 * learner studied most recently, so writing follows the flashcards. If there are not
 * enough, it continues with the level's words in order. Characters already written
 * today are skipped.
 */
export function pickDailyWriting(
  words: HSKWord[],
  progressMap: Record<number, WordProgress>,
  records: Record<string, CharRecord>,
  count: number,
  today: string = localDateKey()
): WritingItem[] {
  if (count <= 0) return [];
  const doneToday = new Set(charsWrittenToday(records, today));
  const studied = words
    .filter((w) => (progressMap[w.id]?.reviewCount ?? 0) > 0)
    .sort((a, b) => (progressMap[b.id]?.lastStudied ?? '').localeCompare(progressMap[a.id]?.lastStudied ?? ''));
  const rest = words.filter((w) => !((progressMap[w.id]?.reviewCount ?? 0) > 0));

  const chosen = new Set<string>();
  const items: WritingItem[] = [];
  for (const w of [...studied, ...rest]) {
    if (chosen.size >= count) break;
    const chars = writableChars(w.hanzi).filter((c) => !chosen.has(c) && !doneToday.has(c) && !isMastered(records[c]));
    const take = chars.slice(0, count - chosen.size);
    if (!take.length) continue;
    take.forEach((c) => chosen.add(c));
    items.push({ word: w, chars: take });
  }
  return items;
}
