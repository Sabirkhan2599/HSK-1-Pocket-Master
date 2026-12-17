// Merging study progress between devices. Pure functions only, so they are easy to test.
// The network part lives in cloud.ts.

import { AppSettings, UserStats, WordProgress } from '../types';
import { CharRecord, cleanWritingRecords, createDefaultStats, DEFAULT_SETTINGS } from './storage';

export const CLOUD_DATA_VERSION = 1;

/** What one learner's row in the cloud holds. */
export interface CloudData {
  version: number;
  savedAt: string;
  /** Only words the learner has touched, to keep the row small. */
  progress: Record<number, WordProgress>;
  stats: UserStats;
  settings: AppSettings;
  /** Stroke-order writing progress per character. Missing in rows saved before Dec 2026. */
  writing?: Record<string, CharRecord>;
}

/** Counters at the moment of the last successful sync, so points earned on two devices add up instead of one winning. */
export interface SyncBase {
  xp: number;
  totalQuizzesTaken: number;
  totalGamesPlayed: number;
}

/** True if the learner has done anything with this word. */
export function isTouched(p: WordProgress | undefined): boolean {
  if (!p) return false;
  return Boolean(p.srs || p.reviewCount > 0 || p.status !== 'new' || p.isFavorite || p.updatedAt || p.notes);
}

/** Keep only the words the learner has touched. */
export function compactProgress(map: Record<number, WordProgress>): Record<number, WordProgress> {
  const out: Record<number, WordProgress> = {};
  for (const [id, p] of Object.entries(map)) {
    if (isTouched(p)) out[Number(id)] = p;
  }
  return out;
}

function timeOf(value?: string): number {
  if (!value) return 0;
  const t = Date.parse(value);
  return Number.isNaN(t) ? 0 : t;
}

/** Pick the newer of two records for the same word. */
export function mergeWord(a: WordProgress | undefined, b: WordProgress | undefined): WordProgress | undefined {
  if (!isTouched(a)) return isTouched(b) ? b : a ?? b;
  if (!isTouched(b)) return a;
  const ua = timeOf(a!.updatedAt) || timeOf(a!.lastStudied);
  const ub = timeOf(b!.updatedAt) || timeOf(b!.lastStudied);
  if (ua !== ub) return ua > ub ? a : b;
  return (b!.reviewCount || 0) > (a!.reviewCount || 0) ? b : a;
}

export function mergeProgress(
  local: Record<number, WordProgress>,
  remote: Record<number, WordProgress>
): Record<number, WordProgress> {
  const out: Record<number, WordProgress> = { ...local };
  for (const [key, r] of Object.entries(remote)) {
    const id = Number(key);
    const merged = mergeWord(local[id], r);
    if (merged) out[id] = { ...merged, wordId: id };
  }
  return out;
}

/**
 * Add up counters from both devices. With a base (the value at the last sync), each device's
 * gain since then is added. Without one (first sync of this device), the larger value is kept,
 * so nothing is counted twice.
 */
function addCounter(local: number, remote: number, base: number | undefined): number {
  if (base === undefined) return Math.max(local, remote);
  return Math.max(0, remote + Math.max(0, local - base));
}

