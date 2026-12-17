import { describe, expect, it } from 'vitest';
import { compactProgress, mergeCloudData, mergeSettings, mergeStats, mergeWord, mergeWriting, parseCloudData, CloudData } from '../sync';
import { createDefaultStats, DEFAULT_SETTINGS } from '../storage';
import { WordProgress } from '../../types';

const blank = (id: number): WordProgress => ({
  wordId: id,
  status: 'new',
  reviewCount: 0,
  correctCount: 0,
  incorrectCount: 0,
  isFavorite: false
});

const studied = (id: number, updatedAt: string, extra: Partial<WordProgress> = {}): WordProgress => ({
  ...blank(id),
  status: 'learning',
  reviewCount: 1,
  updatedAt,
  ...extra
});

describe('word merge', () => {
  it('keeps the newer change', () => {
    const older = studied(1, '2026-12-01T10:00:00Z', { status: 'learning' });
    const newer = studied(1, '2026-12-02T10:00:00Z', { status: 'mastered' });
    expect(mergeWord(older, newer)?.status).toBe('mastered');
    expect(mergeWord(newer, older)?.status).toBe('mastered');
  });

  it('a studied word beats a blank one', () => {
    const s = studied(1, '2026-12-01T10:00:00Z');
    expect(mergeWord(blank(1), s)).toBe(s);
    expect(mergeWord(s, blank(1))).toBe(s);
  });

  it('a newer "reset to new" wins over older study', () => {
    const old = studied(1, '2026-12-01T10:00:00Z', { status: 'mastered' });
    const reset = { ...old, status: 'new' as const, updatedAt: '2026-12-03T10:00:00Z' };
    expect(mergeWord(old, reset)?.status).toBe('new');
  });

  it('falls back to lastStudied for older data without updatedAt', () => {
    const a = { ...studied(1, ''), updatedAt: undefined, lastStudied: '2026-12-05T00:00:00Z', status: 'difficult' as const };
    const b = { ...studied(1, ''), updatedAt: undefined, lastStudied: '2026-12-01T00:00:00Z' };
    expect(mergeWord(a, b)?.status).toBe('difficult');
  });
});

describe('compact progress', () => {
  it('drops untouched words', () => {
    const map = { 1: blank(1), 2: studied(2, '2026-12-01T00:00:00Z'), 3: { ...blank(3), isFavorite: true } };
    expect(Object.keys(compactProgress(map)).sort()).toEqual(['2', '3']);
  });
});

describe('stats merge', () => {
  it('adds points earned on both devices since the last sync', () => {
    const base = { xp: 100, totalQuizzesTaken: 2, totalGamesPlayed: 1 };
    const local = { ...createDefaultStats(), xp: 130, totalQuizzesTaken: 3 };
    const remote = { ...createDefaultStats(), xp: 150, totalQuizzesTaken: 2 };
    const merged = mergeStats(local, remote, base);
    expect(merged.xp).toBe(180);
    expect(merged.totalQuizzesTaken).toBe(3);
  });

  it('does not double count on the first sync', () => {
    const local = { ...createDefaultStats(), xp: 200 };
    const remote = { ...createDefaultStats(), xp: 150 };
    expect(mergeStats(local, remote).xp).toBe(200);
  });

  it('takes the streak from the device that studied most recently', () => {
    const local = { ...createDefaultStats(), streakDays: 9, lastActiveDate: '2026-12-10' };
    const remote = { ...createDefaultStats(), streakDays: 3, lastActiveDate: '2026-12-14' };
    const merged = mergeStats(local, remote);
    expect(merged.streakDays).toBe(3);
    expect(merged.lastActiveDate).toBe('2026-12-14');
  });

  it('keeps the best high score from each side', () => {
    const local = createDefaultStats();
    local.highScores.memoryMatch = 40;
    const remote = createDefaultStats();
    remote.highScores.wordQuiz = 90;
    const merged = mergeStats(local, remote);
    expect(merged.highScores.memoryMatch).toBe(40);
    expect(merged.highScores.wordQuiz).toBe(90);
  });
});

describe('settings merge', () => {
  it('newest settings win, and untouched settings take the cloud copy', () => {
    const local = { ...DEFAULT_SETTINGS, currentLevel: 2 as const, updatedAt: '2026-12-02T00:00:00Z' };
    const remote = { ...DEFAULT_SETTINGS, currentLevel: 3 as const, updatedAt: '2026-12-01T00:00:00Z' };
    expect(mergeSettings(local, remote).currentLevel).toBe(2);
    expect(mergeSettings({ ...DEFAULT_SETTINGS }, remote).currentLevel).toBe(3);
  });
});

describe('whole merge', () => {
  it('combines words from two devices', () => {
    const now = '2026-12-14T00:00:00Z';
    const local: CloudData = {
      version: 1, savedAt: now, progress: { 1: studied(1, now) }, stats: createDefaultStats(), settings: { ...DEFAULT_SETTINGS }
    };
    const remote: CloudData = { ...local, progress: { 2: studied(2, now) } };
    expect(Object.keys(mergeCloudData(local, remote).progress).sort()).toEqual(['1', '2']);
  });

  it('rejects data that is not ours', () => {
    expect(parseCloudData(null)).toBeNull();
    expect(parseCloudData({ hello: 1 })).toBeNull();
    expect(parseCloudData({ progress: {} })?.stats.xp).toBe(0);
  });
});

describe('writing progress sync', () => {
  it('keeps the best result and newest date for each character', () => {
    const merged = mergeWriting(
      { 好: { written: 3, best: 2, last: '2026-12-10T00:00:00Z' }, 你: { written: 1, best: 0, last: '2026-12-01T00:00:00Z' } },
      { 好: { written: 2, best: 0, last: '2026-12-12T00:00:00Z' }, 我: { written: 1, best: 1, last: '2026-12-11T00:00:00Z' } }
    );
    expect(merged.好).toEqual({ written: 3, best: 0, last: '2026-12-12T00:00:00Z' });
    expect(Object.keys(merged).sort()).toEqual(['你', '好', '我'].sort());
  });

  it('reads cloud rows saved before writing existed', () => {
    const parsed = parseCloudData({ progress: {}, stats: {}, settings: {} });
    expect(parsed?.writing).toEqual({});
    const bad = parseCloudData({ progress: {}, writing: { 好: { written: 'x' }, 你: { written: 1, best: 0, last: 'a' } } });
    expect(Object.keys(bad!.writing!)).toEqual(['你']);
  });
});
