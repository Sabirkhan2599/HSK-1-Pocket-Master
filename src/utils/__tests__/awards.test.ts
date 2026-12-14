import { describe, expect, it } from 'vitest';
import { HSKLevel, HSKWord, WordProgress } from '../../types';
import { activeFrame, activeTitle, AWARDS, measureProgress, newlyEarned } from '../awards';
import { mergeAwards, mergeStats } from '../sync';
import { createDefaultStats, markActiveToday } from '../storage';

const words = (level: HSKLevel, n: number, start: number) =>
  Array.from({ length: n }, (_, i) => ({ id: start + i, level } as HSKWord));
const all = [...words(1, 100, 1), ...words(2, 50, 1001)];
const levelOf = (w: HSKWord) => w.level as HSKLevel;
const mastered = (ids: number[]) =>
  Object.fromEntries(ids.map((id) => [id, { wordId: id, status: 'mastered', reviewCount: 3 } as WordProgress]));

describe('awards', () => {
  it('measures words known well per level and the best streak', () => {
    const m = measureProgress(all, mastered([1, 2, 1001]), { streakDays: 4, bestStreak: 9 }, levelOf);
    expect(m.knownWell).toBe(3);
    expect(m.started).toBe(3);
    expect(m.levels[1]).toEqual({ knownWell: 2, total: 100 });
    expect(m.bestStreak).toBe(9);
  });

  it('finishes a level at 90% known well', () => {
    const ids = Array.from({ length: 90 }, (_, i) => i + 1);
    const m = measureProgress(all, mastered(ids), { streakDays: 0 }, levelOf);
    const ids89 = newlyEarned(measureProgress(all, mastered(ids.slice(1)), { streakDays: 0 }, levelOf), {}).map((a) => a.id);
    expect(newlyEarned(m, {}).map((a) => a.id)).toContain('xiucai');
    expect(ids89).not.toContain('xiucai');
  });

  it('does not award twice', () => {
    const m = measureProgress(all, {}, { streakDays: 7 }, levelOf);
    expect(newlyEarned(m, {}).map((a) => a.id)).toEqual(['hengxin']);
    expect(newlyEarned(m, { hengxin: '2026-12-14' })).toEqual([]);
  });

  it('picks the shown title and frame', () => {
    const earned = { qimeng: '2026-01-01', xiucai: '2026-02-01', hengxin: '2026-01-05' };
    expect(activeTitle(undefined, earned)?.id).toBe('xiucai');
    expect(activeTitle('hengxin', earned)?.id).toBe('hengxin');
    expect(activeTitle('zhuangyuan', earned)?.id).toBe('xiucai'); // not earned: falls back
    expect(activeTitle('none', earned)).toBeUndefined();
    expect(activeFrame(undefined, earned)).toBe('cinnabar');
    expect(activeFrame('jade', earned)).toBe('jade');
    expect(activeFrame('gold', earned)).toBe('cinnabar');
    expect(activeFrame('none', earned)).toBe('none');
    expect(activeFrame(undefined, {})).toBe('none');
  });

  it('has unique ids', () => {
    expect(new Set(AWARDS.map((a) => a.id)).size).toBe(AWARDS.length);
  });
});

describe('syncing awards', () => {
  it('keeps awards from both devices, earliest day wins', () => {
    expect(mergeAwards({ a: '2026-01-02', b: '2026-03-01' }, { a: '2026-01-01', c: '2026-02-01' })).toEqual({
      a: '2026-01-01',
      b: '2026-03-01',
      c: '2026-02-01'
    });
  });

  it('keeps the best streak from both devices', () => {
    const l = { ...createDefaultStats(), bestStreak: 12, streakDays: 2, lastActiveDate: '2026-12-14' };
    const r = { ...createDefaultStats(), bestStreak: 5, streakDays: 5, lastActiveDate: '2026-12-13' };
    expect(mergeStats(l, r).bestStreak).toBe(12);
  });

  it('records the best streak while studying', () => {
    const s = markActiveToday({ ...createDefaultStats(), streakDays: 6, lastActiveDate: '2026-12-13' }, '2026-12-14');
    expect(s.streakDays).toBe(7);
    expect(s.bestStreak).toBe(7);
  });
});