export function mergeStats(local: UserStats, remote: UserStats, base?: SyncBase): UserStats {
  const defaults = createDefaultStats();
  const l = { ...defaults, ...local, highScores: { ...defaults.highScores, ...(local.highScores || {}) } };
  const r = { ...defaults, ...remote, highScores: { ...defaults.highScores, ...(remote.highScores || {}) } };

  // The device that studied most recently knows the current streak.
  let streakDays: number;
  let lastActiveDate: string;
  let todayReviewedCount: number;
  if (l.lastActiveDate === r.lastActiveDate) {
    lastActiveDate = l.lastActiveDate;
    streakDays = Math.max(l.streakDays, r.streakDays);
    todayReviewedCount = Math.max(l.todayReviewedCount, r.todayReviewedCount);
  } else {
    const newer = (l.lastActiveDate || '') > (r.lastActiveDate || '') ? l : r;
    lastActiveDate = newer.lastActiveDate;
    streakDays = newer.streakDays;
    todayReviewedCount = newer.todayReviewedCount;
  }

  const highScores = { ...l.highScores };
  for (const key of Object.keys(r.highScores) as (keyof UserStats['highScores'])[]) {
    highScores[key] = Math.max(l.highScores[key] || 0, r.highScores[key] || 0);
  }

  return {
    ...l,
    xp: addCounter(l.xp, r.xp, base?.xp),
    totalQuizzesTaken: addCounter(l.totalQuizzesTaken, r.totalQuizzesTaken, base?.totalQuizzesTaken),
    totalGamesPlayed: addCounter(l.totalGamesPlayed, r.totalGamesPlayed, base?.totalGamesPlayed),
    streakDays,
    lastActiveDate,
    todayReviewedCount,
    highScores,
    bestStreak: Math.max(l.bestStreak || 0, r.bestStreak || 0, l.streakDays || 0, r.streakDays || 0),
    awards: mergeAwards(l.awards, r.awards)
  };
}

/** Earned titles from both devices; if both earned one, keep the earlier day. */
export function mergeAwards(a?: Record<string, string>, b?: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = { ...(a || {}) };
  for (const [id, day] of Object.entries(b || {})) {
    if (!out[id] || (day && day < out[id])) out[id] = day;
  }
  return out;
}

/** The newest settings win. A device whose settings were never changed always takes the cloud's. */
export function mergeSettings(local: AppSettings, remote: AppSettings): AppSettings {
  const l = { ...DEFAULT_SETTINGS, ...local };
  const r = { ...DEFAULT_SETTINGS, ...remote };
  return timeOf(l.updatedAt) >= timeOf(r.updatedAt) && l.updatedAt ? l : r;
}

/**
 * Writing progress from both devices: the best (fewest mistakes) result and the latest date win.
 * "Times written" takes the larger count, so the same attempts are never counted twice.
 */
export function mergeWriting(
  a: Record<string, CharRecord> = {},
  b: Record<string, CharRecord> = {}
): Record<string, CharRecord> {
  const out: Record<string, CharRecord> = { ...a };
  for (const [ch, r] of Object.entries(b)) {
    const l = out[ch];
    out[ch] = l
      ? { written: Math.max(l.written, r.written), best: Math.min(l.best, r.best), last: l.last > r.last ? l.last : r.last }
      : r;
  }
  return out;
}

export function mergeCloudData(local: CloudData, remote: CloudData, base?: SyncBase): CloudData {
  const settings = mergeSettings(local.settings, remote.settings);
  const stats = mergeStats(local.stats, remote.stats, base);
  stats.dailyGoal = settings.dailyGoalWords || stats.dailyGoal;
  return {
    version: CLOUD_DATA_VERSION,
    savedAt: new Date().toISOString(),
    progress: compactProgress(mergeProgress(local.progress, remote.progress)),
    stats,
    settings,
    writing: mergeWriting(local.writing, remote.writing)
  };
}

/** Check that something read from the cloud looks like our data before using it. */
export function parseCloudData(value: unknown): CloudData | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Partial<CloudData>;
  if (!v.progress || typeof v.progress !== 'object') return null;
  return {
    version: typeof v.version === 'number' ? v.version : CLOUD_DATA_VERSION,
    savedAt: typeof v.savedAt === 'string' ? v.savedAt : '',
    progress: v.progress as Record<number, WordProgress>,
    stats: { ...createDefaultStats(), ...(v.stats && typeof v.stats === 'object' ? v.stats : {}) },
    settings: { ...DEFAULT_SETTINGS, ...(v.settings && typeof v.settings === 'object' ? v.settings : {}) },
    writing: cleanWritingRecords(v.writing)
  };
}
