import { describe, expect, it } from 'vitest';
import { createDefaultStats, markActiveToday, rollStatsToToday } from '../storage';
import { daysBetweenKeys, localDateKey } from '../date';

describe('local dates', () => {
  it('uses the local calendar day, not UTC', () => {
    // 07:30 local time is still the same local day even where UTC is the previous day.
    expect(localDateKey(new Date(2026, 11, 14, 7, 30))).toBe('2026-12-14');
    expect(localDateKey(new Date(2026, 11, 14, 23, 59))).toBe('2026-12-14');
  });

  it('counts days between keys across months', () => {
    expect(daysBetweenKeys('2026-11-30', '2026-12-01')).toBe(1);
    expect(daysBetweenKeys('2026-12-14', '2026-12-14')).toBe(0);
  });
});

describe('streak and daily count', () => {
  it('returns a fresh default object each time', () => {
    const a = createDefaultStats();
    a.xp = 999;
    expect(createDefaultStats().xp).toBe(0);
  });

  it('starts a streak on the first day of study', () => {
    const s = markActiveToday(createDefaultStats(), '2026-12-14');
    expect(s.streakDays).toBe(1);
    expect(s.lastActiveDate).toBe('2026-12-14');
  });

  it('extends the streak on the next day, once', () => {
    const day1 = markActiveToday(createDefaultStats(), '2026-12-14');
    const day2 = markActiveToday(day1, '2026-12-15');
    expect(day2.streakDays).toBe(2);
    expect(markActiveToday(day2, '2026-12-15').streakDays).toBe(2);
  });

  it('opening the app does not extend the streak, but a missed day breaks it', () => {
    const studied = { ...markActiveToday(createDefaultStats(), '2026-12-14'), todayReviewedCount: 12 };
    const nextDay = rollStatsToToday(studied, '2026-12-15');
    expect(nextDay.streakDays).toBe(1);
    expect(nextDay.todayReviewedCount).toBe(0);
    expect(rollStatsToToday(studied, '2026-12-17').streakDays).toBe(0);
  });

  it('restarts the streak at 1 after a gap', () => {
    const studied = markActiveToday(createDefaultStats(), '2026-12-10');
    expect(markActiveToday(studied, '2026-12-14').streakDays).toBe(1);
  });
});
