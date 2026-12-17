import { AppSettings, UserStats, WordProgress, LearningStatus } from '../types';
import { ALL_COMBINED_WORDS, normalizeLevel } from '../data/hskRegistry';
import { localDateKey, daysBetweenKeys } from './date';
import { applyReview, ReviewRating } from './srs';

const PROGRESS_STORAGE_KEY = 'hsk_word_progress_v3';
const LEGACY_PROGRESS_STORAGE_KEY = 'hsk1_word_progress_v2';
const STATS_STORAGE_KEY = 'hsk_user_stats_v3';
const SETTINGS_STORAGE_KEY = 'hsk_settings_v3';
const WRITING_STORAGE_KEY = 'hsk_writing_v1';

export const BACKUP_FORMAT_VERSION = 2;

// ---------- Change notifications (used by cloud sync) ----------

type ChangeListener = () => void;
const changeListeners = new Set<ChangeListener>();

/** Run `listener` whenever the learner's saved progress, stats or settings change. Returns an unsubscribe function. */
export function onLocalDataChange(listener: ChangeListener): () => void {
  changeListeners.add(listener);
  return () => changeListeners.delete(listener);
}

function notifyChange() {
  changeListeners.forEach((listener) => {
    try {
      listener();
    } catch (e) {
      console.error('Change listener failed', e);
    }
  });
}

/** Options for the save functions. `silent` saves without telling cloud sync (used when sync itself writes). */
export interface SaveOptions {
  silent?: boolean;
}

export const DEFAULT_SETTINGS: AppSettings = {
  showPinyin: true,
  showEnglish: true,
  audioSpeed: 0.9,
  autoPlayAudio: true,
  dailyGoalWords: 20,
  newWordsPerDay: 10,
  targetCategory: 'all',
  currentLevel: 1
};

/** A fresh copy every time, so callers can never change the shared default. */
export function createDefaultStats(): UserStats {
  return {
    xp: 0,
    streakDays: 0,
    lastActiveDate: '',
    dailyGoal: DEFAULT_SETTINGS.dailyGoalWords,
    todayReviewedCount: 0,
    totalQuizzesTaken: 0,
    totalGamesPlayed: 0,
    highScores: {
      speedChallenge: 0,
      memoryMatch: 0,
      wordQuiz: 0,
      listening: 0
    }
  };
}

function emptyProgress(wordId: number): WordProgress {
  return {
    wordId,
    status: 'new',
    reviewCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    isFavorite: false
  };
}

export function loadWordProgressMap(): Record<number, WordProgress> {
  let map: Record<number, WordProgress> = {};
  try {
    const raw =
      localStorage.getItem(PROGRESS_STORAGE_KEY) ?? localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') map = parsed;
    }
  } catch (e) {
    console.error('Failed to load progress from localStorage', e);
  }

  // Make sure every word in the syllabus has an entry (e.g. newly added HSK 3 and HSK 4 words).
  let changed = false;
  ALL_COMBINED_WORDS.forEach((word) => {
    if (!map[word.id]) {
      map[word.id] = emptyProgress(word.id);
      changed = true;
    }
  });
  // Filling in blank entries is not a change by the learner, so sync is not told.
  if (changed) saveWordProgressMap(map, { silent: true });
  return map;
}

export function saveWordProgressMap(map: Record<number, WordProgress>, options: SaveOptions = {}) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Failed to save progress to localStorage', e);
  }
  if (!options.silent) notifyChange();
}

/**
 * Bring stats up to today: on a new day the daily count restarts, and a
 * streak is broken if the learner missed a whole day.
 */
export function rollStatsToToday(stats: UserStats, today: string = localDateKey()): UserStats {
  if (!stats.lastActiveDate || stats.lastActiveDate === today) return stats;
  const gap = daysBetweenKeys(stats.lastActiveDate, today);
  return {
    ...stats,
    todayReviewedCount: 0,
    streakDays: gap > 1 ? 0 : stats.streakDays
  };
}

