// Date helpers that use the learner's own time zone.
// `new Date().toISOString()` is in UTC, which made the day (streak, daily goal)
// change at 8 AM in China. These helpers use local midnight instead.

/** Local calendar day as YYYY-MM-DD. */
export function localDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Whole local calendar days from `fromKey` to `toKey` (both YYYY-MM-DD). */
export function daysBetweenKeys(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  // Date.UTC avoids daylight-saving shifts when counting days.
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86_400_000);
}

/** The last millisecond of the learner's current local day. */
export function endOfLocalDay(date: Date = new Date()): Date {
  const end = new Date(date);
  end.setHours(23, 59, 59, 999);
  return end;
}
