import React, { useMemo } from 'react';
import {
  ArrowRight,
  BookMarked,
  Check,
  Flame,
  Headphones,
  Lock,
  MessageSquareQuote,
  Mic,
  PenTool,
  PartyPopper,
  Volume2
} from 'lucide-react';
import { HSKLevel, HSKWord, UserStats, WordProgress } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { isDue, isNewWord } from '../../utils/srs';
import { daysBetweenKeys, localDateKey } from '../../utils/date';
import { speakChinese } from '../../utils/audio';
import { Screen } from '../../utils/router';
import { Page } from '../shell/AppShell';
import { Card, NavRow, SectionTitle, SkillTile } from '../ui';

interface TodayScreenProps {
  level: HSKLevel;
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  queue: { due: number; fresh: number };
  onNavigate: (screen: Screen) => void;
  onOpenDialogue: (id: string) => void;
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
const GoalRing: React.FC<{ value: number; max: number; size?: number }> = ({ value, max, size = 116 }) => {
  const stroke = 10;
  const r = size / 2 - stroke;
  const c = 2 * Math.PI * r;
  const pct = max > 0 ? Math.min(1, value / max) : 0;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={`${value} of ${max} cards today`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(255 255 255 / 0.22)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#fff"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct)}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight">
        <span className="text-[26px] font-extrabold font-mono">{Math.min(value, max)}</span>
        <span className="text-[11px] opacity-80">of {max} today</span>
      </div>
    </div>
  );
};

const WEEKDAY_LETTERS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export const TodayScreen: React.FC<TodayScreenProps> = ({ level, words, progressMap, stats, queue, onNavigate, onOpenDialogue }) => {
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
    const list: Array<{ index: number; name: string; started: number; total: number }> = [];
    for (let i = 0; i < words.length; i += UNIT_SIZE) {
      const slice = words.slice(i, i + UNIT_SIZE);
      list.push({
        index: list.length,
        name: unitName(slice),
        started: slice.filter((w) => !isNewWord(progressMap[w.id])).length,
        total: slice.length
      });
    }
    return list;
  }, [words, progressMap]);
  const currentUnit = Math.max(
    0,
    units.findIndex((u) => u.started < u.total)
  );
  const allUnitsDone = units.length > 0 && units.every((u) => u.started === u.total);
  // Show a window of up to 7 units around the current one
  const windowStart = Math.max(0, Math.min(currentUnit - 2, units.length - 7));
  const visibleUnits = units.slice(windowStart, windowStart + 7);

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
      return { label: WEEKDAY_LETTERS[d.getDay()], key, done, isToday: key === todayKey && !studiedToday };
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

  const weekCard = (
          <Card className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[16px] font-bold text-slate-900">Last 7 days</h2>
              <span className="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-[#fff1e3] text-[12.5px] font-bold text-[#d45f1c]">
                <Flame className="w-3.5 h-3.5" fill="currentColor" />
                {stats.streakDays > 0 ? `${stats.streakDays} day streak` : 'Start a streak'}
              </span>
            </div>
            <ol className="flex justify-between mt-4">
              {week.map((d) => (
                <li key={d.key} className="flex flex-col items-center gap-1.5 text-[11.5px] font-semibold text-slate-500">
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      d.done
                        ? 'flame-fill text-white'
                        : d.isToday
                          ? 'bg-white border-2 border-dashed border-[#e0662a] text-[#e0662a]'
                          : 'bg-[#f1ebe3] text-slate-300'
                    }`}
                  >
                    {d.done ? <Check className="w-4 h-4" strokeWidth={3} /> : d.isToday ? <Flame className="w-3.5 h-3.5" fill="currentColor" /> : null}
                  </span>
                  {d.label}
                </li>
              ))}
            </ol>
          </Card>
  );

  return (
    <Page wide>
      <div className="mb-5 sm:mb-7">
        <p className="text-[13px] font-medium text-slate-500">{dateLabel}</p>
        <h1 className="text-[28px] sm:text-[36px] leading-tight font-extrabold tracking-tight text-slate-900 mt-0.5">{greeting(now)}</h1>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_330px] gap-4 sm:gap-6">
        {/* Main column */}
        <div className="flex flex-col gap-4 sm:gap-6 min-w-0">
          {/* The one thing to do today */}
          {total > 0 ? (
            <section className="hero-card pop-in relative overflow-hidden rounded-[26px] p-5 sm:p-7">
              <span
                className="font-hanzi absolute -right-3 -top-10 text-[150px] sm:text-[190px] leading-none font-bold text-white/[0.09] select-none pointer-events-none"
                aria-hidden="true"
              >
                学
              </span>
              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full bg-white/[0.17] text-[12.5px] font-bold">
                    <Flame className="w-3.5 h-3.5" fill="currentColor" /> Day {stats.streakDays + (stats.lastActiveDate === todayKey ? 0 : 1)}
                  </span>
                  <p className="text-[13px] font-semibold opacity-85 mt-4">{config.name} · Today&apos;s session</p>
                  <h2 className="text-[23px] sm:text-[30px] font-extrabold tracking-tight leading-[1.15] mt-1">{heroTitle}</h2>
                  <p className="text-[14px] opacity-80 mt-2.5">
                    About {estimateMinutes(queue.due, queue.fresh)} min
                    {queue.fresh > 0 && unitLabel ? ` · ${unitLabel}` : ''}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <GoalRing value={doneToday} max={goal} />
                </div>
                <div className="sm:hidden -mr-1">
                  <GoalRing value={doneToday} max={goal} size={84} />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('review')}
                className="relative mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-2xl bg-white text-indigo-800 text-[16px] font-bold shadow-[0_6px_16px_-6px_rgb(0_0_0/0.35)] hover:bg-[#fff8f5] active:scale-[0.98] transition-transform"
              >
                {doneToday > 0 ? 'Continue session' : 'Start session'}
                <ArrowRight className="w-[18px] h-[18px]" strokeWidth={2.5} />
              </button>
            </section>
          ) : (
            <section className="pop-in relative overflow-hidden rounded-[26px] p-5 sm:p-7 text-white bg-[radial-gradient(120%_140%_at_100%_0%,#4fae7c_0%,#2f8a5a_50%,#226b45_100%)] shadow-[0_18px_40px_-16px_rgb(35_110_70/0.55)]">
              <span className="font-hanzi absolute -right-3 -top-10 text-[150px] sm:text-[190px] leading-none font-bold text-white/[0.1] select-none" aria-hidden="true">
                好
              </span>
              <div className="relative flex items-start gap-4">
                <span className="w-12 h-12 shrink-0 rounded-full bg-white/20 flex items-center justify-center">
                  <PartyPopper className="w-6 h-6" />
                </span>
                <div>
                  <h2 className="text-[23px] sm:text-[28px] font-extrabold tracking-tight leading-tight">You&apos;re done for today!</h2>
                  <p className="text-[15px] opacity-90 mt-1.5 leading-relaxed max-w-lg">
                    Great work. Your words will come back just before you would forget them.
                    {dueTomorrow > 0 ? ` About ${dueTomorrow} will be ready tomorrow.` : ' Come back tomorrow for new words.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('practice/listening')}
                className="relative mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 h-12 px-6 rounded-2xl bg-white text-emerald-800 text-[15px] font-bold active:scale-[0.98] transition-transform"
              >
                Keep practising
                <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
              </button>
            </section>
          )}

          <div className="lg:hidden">{weekCard}</div>

          {/* Journey through the level */}
          <Card className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-[17px] font-bold tracking-tight text-slate-900">Your {config.name} journey</h2>
                <p className="text-[13px] text-slate-500 mt-0.5">
                  {allUnitsDone ? 'Every unit started. ' : `Unit ${currentUnit + 1} of ${units.length} · `}
                  <span className="font-mono">{levelProgress.started}</span> of <span className="font-mono">{words.length}</span> words
                </p>
              </div>
              <span className="shrink-0 h-7 px-2.5 rounded-full bg-emerald-50 text-emerald-700 text-[12.5px] font-bold flex items-center font-mono">
                {levelPct}%
              </span>
            </div>

            <ol className="flex items-center mt-5" aria-label="Units">
              {visibleUnits.map((u, i) => {
                const state = u.started === u.total ? 'done' : u.index === currentUnit ? 'current' : u.started > 0 ? 'partial' : 'locked';
                return (
                  <React.Fragment key={u.index}>
                    <li
                      title={`Unit ${u.index + 1}: ${u.name} (${u.started}/${u.total})`}
                      className={`w-9 h-9 sm:w-11 sm:h-11 shrink-0 rounded-full flex items-center justify-center text-[13px] font-extrabold font-mono ${
                        state === 'done'
                          ? 'bg-emerald-600 text-white'
                          : state === 'current'
                            ? 'bg-indigo-600 text-white ring-[5px] ring-indigo-100'
                            : state === 'partial'
                              ? 'bg-indigo-100 text-indigo-700'
                              : 'bg-[#efe8de] text-slate-400'
                      }`}
                    >
                      {state === 'done' ? <Check className="w-4 h-4" strokeWidth={3} /> : state === 'locked' ? <Lock className="w-3.5 h-3.5" strokeWidth={2.5} /> : u.index + 1}
                    </li>
                    {i < visibleUnits.length - 1 && (
                      <li aria-hidden="true" className={`flex-1 h-1.5 mx-0.5 rounded-full ${state === 'done' ? 'bg-emerald-600' : 'bg-[#efe8de]'}`} />
                    )}
                  </React.Fragment>
                );
              })}
            </ol>
            {units[currentUnit] && !allUnitsDone && (
              <p className="mt-3 text-[13px] text-slate-600">
                Now: <span className="font-semibold text-slate-900">{units[currentUnit].name}</span>
                <span className="text-slate-400"> · </span>
                <span className="font-mono">{units[currentUnit].started}</span>/<span className="font-mono">{units[currentUnit].total}</span> words started
              </p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 pt-4 border-t border-slate-100 text-[13px] text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                <span className="font-mono font-bold text-slate-900">{levelProgress.known}</span> known well
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                <span className="font-mono font-bold text-slate-900">{levelProgress.learning}</span> learning
              </span>
              <button type="button" onClick={() => onNavigate('me')} className="ml-auto font-semibold text-indigo-700 hover:text-indigo-900">
                See progress
              </button>
            </div>
          </Card>

          {/* Skills */}
          <div>
            <SectionTitle>Practise your skills</SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <SkillTile icon={Headphones} tone="blue" title="Listening" description="Train your ear" onClick={() => onNavigate('practice/listening')} />
              <SkillTile icon={Mic} tone="green" title="Speaking" description="Say it out loud" onClick={() => onNavigate('practice/speaking')} />
              <SkillTile icon={PenTool} tone="amber" title="Writing" description="Draw characters" onClick={() => onNavigate('practice/writing')} />
              <SkillTile icon={BookMarked} tone="plum" title="Reading" description="Read and choose" onClick={() => onNavigate('practice/reading')} />
            </div>
          </div>
        </div>

        {/* Side column */}
        <div className="flex flex-col gap-4 sm:gap-6 min-w-0">
          <div className="hidden lg:block">{weekCard}</div>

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
    </Page>
  );
};
