import React from 'react';
import { Check, Lock } from 'lucide-react';
import { AppSettings, UserStats } from '../../types';
import {
  activeFrame,
  activeTitle,
  Award,
  AWARD_GROUPS,
  AWARDS,
  FRAMES,
  getAward,
  isFrameUnlocked,
  ProgressMeasure
} from '../../utils/awards';
import { Card } from '../ui';
import { ProfileAvatar } from './ProfileAvatar';

function formatDay(day: string): string {
  const d = new Date(`${day}T12:00:00`);
  return Number.isNaN(d.getTime()) ? day : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Titles and avatar frames: the learner picks what to show, and sees how to earn the rest. */
export const AwardsCard: React.FC<{
  measure: ProgressMeasure;
  stats: UserStats;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
}> = ({ measure, stats, settings, onUpdateSettings }) => {
  const earned = stats.awards || {};
  const frame = activeFrame(settings.profileFrame, earned);
  const title = activeTitle(settings.profileTitle, earned);
  const earnedCount = AWARDS.filter((a) => earned[a.id]).length;

  return (
    <Card className="p-5 sm:p-6 mb-8">
      <div className="flex items-baseline justify-between gap-3 mb-1">
        <h3 className="text-[15px] font-semibold text-slate-900">Frames</h3>
        <span className="text-[12.5px] text-slate-500">Tap one you&apos;ve earned to wear it</span>
      </div>
      <div role="radiogroup" aria-label="Avatar frame" className="pt-3 grid grid-cols-4 sm:grid-cols-7 gap-x-1.5 gap-y-2">
        {FRAMES.map((f) => {
          const unlocked = isFrameUnlocked(f, earned);
          const selected = frame === f.id;
          const award = getAward(f.awardId);
          return (
            <button
              key={f.id}
              type="button"
              role="radio"
              aria-checked={selected}
              disabled={!unlocked}
              onClick={() => onUpdateSettings({ profileFrame: f.id })}
              title={unlocked ? f.name : `Locked: ${award?.requirement}`}
              className={`min-w-0 flex flex-col items-center justify-start gap-1.5 rounded-2xl py-2.5 px-1 transition-colors ${
                selected ? 'bg-[var(--soft-red)]' : unlocked ? 'hover:bg-slate-100' : 'cursor-not-allowed'
              }`}
            >
              <span className={`relative ${unlocked ? '' : 'opacity-35 grayscale-[0.6]'}`}>
                <ProfileAvatar size={52} frame={f.id} name={settings.userName} />
                {!unlocked && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-6 h-6 rounded-full bg-[#1c1917]/70 text-[#fff] flex items-center justify-center">
                      <Lock className="w-3 h-3" />
                    </span>
                  </span>
                )}
                {selected && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center ring-2 ring-[var(--surface-solid)]">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                )}
              </span>
              <span className="text-[12px] font-semibold text-slate-800 leading-tight whitespace-nowrap">
                <span className="font-normal text-slate-500 mr-0.5">{f.hanzi}</span> {f.name}
              </span>
              {!unlocked && award && <span className="text-[10.5px] leading-tight text-slate-500 text-center px-1">{shortRequirement(award)}</span>}
            </button>
          );
        })}
      </div>

      <div className="flex items-baseline justify-between gap-3 mt-7 mb-1">
        <h3 className="text-[15px] font-semibold text-slate-900">Titles</h3>
        <span className="text-[12.5px] text-slate-500 font-mono">
          {earnedCount} / {AWARDS.length} earned
        </span>
      </div>
      <p className="text-[13px] text-slate-500 mb-4">
        Earned from real milestones, never from points. Choose the one shown under your name.
      </p>

      <div className="space-y-6">
        {AWARD_GROUPS.map((g) => (
          <section key={g.id}>
            <div className="text-[12px] font-bold uppercase tracking-[0.08em] text-slate-500">{g.title}</div>
            <div className="text-[12.5px] text-slate-500 mb-2.5">{g.subtitle}</div>
            <div role="radiogroup" aria-label={g.title} className="grid sm:grid-cols-2 gap-2.5">
              {AWARDS.filter((a) => a.group === g.id).map((a) => (
                <TitleTile
                  key={a.id}
                  award={a}
                  measure={measure}
                  earnedOn={earned[a.id]}
                  selected={title?.id === a.id}
                  onSelect={() => onUpdateSettings({ profileTitle: a.id })}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
      {title && (
        <button
          type="button"
          onClick={() => onUpdateSettings({ profileTitle: 'none' })}
          className="mt-4 text-[13px] font-semibold text-slate-500 hover:text-slate-800"
        >
          Hide my title
        </button>
      )}
    </Card>
  );
};

function shortRequirement(a: Award): string {
  switch (a.id) {
    case 'qimeng':
      return 'Study 10 words';
    case 'hengxin':
      return '7-day streak';
    case 'duxing':
      return '30-day streak';
    case 'xiucai':
      return 'Finish HSK 1';
    case 'jinshi':
      return 'Finish HSK 3';
    case 'zhuangyuan':
      return 'Finish HSK 4';
    default:
      return a.requirement;
  }
}

const TitleTile: React.FC<{
  award: Award;
  measure: ProgressMeasure;
  earnedOn?: string;
  selected: boolean;
  onSelect: () => void;
}> = ({ award, measure, earnedOn, selected, onSelect }) => {
  const [done, needed] = award.progress(measure);
  const pct = Math.min(100, Math.round((done / needed) * 100));
  const earned = Boolean(earnedOn);

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      disabled={!earned}
      onClick={onSelect}
      className={`relative text-left rounded-2xl p-4 border transition-[background-color,border-color,box-shadow] ${
        selected
          ? 'border-[#c9a13b]/70 bg-[linear-gradient(135deg,var(--soft-amber),transparent)] shadow-[0_8px_22px_-14px_rgb(170_120_20/0.7)]'
          : earned
          ? 'border-[var(--card-border)] hover:border-[#c9a13b]/60'
          : 'border-dashed border-[var(--card-border)] cursor-default'
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`shrink-0 min-w-11 h-11 px-2 rounded-xl flex items-center justify-center text-[16px] font-bold tracking-wide ${
            earned ? 'text-[#7a4b0c] bg-[linear-gradient(135deg,#fbecc4,#e8c877)] shadow-[inset_0_0_0_1px_rgb(150_100_20/0.25)]' : 'text-slate-400 bg-slate-100'
          }`}
          lang="zh-CN"
        >
          {award.hanzi.length > 2 ? award.hanzi.slice(0, 2) : award.hanzi}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2 flex-wrap">
            <span lang="zh-CN" className={`text-[15px] font-bold ${earned ? 'text-slate-900' : 'text-slate-500'}`}>
              {award.hanzi}
            </span>
            <span className="text-[12px] text-slate-500">{award.pinyin}</span>
          </div>
          <div className={`text-[13.5px] font-semibold ${earned ? 'text-slate-800' : 'text-slate-500'}`}>{award.title}</div>
          <p className="text-[12.5px] text-slate-500 mt-1 leading-snug">{earned ? award.meaning : award.requirement}</p>
          {earned ? (
            <div className="text-[11.5px] text-[#a07421] font-semibold mt-2">Earned {formatDay(earnedOn!)}</div>
          ) : (
            <div className="mt-2.5 flex items-center gap-2">
              <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-[linear-gradient(90deg,#c19a32,#e5c260)]" style={{ width: `${pct}%` }} />
              </div>
              <span className="text-[11px] text-slate-500 font-mono">
                {Math.min(done, needed).toLocaleString()} / {needed.toLocaleString()}
              </span>
            </div>
          )}
        </div>
        {selected && (
          <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#b8892a] text-[#fff] flex items-center justify-center">
            <Check className="w-3 h-3" strokeWidth={3} />
          </span>
        )}
      </div>
    </button>
  );
};
