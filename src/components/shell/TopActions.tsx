import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Moon, Settings, Sun } from 'lucide-react';
import { UserStats } from '../../types';
import { daysBetweenKeys, localDateKey } from '../../utils/date';
import { useTheme } from '../../utils/theme';
import { Flame } from './Flame';

const WEEKDAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
/** Chinese weekday names: 日 Sunday, 一 Monday ... 六 Saturday */
const WEEKDAY_HANZI = ['日', '一', '二', '三', '四', '五', '六'];

export interface StreakDay {
  key: string;
  label: string;
  hanzi: string;
  done: boolean;
  /** Today, not studied yet. */
  isToday: boolean;
}

/** The last 7 days, ending today, and which of them belong to the current streak. */
export function lastSevenDays(stats: UserStats, now = new Date()): StreakDay[] {
  const todayKey = localDateKey(now);
  const studiedToday = stats.lastActiveDate === todayKey;
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - 6 + i);
    const key = localDateKey(d);
    let done = false;
    if (stats.lastActiveDate && stats.streakDays > 0) {
      const back = daysBetweenKeys(key, stats.lastActiveDate);
      done = back >= 0 && back < stats.streakDays;
    }
    return { key, label: WEEKDAY_LETTERS[d.getDay()], hanzi: WEEKDAY_HANZI[d.getDay()], done, isToday: key === todayKey && !studiedToday };
  });
}

/** Streak: a red seal with the day count. Tap it for the week. */
export const StreakButton: React.FC<{ stats: UserStats }> = ({ stats }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const todayKey = localDateKey();
  const studiedToday = stats.lastActiveDate === todayKey;
  const streak = stats.streakDays;
  const best = Math.max(stats.bestStreak ?? 0, streak);
  const week = useMemo(() => lastSevenDays(stats), [stats]);
  const lit = streak > 0;

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', esc);
    };
  }, [open]);

  const message = !lit
    ? 'Study today to start your streak.'
    : studiedToday
      ? 'Today is stamped. See you tomorrow.'
      : `Study today to keep your ${streak}-day streak.`;

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`${streak} day streak`}
        className={`group relative h-9 pl-2 pr-3 rounded-full flex items-center gap-1.5 surface !rounded-full transition-colors ${
          lit ? 'text-slate-900' : 'text-slate-500'
        }`}
      >
        <span className="relative flex">
          {/* Soft breathing glow while the streak still needs today's stamp */}
          {lit && !studiedToday && !reduce && <span aria-hidden className="streak-halo" />}
          <motion.span
            key={studiedToday ? 'stamped' : 'waiting'}
            initial={reduce ? false : { scale: 1.5, rotate: -14, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.15 }}
            className="relative flex"
          >
            <Flame size={24} lit={lit} animate={!reduce} />
          </motion.span>
        </span>
        <motion.span
          key={streak}
          initial={reduce ? false : { y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="font-mono text-[14px] font-bold tabular-nums"
        >
          {streak}
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Your streak"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-x-3 top-[60px] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 z-50 sm:w-[296px] rounded-[22px] bg-[var(--surface-solid)] border border-[var(--card-border)] shadow-[0_24px_50px_-20px_rgb(0_0_0/0.35)] p-4 origin-top-right"
          >
            <div className="flex items-center gap-3">
              <span className={`w-12 h-12 rounded-2xl flex items-center justify-center ${lit ? 'bg-[var(--soft-orange)]' : 'bg-slate-100'}`}>
                <Flame size={30} lit={lit} animate={!reduce} />
              </span>
              <div className="min-w-0">
                <div className="text-[16px] font-extrabold text-slate-900 leading-tight">
                  {streak === 1 ? '1 day streak' : `${streak} day streak`}
                </div>
                <div className="text-[12.5px] text-slate-500 mt-0.5">Best: {best} {best === 1 ? 'day' : 'days'}</div>
              </div>
            </div>
            <ol className="mt-4 flex justify-between" aria-label="Last 7 days">
              {week.map((d, i) => (
                <li key={d.key} className="flex flex-col items-center gap-1 text-[10.5px] font-semibold text-slate-500">
                  <motion.span
                    initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18, delay: 0.05 + i * 0.05 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      d.done ? 'bg-[var(--soft-orange)]' : d.isToday ? 'border-2 border-dashed border-[#f2672a]/60' : 'bg-slate-100'
                    }`}
                  >
                    <Flame size={18} lit={d.done} animate={false} />
                  </motion.span>
                  {d.label}
                </li>
              ))}
            </ol>
            <p className={`mt-3.5 text-[13px] leading-snug ${lit && !studiedToday ? 'text-indigo-700 font-semibold' : 'text-slate-600'}`}>{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const ThemeButton: React.FC = () => {
  const [, setTheme, dark] = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="w-9 h-9 shrink-0 rounded-full surface !rounded-full flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={dark ? 'sun' : 'moon'}
          initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.2 }}
          className="flex"
        >
          {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export const SettingsButton: React.FC<{ onClick: () => void; active?: boolean }> = ({ onClick, active }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Settings"
    title="Settings"
    className={`w-9 h-9 shrink-0 rounded-full surface !rounded-full flex items-center justify-center transition-colors ${
      active ? 'text-indigo-600' : 'text-slate-600 hover:text-slate-900'
    }`}
  >
    <Settings className="w-[18px] h-[18px] transition-transform duration-500 hover:rotate-90" />
  </button>
);
