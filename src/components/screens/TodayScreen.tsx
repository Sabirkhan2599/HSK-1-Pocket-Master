import React, { useMemo } from 'react';
import { ArrowRight, BookOpen, Check, Headphones, MessageSquareQuote } from 'lucide-react';
import { HSKLevel, HSKWord, UserStats, WordProgress } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { isDue } from '../../utils/srs';
import { Screen } from '../../utils/router';
import { Page } from '../shell/AppShell';
import { Button, Card, NavRow, ProgressBar, SectionTitle } from '../ui';

interface TodayScreenProps {
  level: HSKLevel;
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  queue: { due: number; fresh: number };
  onNavigate: (screen: Screen) => void;
  onOpenDialogue: (id: string) => void;
}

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

export const TodayScreen: React.FC<TodayScreenProps> = ({ level, words, progressMap, stats, queue, onNavigate, onOpenDialogue }) => {
  const now = new Date();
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

  const dueTomorrow = useMemo(() => {
    const tomorrow = new Date(now);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return words.filter((w) => isDue(progressMap[w.id], tomorrow)).length;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, progressMap]);

  const dialogue = useMemo(() => {
    const forLevel = SITUATIONAL_PACKS.filter((d) => (d.level || 1) === level);
    if (forLevel.length === 0) return undefined;
    // A different dialogue each day
    const day = Math.floor(now.getTime() / 86_400_000);
    return forLevel[day % forLevel.length];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const isFirstDay = levelProgress.started === 0 && doneToday === 0;
  const dateLabel = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <Page>
      <div className="mb-6 sm:mb-8">
        <p className="text-[13px] text-slate-500">{dateLabel}</p>
        <h1 className="text-[28px] sm:text-[34px] leading-tight font-semibold tracking-tight text-slate-900 mt-0.5">
          {greeting(now)}
        </h1>
      </div>

      {/* The one thing to do today */}
      <Card className="p-5 sm:p-7 mb-4">
        {total > 0 ? (
          <>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[13px] font-medium text-indigo-700">{config.name} · Today&apos;s session</p>
                <h2 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-slate-900 mt-1 leading-snug">
                  {isFirstDay ? 'Learn your first words' : queue.due > 0 ? 'Review, then learn new words' : 'Learn new words'}
                </h2>
              </div>
              <span className="hidden sm:block font-hanzi text-[44px] leading-none text-slate-200 select-none" aria-hidden="true">
                今天
              </span>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-5 text-[15px] text-slate-700">
              {queue.due > 0 && (
                <span>
                  <span className="font-semibold text-slate-900 font-mono">{queue.due}</span> to review
                </span>
              )}
              {queue.fresh > 0 && (
                <span>
                  <span className="font-semibold text-slate-900 font-mono">{queue.fresh}</span> new {queue.fresh === 1 ? 'word' : 'words'}
                </span>
              )}
              <span className="text-slate-500">about {estimateMinutes(queue.due, queue.fresh)} min</span>
            </div>

            <Button size="lg" className="w-full sm:w-auto mt-6" onClick={() => onNavigate('review')}>
              {doneToday > 0 ? 'Continue session' : 'Start session'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </>
        ) : (
          <div className="flex items-start gap-4">
            <span className="w-11 h-11 shrink-0 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Check className="w-5 h-5" strokeWidth={2.5} />
            </span>
            <div>
              <h2 className="text-[20px] font-semibold tracking-tight text-slate-900">You&apos;re done for today</h2>
              <p className="text-[15px] text-slate-500 mt-1 leading-relaxed">
                Your words are scheduled to come back just before you would forget them.
                {dueTomorrow > 0 ? ` About ${dueTomorrow} will be ready tomorrow.` : ' Come back tomorrow for new words.'}
              </p>
            </div>
          </div>
        )}

        {/* Daily goal */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <div className="flex items-center justify-between text-[13px] mb-2">
            <span className="text-slate-500">Daily goal</span>
            <span className="text-slate-700 font-mono">
              <span className="font-semibold text-slate-900">{Math.min(doneToday, goal)}</span> / {goal} cards
            </span>
          </div>
          <ProgressBar value={doneToday} max={goal} />
        </div>
      </Card>

      {/* Level progress */}
      <Card className="p-5 sm:p-6 mb-8">
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <h2 className="text-[15px] font-semibold text-slate-900">{config.name} words</h2>
          <button type="button" onClick={() => onNavigate('me')} className="text-[13px] font-medium text-slate-500 hover:text-slate-900">
            See progress
          </button>
        </div>
        <div className="flex h-2 rounded-full overflow-hidden bg-slate-100" aria-hidden="true">
          <div className="bg-emerald-500" style={{ width: `${(levelProgress.known / words.length) * 100}%` }} />
          <div className="bg-indigo-300" style={{ width: `${(levelProgress.learning / words.length) * 100}%` }} />
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-[13px] text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="font-mono font-semibold text-slate-900">{levelProgress.known}</span> known well
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-300" />
            <span className="font-mono font-semibold text-slate-900">{levelProgress.learning}</span> learning
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-200" />
            <span className="font-mono font-semibold text-slate-900">{words.length - levelProgress.started}</span> not started
          </span>
        </div>
      </Card>

      <SectionTitle>{total > 0 ? 'After your session' : 'Keep going'}</SectionTitle>
      <div className="space-y-3">
        {dialogue && (
          <NavRow
            icon={MessageSquareQuote}
            title={dialogue.titleEn}
            meta={dialogue.title}
            description="A short real-life dialogue at your level, with audio."
            onClick={() => onOpenDialogue(dialogue.id)}
          />
        )}
        <NavRow
          icon={Headphones}
          title="Listening"
          description="Hear a word, pick the right meaning. Trains your ear for tones."
          onClick={() => onNavigate('practice/listening')}
        />
        <NavRow
          icon={BookOpen}
          title={`All ${config.name} words`}
          description="Browse and search the word list, with examples."
          onClick={() => onNavigate('learn/words')}
        />
      </div>
    </Page>
  );
};
