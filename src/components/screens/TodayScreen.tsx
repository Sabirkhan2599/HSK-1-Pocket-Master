import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  BookMarked,
  Check,
  Headphones,
  Lock,
  MessageSquareQuote,
  Mic,
  PenLine,
  PenTool,
  PartyPopper,
  Volume2,
  X
} from 'lucide-react';
import { HSKLevel, HSKWord, UserStats, WordProgress } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { isDue, isNewWord } from '../../utils/srs';
import { daysBetweenKeys, localDateKey } from '../../utils/date';
import { speakChinese } from '../../utils/audio';
import { Screen } from '../../utils/router';
import { Page } from '../shell/AppShell';
import { Card, CountUp, NavRow, SectionTitle, SkillTile } from '../ui';
import { MapBackdrop, RouteMap, RouteStop } from './RouteMap';
import { Pinyin } from '../../utils/pinyin';
import { Flame } from '../shell/Flame';

interface TodayScreenProps {
  level: HSKLevel;
  /** Learner's first name, if they gave one */
  name?: string;
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  queue: { due: number; fresh: number; nextIds?: number[] };
  /** Characters still to write in today's session (0 when done or turned off). */
  writingLeft?: number;
  onNavigate: (screen: Screen) => void;
  onOpenDialogue: (id: string) => void;
  /** Open a word's details. */
  onSelectWord?: (word: HSKWord) => void;
}

/** New words come in the order of the word list, so a unit is the next 20 of them. */
const UNIT_SIZE = 20;