/** Record that the learner studied today, extending the streak once per day. */
export function markActiveToday(stats: UserStats, today: string = localDateKey()): UserStats {
  if (stats.lastActiveDate === today) return stats;
  const continues = stats.lastActiveDate && daysBetweenKeys(stats.lastActiveDate, today) === 1;
  return {
    ...stats,
    todayReviewedCount: 0,
    streakDays: continues ? stats.streakDays + 1 : 1,
    bestStreak: Math.max(stats.bestStreak || 0, stats.streakDays || 0, continues ? stats.streakDays + 1 : 1),
    lastActiveDate: today
  };
}

export function loadUserStats(): UserStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserStats>;
      const defaults = createDefaultStats();
      const merged: UserStats = {
        ...defaults,
        ...parsed,
        highScores: { ...defaults.highScores, ...(parsed.highScores || {}) }
      };
      return rollStatsToToday(merged);
    }
  } catch (e) {
    console.error('Failed to load stats', e);
  }
  return createDefaultStats();
}

export function saveUserStats(stats: UserStats, options: SaveOptions = {}) {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats', e);
  }
  if (!options.silent) notifyChange();
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const saved = { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
      return { ...saved, currentLevel: normalizeLevel(saved.currentLevel) };
    }
  } catch (e) {
    console.error('Failed to load settings', e);
  }
  return { ...DEFAULT_SETTINGS };
}

export function saveSettings(settings: AppSettings, options: SaveOptions = {}) {
  // A learner's own change is time-stamped, so the newest settings win when devices sync.
  const toSave = options.silent ? settings : { ...settings, updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(toSave));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
  if (!options.silent) notifyChange();
}

/** Flashcard review: updates the word's schedule, XP, daily count and streak. */
export function reviewWord(
  wordId: number,
  rating: ReviewRating
): { progressMap: Record<number, WordProgress>; stats: UserStats } {
  const map = loadWordProgressMap();
  map[wordId] = { ...applyReview(map[wordId] || emptyProgress(wordId), rating), updatedAt: new Date().toISOString() };
  saveWordProgressMap(map);

  const stats = markActiveToday(loadUserStats());
  stats.xp += rating === 'again' ? 5 : 15;
  stats.todayReviewedCount += 1;
  saveUserStats(stats);

  return { progressMap: map, stats };
}

/**
 * Set a word's label by hand (from the word details window).
 * Choosing "new" clears its schedule so it starts over; other labels keep the
 * schedule, and the next flashcard review updates the label again.
 */
export function setWordStatus(wordId: number, status: LearningStatus): Record<number, WordProgress> {
  const map = loadWordProgressMap();
  const current = map[wordId] || emptyProgress(wordId);
  const updatedAt = new Date().toISOString();
  map[wordId] =
    status === 'new'
      ? { ...current, status, srs: undefined, nextReviewDate: undefined, firstStudied: undefined, updatedAt }
      : { ...current, status, updatedAt };
  saveWordProgressMap(map);
  return map;
}

export function toggleWordFavorite(wordId: number): boolean {
  const map = loadWordProgressMap();
  if (map[wordId]) {
    map[wordId].isFavorite = !map[wordId].isFavorite;
    map[wordId].updatedAt = new Date().toISOString();
    saveWordProgressMap(map);
    return map[wordId].isFavorite;
  }
  return false;
}

// ---------- Backup file (export / import) ----------

// ---------- Writing practice (stroke order) ----------

/** What the learner has written for one character. */
export interface CharRecord {
  /** Times written from memory */
  written: number;
  /** Fewest mistakes in a from-memory attempt */
  best: number;
  /** When it was last written (ISO) */
  last: string;
}

/** Keep only well-formed records (data from the cloud or a backup file may be anything). */
export function cleanWritingRecords(value: unknown): Record<string, CharRecord> {
  const out: Record<string, CharRecord> = {};
  if (!value || typeof value !== 'object') return out;
  for (const [ch, r] of Object.entries(value as Record<string, unknown>)) {
    if (!r || typeof r !== 'object') continue;
    const { written, best, last } = r as Partial<CharRecord>;
    if (typeof written !== 'number' || typeof best !== 'number' || !Number.isFinite(best)) continue;
    out[ch] = { written: Math.max(0, written), best: Math.max(0, best), last: typeof last === 'string' ? last : '' };
  }
  return out;
}

