import { describe, expect, it } from 'vitest';
import { applyReview, buildDailyQueue, formatInterval, isDue, isNewWord, previewIntervals } from '../srs';
import { WordProgress } from '../../types';

const fresh = (wordId: number): WordProgress => ({
  wordId,
  status: 'new',
  reviewCount: 0,
  correctCount: 0,
  incorrectCount: 0,
  isFavorite: false
});

const day = (iso: string) => new Date(iso);

describe('applyReview', () => {
  it('schedules a new word and records the first study day', () => {
    const now = day('2026-12-14T10:00:00');
    const p = applyReview(fresh(1), 'good', now);
    expect(p.srs).toBeDefined();
    expect(p.reviewCount).toBe(1);
    expect(p.correctCount).toBe(1);
    expect(p.firstStudied).toBe('2026-12-14');
    expect(p.nextReviewDate).toBe(p.srs!.due);
    expect(new Date(p.srs!.due).getTime()).toBeGreaterThan(now.getTime());
  });

  it('marks Again as difficult and counts it as incorrect', () => {
    const p = applyReview(fresh(1), 'again', day('2026-12-14T10:00:00'));
    expect(p.status).toBe('difficult');
    expect(p.incorrectCount).toBe(1);
  });

  it('gives longer intervals for Easy than for Hard', () => {
    const now = day('2026-12-14T10:00:00');
    const hard = applyReview(fresh(1), 'hard', now);
    const easy = applyReview(fresh(1), 'easy', now);
    expect(new Date(easy.srs!.due).getTime()).toBeGreaterThan(new Date(hard.srs!.due).getTime());
  });

  it('reaches "mastered" after several successful reviews spread over time', () => {
    let p = fresh(1);
    let now = day('2026-01-01T09:00:00');
    for (let i = 0; i < 8; i++) {
      p = applyReview(p, 'good', now);
      now = new Date(p.srs!.due);
    }
    expect(p.status).toBe('mastered');
  });
});

describe('isDue and the daily queue', () => {
  it('treats words labelled before the scheduler existed as due once', () => {
    expect(isDue({ ...fresh(1), status: 'learning' })).toBe(true);
    expect(isDue(fresh(1))).toBe(false);
  });

  it('counts a word as due any time on its due day', () => {
    const now = day('2026-12-14T08:00:00');
    const p = { ...fresh(1), srs: { ...applyReview(fresh(1), 'good', now).srs!, due: day('2026-12-14T22:00:00').toISOString() } };
    expect(isDue(p, now)).toBe(true);
    expect(isDue(p, day('2026-12-13T23:00:00'))).toBe(false);
  });

  it('adds only the daily allowance of new words, minus those started today', () => {
    const now = day('2026-12-14T10:00:00');
    const map: Record<number, WordProgress> = {};
    for (let id = 1; id <= 20; id++) map[id] = fresh(id);
    map[1] = applyReview(map[1], 'good', now); // started today, still in learning steps
    const queue = buildDailyQueue(Object.keys(map).map(Number), map, 5, now);
    expect(queue.due).toEqual([1]);
    expect(queue.fresh).toEqual([2, 3, 4, 5]);
    expect(isNewWord(map[1])).toBe(false);
  });
});

describe('interval labels', () => {
  it('formats minutes, days and months', () => {
    expect(formatInterval(60_000)).toBe('1m');
    expect(formatInterval(3 * 86_400_000)).toBe('3d');
    expect(formatInterval(60 * 86_400_000)).toBe('2mo');
  });

  it('previews one label per rating', () => {
    const labels = previewIntervals(undefined, day('2026-12-14T10:00:00'));
    expect(Object.keys(labels)).toEqual(['again', 'hard', 'good', 'easy']);
  });
});