function greeting(now: Date): string {
  const h = now.getHours();
  if (h < 5) return 'Good evening';
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

/** Rough session length: a review takes ~8 seconds, a new word ~25. */
function estimateMinutes(due: number, fresh: number): number {
  return Math.max(1, Math.round((due * 8 + fresh * 25) / 60));
}

/** The most common topic among a unit's words, used as the unit's name. */
function unitName(unitWords: HSKWord[]): string {
  const counts = new Map<string, number>();
  unitWords.forEach((w) => counts.set(w.category, (counts.get(w.category) || 0) + 1));
  let best = '';
  let bestCount = 0;
  counts.forEach((c, name) => {
    if (c > bestCount) {
      best = name;
      bestCount = c;
    }
  });
  return best;
}

/** A circle that fills up as the daily goal is reached. */
const GoalRing: React.FC<{ value: number; max: number; size?: number; light?: boolean }> = ({ value, max, size = 116, light = false }) => {
  const stroke = 10;
  const r = size / 2 - stroke;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${value} of ${max} cards today`}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="goalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f59e3b" />
            <stop offset="1" stopColor="#b84a30" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={light ? 'rgb(255 255 255 / 0.22)' : 'var(--soft-red)'} strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={light ? '#fff' : 'url(#goalGrad)'}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          className="ring-draw"
          style={{ transition: 'stroke-dashoffset 0.6s ease', ['--ring-c' as string]: c } as React.CSSProperties}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
        <span className={`text-[26px] font-extrabold font-mono ${light ? '' : 'text-slate-900'}`}>{Math.min(value, max)}</span>
        <span className={`text-[11px] ${light ? 'opacity-80' : 'text-slate-500'}`}>of {max}</span>
      </div>
    </div>
  );
};

const WEEKDAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
/** Chinese weekday names: 日 Sunday, 一 Monday ... 六 Saturday */
const WEEKDAY_HANZI = ['日', '一', '二', '三', '四', '五', '六'];

export const TodayScreen: React.FC<TodayScreenProps> = ({ level, name, words, progressMap, stats, queue, writingLeft = 0, onNavigate, onOpenDialogue, onSelectWord }) => {
  const [openUnit, setOpenUnit] = useState<number | null>(null);
  const [lockedHint, setLockedHint] = useState<number | null>(null);
  const now = new Date();
  const todayKey = localDateKey(now);
  const config = getLevelConfig(level);
  const total = queue.due + queue.fresh;
  const doneToday = stats.todayReviewedCount;
  const goal = stats.dailyGoal || 20;

  const levelProgress = useMemo(() => {
    let known = 0;
    let learning = 0;
    words.forEach((w) => {
      const s = progressMap[w.id]?.status;
      if (s === 'mastered') known++;
      else if (s === 'learning' || s === 'difficult') learning++;
    });
    return { known, learning, started: known + learning };
  }, [words, progressMap]);

  // The level split into units of 20 words, in the order new words are taught
  const units = useMemo(() => {
    const list: Array<{ index: number; name: string; started: number; total: number; preview: string[]; words: HSKWord[] }> = [];
    for (let i = 0; i < words.length; i += UNIT_SIZE) {
      const slice = words.slice(i, i + UNIT_SIZE);
      list.push({
        index: list.length,
        name: unitName(slice),
        started: slice.filter((w) => !isNewWord(progressMap[w.id])).length,
        total: slice.length,
        preview: slice.slice(0, 3).map((w) => w.hanzi),
        words: slice
      });
    }
    return list;
  }, [words, progressMap]);
  const currentUnit = Math.max(
    0,
    units.findIndex((u) => u.started < u.total)
  );
  const allUnitsDone = units.length > 0 && units.every((u) => u.started === u.total);
  // The current unit, one before it (if any) and the next ones
  const windowStart = Math.max(0, Math.min(currentUnit - 1, units.length - 4));
  const visibleUnits = units.slice(windowStart, windowStart + 4);

  const dueTomorrow = useMemo(() => {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return words.filter((w) => isDue(progressMap[w.id], tomorrow)).length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, progressMap]);

  const dayNumber = Math.floor(now.getTime() / 86_400_000);

  const dialogue = useMemo(() => {
    const forLevel = SITUATIONAL_PACKS.filter((d) => (d.level || 1) === level);
    if (forLevel.length === 0) return undefined;
    return forLevel[dayNumber % forLevel.length];
  }, [level, dayNumber]);

  const wordOfDay = useMemo(() => (words.length ? words[(dayNumber * 37) % words.length] : undefined), [words, dayNumber]);

  // The last 7 days, ending today: which of them are part of the current streak
  const week = useMemo(() => {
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
      return { label: WEEKDAY_LETTERS[d.getDay()], hanzi: WEEKDAY_HANZI[d.getDay()], key, done, isToday: key === todayKey && !studiedToday };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stats.lastActiveDate, stats.streakDays, todayKey]);

  const isFirstDay = levelProgress.started === 0 && doneToday === 0;
  const dateLabel = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  const unitLabel = units[currentUnit] ? `Unit ${currentUnit + 1}: ${units[currentUnit].name}` : '';
  const levelPct = words.length ? Math.round((levelProgress.started / words.length) * 100) : 0;

  const heroTitle = isFirstDay
    ? 'Learn your first words'
    : queue.due > 0 && queue.fresh > 0
      ? `Review ${queue.due}, then learn ${queue.fresh} new`
      : queue.due > 0
        ? `Review ${queue.due} ${queue.due === 1 ? 'word' : 'words'}`
        : `Learn ${queue.fresh} new ${queue.fresh === 1 ? 'word' : 'words'}`;

  const cardsLeft = Math.max(0, goal - doneToday);

  // Stops on the banner's goal map: up to 6 units around the current one
  const mapStart = Math.max(0, Math.min(currentUnit - 2, units.length - 6));
  const routeStops: RouteStop[] = units.slice(mapStart, mapStart + 6).map((u) => ({
    label: `Unit ${u.index + 1}`,
    state: u.started === u.total ? 'done' : u.index === currentUnit ? 'current' : 'next'
  }));
  const streakAtRisk = stats.streakDays > 0 && stats.lastActiveDate !== todayKey;

  // Daily goal + streak, one card
  const goalCard = (
    <Card className="p-5">
      <div className="flex items-center gap-4">
        <GoalRing value={doneToday} max={goal} size={92} />
        <div className="min-w-0">
          <h2 className="text-[16px] font-bold text-slate-900">Daily goal</h2>
          <p className="text-[13px] text-slate-500 mt-0.5 leading-snug">
            {cardsLeft > 0 ? `${cardsLeft} more ${cardsLeft === 1 ? 'card' : 'cards'} to reach today's goal.` : 'Goal reached. Brilliant!'}
          </p>
          {streakAtRisk && (
            <p className="text-[12.5px] font-semibold text-indigo-700 mt-1.5 leading-snug">Study today to keep your {stats.streakDays}‑day streak.</p>
          )}
        </div>
      </div>
      <div className="mt-5 pt-4 border-t border-slate-100">
        <div className="flex items-baseline justify-between mb-3">
          <span className="text-[13px] font-bold text-slate-900">
            {stats.streakDays > 0 ? `${stats.streakDays} day streak` : 'No streak yet'}
          </span>
          <span className="text-[11.5px] text-slate-500">Study every day to keep it burning</span>
        </div>
        <ol className="flex justify-between" aria-label="Last 7 days">
          {week.map((d, i) => (
            <li key={d.key} className="flex flex-col items-center gap-1.5 text-[11px] font-semibold text-slate-500">
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center pop-in ${
                  d.done ? 'bg-[var(--soft-orange)]' : d.isToday ? 'border-2 border-dashed border-[#f2672a]/60' : 'bg-slate-100'
                }`}
                style={{ animationDelay: `${0.15 + i * 0.07}s` }}
              >
                <Flame size={20} lit={d.done} animate={false} />
              </span>
              {d.label}
            </li>
          ))}
        </ol>
      </div>
    </Card>
  );

  return (
    <Page wide>
      <div className="mb-5 sm:mb-7 flex items-end justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium text-slate-500">{dateLabel}</p>
          <h1 className="text-[28px] sm:text-[36px] leading-tight font-extrabold tracking-tight text-slate-900 mt-0.5">{greeting(now)}
            {name ? (
              <>
                ,{' '}
                <span className="text-indigo-600">{name}</span>
              </>
            ) : null}
          </h1>
        </div>
      </div>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_330px] gap-4 sm:gap-6">
        {/* Main column */}
        <div className="flex flex-col gap-4 sm:gap-6 min-w-0 stagger">
          {/* The one thing to do today */}
          {total > 0 ? (
            <section className="hero-card pop-in @container relative overflow-hidden rounded-[28px]">
              <MapBackdrop />
              {/* Goal map on the right of a wide banner */}
              <div className="hidden @[560px]:block absolute right-3 top-3 bottom-3 w-[44%]">
                <RouteMap stops={routeStops} goalLabel={config.name} className="w-full h-full" />
              </div>

              <div className="relative p-5 sm:p-8 @[560px]:max-w-[56%]">
                <p className="text-[12px] font-bold uppercase tracking-[0.12em] opacity-80">Today&apos;s session · {config.name}</p>
                <h2 className="text-[26px] sm:text-[32px] font-extrabold tracking-tight leading-[1.1] mt-2 text-balance">{heroTitle}</h2>
                {queue.fresh > 0 && unitLabel && <p className="text-[14px] opacity-85 mt-2">{unitLabel}</p>}
                {writingLeft > 0 && (
                  <p className="text-[14px] opacity-85 mt-1 flex items-center gap-1.5">
                    <PenLine className="w-3.5 h-3.5" /> Then write {writingLeft} character{writingLeft === 1 ? '' : 's'} from memory
                  </p>
                )}
                <dl className="mt-5 grid grid-cols-3 max-w-[360px] rounded-2xl glass-chip divide-x divide-white/20">
                  {[
                    { value: queue.fresh, label: 'new words' },
                    { value: queue.due, label: queue.due === 1 ? 'review' : 'reviews' },
                    { value: estimateMinutes(queue.due, queue.fresh) + (writingLeft > 0 ? 1 : 0), label: 'minutes' }
                  ].map((s) => (
                    <div key={s.label} className="px-3 py-2.5 text-center">
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="text-[20px] font-extrabold font-mono leading-none"><CountUp value={s.value} /></dd>
                      <dd className="text-[11.5px] opacity-80 mt-1">{s.label}</dd>
                    </div>
                  ))}
                </dl>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('review')}
                    className="hero-btn sheen mt-5 w-full @[560px]:w-auto inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-2xl text-[16px] font-bold whitespace-nowrap shadow-[0_6px_16px_-6px_rgb(0_0_0/0.35)] active:scale-[0.98] transition-transform"
                  >
                    {doneToday > 0 ? 'Continue session' : 'Start session'}
                    <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.5} />
                  </button>
                </div>
                {/* Goal map as a strip on narrow banners */}
                <RouteMap stops={routeStops} goalLabel={config.name} variant="strip" className="@[560px]:hidden block w-full h-auto mt-5 -mb-1" />
              </div>
            </section>
          ) : (
            <section className="pop-in relative overflow-hidden rounded-[28px] p-5 sm:p-8 text-white bg-[radial-gradient(120%_140%_at_100%_0%,#4fae7c_0%,#2f8a5a_50%,#226b45_100%)] shadow-[0_18px_40px_-16px_rgb(35_110_70/0.55)]">
              <span aria-hidden="true" className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/[0.08]" />
              <div className="relative flex items-start gap-4">
                <span className="w-12 h-12 shrink-0 rounded-full bg-white/20 flex items-center justify-center">
                  <PartyPopper className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="text-[23px] sm:text-[28px] font-extrabold tracking-tight leading-tight">
                    {writingLeft > 0 ? 'Cards done. One more step' : 'You\u2019re done for today!'}
                  </h2>
                  <p className="text-[15px] opacity-90 mt-1.5 leading-relaxed max-w-lg">
                    {writingLeft > 0
                      ? `Write ${writingLeft} character${writingLeft === 1 ? '' : 's'} from your words to finish today's session. It takes about a minute.`
                      : `Great work. Your words will come back just before you would forget them.${
                          dueTomorrow > 0 ? ` About ${dueTomorrow} will be ready tomorrow.` : ' Come back tomorrow for new words.'
                        }`}
                  </p>
                </div>
              </div>
              <div className="relative mt-6 flex flex-col sm:flex-row gap-2">
                {writingLeft > 0 && (
                  <button
                    type="button"
                    onClick={() => onNavigate('today/write')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-2xl bg-[#fff] text-[#1f5a3b] text-[15px] font-bold active:scale-[0.98] transition-transform"
                  >
                    <PenLine className="w-4 h-4" strokeWidth={2.5} />
                    Write {writingLeft} character{writingLeft === 1 ? '' : 's'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('practice/listening')}
                  className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-2xl text-[15px] font-bold active:scale-[0.98] transition-transform ${
                    writingLeft > 0 ? 'bg-white/15 text-white ring-1 ring-white/30' : 'bg-[#fff] text-[#1f5a3b]'
                  }`}
                >
                  Keep practising
                  <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </div>
            </section>
          )}

          <div className="xl:hidden">{goalCard}</div>

          {/* Units of the level */}
          <section>
            <div className="flex items-end justify-between gap-3 mb-3">
              <div>
                <h2 className="text-[17px] font-bold tracking-tight text-slate-900">Your {config.name} path</h2>
                <p className="text-[13px] text-slate-500 mt-0.5">
                  {allUnitsDone ? 'Every unit started' : `Unit ${currentUnit + 1} of ${units.length}`} ·{' '}
                  <span className="font-mono">{levelProgress.started}</span>/<span className="font-mono">{words.length}</span> words ·{' '}
                  <span className="font-mono">{levelPct}%</span>
                </p>
              </div>
              <button type="button" onClick={() => onNavigate('me')} className="shrink-0 text-[13px] font-semibold text-indigo-700 hover:text-indigo-900">
                See progress
              </button>
            </div>
            <ol className="grid grid-cols-2 sm:grid-cols-4 gap-3" aria-label="Units">
              {visibleUnits.map((u) => {
                const state = u.started === u.total ? 'done' : u.index === currentUnit ? 'current' : u.started > 0 ? 'partial' : 'locked';
                const pct = Math.round((u.started / u.total) * 100);
                const open = () => {
                  if (state === 'current') onNavigate('review');
                  else if (state === 'locked') {
                    setLockedHint(u.index);
                    window.setTimeout(() => setLockedHint((h) => (h === u.index ? null : h)), 2200);
                  } else setOpenUnit(u.index);
                };
                return (
                  <li key={u.index} className="min-w-0 flex">
                  <button
                    type="button"
                    onClick={open}
                    aria-label={
                      state === 'current'
                        ? `Unit ${u.index + 1}, ${u.name}: continue learning`
                        : state === 'locked'
                          ? `Unit ${u.index + 1}, ${u.name}: locked`
                          : `Unit ${u.index + 1}, ${u.name}: see its words`
                    }
                    className={`lift w-full text-left min-w-0 rounded-[22px] p-4 flex flex-col gap-3 outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      lockedHint === u.index ? 'answer-wrong ' : ''
                    }${
                      state === 'current'
                        ? 'surface !border-2 !border-indigo-500 shadow-[0_10px_24px_-12px_rgb(168_69_44/0.45)]'
                        : state === 'locked'
                          ? 'bg-[var(--muted)] opacity-80 border border-transparent'
                          : 'surface'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-bold uppercase tracking-wider ${state === 'current' ? 'text-indigo-600' : 'text-slate-500'}`}>
                        Unit {u.index + 1}
                      </span>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center ${
                          state === 'done'
                            ? 'bg-emerald-600 text-white'
                            : state === 'current'
                              ? 'bg-indigo-600 text-white'
                              : state === 'partial'
                                ? 'bg-indigo-100 text-indigo-700'
                                : 'bg-white/70 text-slate-400'
                        }`}
                      >
                        {state === 'done' ? (
                          <Check className="w-3.5 h-3.5" strokeWidth={3} />
                        ) : state === 'locked' ? (
                          <Lock className="w-3 h-3" strokeWidth={2.5} />
                        ) : (
                          <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                        )}
                      </span>
                    </div>
                    <div className={`text-[14px] font-bold leading-snug min-h-[2.5em] ${state === 'locked' ? 'text-slate-500' : 'text-slate-900'}`}>{u.name}</div>
                    <div className={`font-hanzi text-[20px] tracking-wide truncate ${state === 'locked' ? 'text-slate-400' : 'text-slate-700'}`}>
                      {u.preview.join(' ')}
                    </div>
                    <div>
                      <div className="h-1.5 rounded-full bg-slate-900/[0.07] overflow-hidden">
                        <div
                          className={`h-full rounded-full ${state === 'done' ? 'bg-emerald-500' : 'bg-indigo-500'}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <div className="text-[11.5px] text-slate-500 mt-1.5 font-mono">
                        {lockedHint === u.index ? (
                          <span className="font-sans font-semibold text-slate-600">Finish Unit {currentUnit + 1} first</span>
                        ) : (
                          <>
                            {u.started}/{u.total} words
                          </>
                        )}
                      </div>
                    </div>
                  </button>
                  </li>
                );
              })}
            </ol>
          </section>

          {/* Skills */}
          <div>
            <SectionTitle>Practise your skills</SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <SkillTile icon={Headphones} tone="blue" hanzi="听" title="Listening" description="Train your ear" onClick={() => onNavigate('practice/listening')} />
              <SkillTile icon={Mic} tone="green" hanzi="说" title="Speaking" description="Say it out loud" onClick={() => onNavigate('practice/speaking')} />
              <SkillTile icon={PenTool} tone="amber" hanzi="写" title="Writing" description="Stroke order" onClick={() => onNavigate('practice/writing')} />
              <SkillTile icon={BookMarked} tone="plum" hanzi="读" title="Reading" description="Read and choose" onClick={() => onNavigate('practice/reading')} />
            </div>
          </div>
        </div>

        {/* Side column */}
        <div className="grid md:grid-cols-2 xl:flex xl:flex-col gap-4 sm:gap-6 min-w-0 content-start">
          <div className="hidden xl:block">{goalCard}</div>

          {/* Word of the day */}
          {wordOfDay && (
            <Card className="p-5">
              <p className="text-[11.5px] font-bold uppercase tracking-wider text-slate-500">Word of the day</p>
              <div className="flex items-start justify-between gap-3 mt-2">
                <div className="min-w-0">
                  <p className="font-hanzi text-[44px] leading-[1.1]">
                    {Array.from(wordOfDay.hanzi).map((ch, i) => (
                      <span key={i} className={`tone-${wordOfDay.tones[i] ?? 0}`}>
                        {ch}
                      </span>
                    ))}
                  </p>
                  <p className="text-[17px] font-semibold text-slate-700 mt-1">{wordOfDay.pinyin}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakChinese(wordOfDay.hanzi)}
                  aria-label={`Hear ${wordOfDay.hanzi}`}
                  className="w-11 h-11 shrink-0 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center hover:bg-indigo-100 active:scale-95 transition"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
              <p className="text-[15px] font-semibold text-slate-900 mt-2">{wordOfDay.english}</p>
              {wordOfDay.example && (
                <p className="text-[13px] text-slate-500 mt-1.5 leading-relaxed">
                  <span className="font-hanzi text-slate-700">{wordOfDay.example.hanzi}</span> {wordOfDay.example.english}
                  <Pinyin as="span" zh={wordOfDay.example.hanzi} py={wordOfDay.example.pinyin} hint className="block mt-1" />
                </p>
              )}
            </Card>
          )}

          {dialogue && (
            <NavRow
              icon={MessageSquareQuote}
              tone="amber"
              title={dialogue.titleEn}
              meta={dialogue.title}
              description="A short real-life dialogue at your level, with audio."
              onClick={() => onOpenDialogue(dialogue.id)}
            />
          )}
        </div>
      </div>
      <UnitSheet unit={openUnit === null ? null : units[openUnit]} progressMap={progressMap} onClose={() => setOpenUnit(null)} onSelectWord={onSelectWord} />
    </Page>
  );
};

/** The words of a unit, opened from its card on the path. */
const UnitSheet: React.FC<{
  unit: { index: number; name: string; started: number; total: number; words: HSKWord[] } | null | undefined;
  progressMap: Record<number, WordProgress>;
  onClose: () => void;
  onSelectWord?: (w: HSKWord) => void;
}> = ({ unit, progressMap, onClose, onSelectWord }) => {
  React.useEffect(() => {
    if (!unit) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, [unit, onClose]);
  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {unit && (
        <motion.div
          className="fixed inset-0 z-[65] flex items-end sm:items-center justify-center bg-black/40 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Unit ${unit.index + 1}: ${unit.name}`}
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="w-full sm:max-w-[480px] max-h-[85dvh] flex flex-col rounded-t-[28px] sm:rounded-[28px] bg-[var(--surface-solid)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">Unit {unit.index + 1}</p>
                <h2 className="text-[20px] font-bold text-slate-900 leading-tight">{unit.name}</h2>
                <p className="text-[12.5px] text-slate-500 mt-0.5">
                  {unit.started}/{unit.total} words started
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 shrink-0 rounded-full grid place-items-center text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <ul className="overflow-y-auto px-3 pb-[max(1rem,env(safe-area-inset-bottom))] divide-y divide-[var(--card-border)]">
              {unit.words.map((w) => {
                const started = !isNewWord(progressMap[w.id]);
                return (
                  <li key={w.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectWord?.(w)}
                      className="flex-1 min-w-0 flex items-center gap-3 px-2 py-2.5 rounded-xl text-left hover:bg-slate-50"
                    >
                      <span className={`font-hanzi text-[22px] w-16 shrink-0 ${started ? 'text-slate-900' : 'text-slate-400'}`}>{w.hanzi}</span>
                      <span className="min-w-0">
                        <span className="block text-[13px] text-indigo-700">{w.pinyin}</span>
                        <span className="block text-[13.5px] text-slate-600 truncate">{w.english}</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => speakChinese(w.hanzi)}
                      aria-label={`Play ${w.hanzi}`}
                      className="w-9 h-9 shrink-0 rounded-full grid place-items-center text-slate-500 hover:text-indigo-700 hover:bg-indigo-50"
                    >
                      <Volume2 className="w-[18px] h-[18px]" />
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