export function loadWritingRecords(): Record<string, CharRecord> {
  try {
    const raw = localStorage.getItem(WRITING_STORAGE_KEY);
    return cleanWritingRecords(raw ? JSON.parse(raw) : {});
  } catch {
    return {};
  }
}

export function saveWritingRecords(records: Record<string, CharRecord>, options: SaveOptions = {}) {
  try {
    localStorage.setItem(WRITING_STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Storage full or blocked: practice still works, it just isn't remembered.
  }
  if (!options.silent) notifyChange();
}

export interface BackupFile {
  app: 'hsk-pocket';
  version: number;
  exportedAt: string;
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  settings: AppSettings;
  /** Stroke-order writing progress (added Dec 2026; older backups don't have it) */
  writing?: Record<string, CharRecord>;
}

export function createBackup(): BackupFile {
  return {
    app: 'hsk-pocket',
    version: BACKUP_FORMAT_VERSION,
    exportedAt: new Date().toISOString(),
    progressMap: loadWordProgressMap(),
    stats: loadUserStats(),
    settings: loadSettings(),
    writing: loadWritingRecords()
  };
}

/**
 * Check a backup file and save it, replacing current progress.
 * Accepts files from this version and from the older export button.
 * Throws an Error with a plain-language message if the file is not usable.
 */
export function restoreBackup(text: string): void {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This file is not a HSK Pocket backup (it is not valid JSON).');
  }
  const d = data as Partial<BackupFile>;
  if (!d || typeof d !== 'object' || !d.progressMap || typeof d.progressMap !== 'object') {
    throw new Error('This file does not contain HSK Pocket progress.');
  }

  const validIds = new Set(ALL_COMBINED_WORDS.map((w) => w.id));
  const statuses: LearningStatus[] = ['new', 'learning', 'mastered', 'difficult'];
  const cleanMap: Record<number, WordProgress> = {};
  for (const [key, value] of Object.entries(d.progressMap)) {
    const id = Number(key);
    if (!validIds.has(id) || !value || typeof value !== 'object') continue;
    const p = value as WordProgress;
    cleanMap[id] = {
      ...emptyProgress(id),
      ...p,
      wordId: id,
      status: statuses.includes(p.status) ? p.status : 'new'
    };
  }
  if (Object.keys(cleanMap).length === 0) {
    throw new Error('This backup has no words that match the current word list.');
  }

  saveWordProgressMap(cleanMap);
  if (d.stats && typeof d.stats === 'object') {
    saveUserStats({ ...createDefaultStats(), ...d.stats });
  }
  if (d.settings && typeof d.settings === 'object') {
    saveSettings({ ...DEFAULT_SETTINGS, ...d.settings });
  }
  if (d.writing && typeof d.writing === 'object') {
    saveWritingRecords(cleanWritingRecords(d.writing));
  }
}

/** Remove only this app's saved data (not other sites' data on the same domain). */
export function clearAllProgress() {
  [PROGRESS_STORAGE_KEY, LEGACY_PROGRESS_STORAGE_KEY, STATS_STORAGE_KEY, SETTINGS_STORAGE_KEY, WRITING_STORAGE_KEY].forEach((key) =>
    localStorage.removeItem(key)
  );
}

/** Blank progress for one word (exported for cloud sync). */
export { emptyProgress };

// ---------- First visit ----------

const ONBOARDED_KEY = 'hsk_onboarded_v1';

export function isOnboarded(): boolean {
  try {
    return localStorage.getItem(ONBOARDED_KEY) === '1';
  } catch {
    return true;
  }
}

export function setOnboarded() {
  try {
    localStorage.setItem(ONBOARDED_KEY, '1');
  } catch {
    // Private mode or storage full: onboarding may show again, which is harmless.
  }
}

/** True if this browser already holds study progress (an existing learner). */
export function hasAnyProgress(): boolean {
  try {
    const stats = localStorage.getItem(STATS_STORAGE_KEY);
    if (stats && (JSON.parse(stats) as Partial<UserStats>).xp) return true;
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY) ?? localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY);
    if (!raw) return false;
    const map = JSON.parse(raw) as Record<string, WordProgress>;
    return Object.values(map).some((p) => p && (p.srs || p.reviewCount > 0 || p.status !== 'new' || p.isFavorite));
  } catch {
    return false;
  }
}
