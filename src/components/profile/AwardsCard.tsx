import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, Lock } from 'lucide-react';
import { AppSettings, UserStats } from '../../types';
import {
  activeFrame,
  activeTitle,
  Award,
  AWARD_GROUPS,
  AWARDS,
  AwardGroup,
  FrameId,
  FRAMES,
  getAward,
  isFrameUnlocked,
  ProgressMeasure
} from '../../utils/awards';
import { Button, Card } from '../ui';
import { ProfileAvatar } from './ProfileAvatar';

/** Fired by other parts of the app (the title under your name, a new-title toast) to open the picker. */
export const OPEN_TITLES_EVENT = 'hsk-open-titles';

export function openTitlesPicker() {
  window.dispatchEvent(new Event(OPEN_TITLES_EVENT));
  setTimeout(() => document.getElementById('titles')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
}

function formatDay(day: string): string {
  const d = new Date(`${day}T12:00:00`);
  return Number.isNaN(d.getTime()) ? day : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

const GROUP_LABEL: Record<AwardGroup, string> = { path: 'Scholar’s path', devotion: 'Devotion', words: 'Vocabulary' };

type Tab = 'titles' | 'frames';

/**
 * Titles and avatar frames. Closed, it is a single row showing what the learner wears now.
 * Open, it is a small editor with two tabs; nothing changes until they press Save.
 */
export const AwardsCard: React.FC<{
  measure: ProgressMeasure;
  stats: UserStats;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
}> = ({ measure, stats, settings, onUpdateSettings }) => {
  const earned = stats.awards || {};
  const savedFrame = activeFrame(settings.profileFrame, earned);
  const savedTitle = activeTitle(settings.profileTitle, earned);
  const savedTitleId = savedTitle?.id ?? 'none';

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('titles');
  const [group, setGroup] = useState<AwardGroup>('path');
  const [draftTitle, setDraftTitle] = useState<string>(savedTitleId);
  const [draftFrame, setDraftFrame] = useState<FrameId>(savedFrame);
  const [justSaved, setJustSaved] = useState(false);

  // Start every edit from what is saved now (it can also change on another device).
  useEffect(() => {
    if (!open) {
      setDraftTitle(savedTitleId);
      setDraftFrame(savedFrame);
    }
  }, [open, savedTitleId, savedFrame]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_TITLES_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TITLES_EVENT, onOpen);
  }, []);

  const earnedCount = AWARDS.filter((a) => earned[a.id]).length;
  const framesUnlocked = FRAMES.filter((f) => isFrameUnlocked(f, earned)).length;
  const dirty = draftTitle !== savedTitleId || draftFrame !== savedFrame;
  const shownTitle = open ? getAward(draftTitle === 'none' ? undefined : draftTitle) : savedTitle;
  const shownFrame = open ? draftFrame : savedFrame;
  const frameName = FRAMES.find((f) => f.id === shownFrame)?.name ?? 'Plain';

  // The next title to aim for: the locked one closest to done.
  const next = useMemo(() => {
    return AWARDS.filter((a) => !earned[a.id])
      .map((a) => {
        const [d, n] = a.progress(measure);
        return { a, share: d / n };
      })
      .sort((x, y) => y.share - x.share)[0]?.a;
  }, [earned, measure]);

  const save = () => {
    onUpdateSettings({ profileTitle: draftTitle, profileFrame: draftFrame });
    setOpen(false);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2200);
  };

  const cancel = () => setOpen(false);

  return (
    <Card className="mb-8 overflow-hidden">
      {/* Summary row */}
      <div className="p-4 sm:p-5 flex items-center gap-4">
        <ProfileAvatar size={56} frame={shownFrame} name={settings.userName} />
        <div className="min-w-0 flex-1">
          {shownTitle ? (
            <div className="flex items-baseline gap-2 min-w-0">
              <span lang="zh-CN" className="font-hanzi text-[17px] font-bold text-[#a07421] shrink-0">
                {shownTitle.hanzi}
              </span>
              <span className="text-[15px] font-semibold text-slate-900 truncate">{shownTitle.title}</span>
            </div>
          ) : (
            <div className="text-[15px] font-semibold text-slate-500">No title shown</div>
          )}
          <div className="text-[12.5px] text-slate-500 mt-0.5 truncate">
            {frameName} frame · {earnedCount} of {AWARDS.length} titles earned
          </div>
        </div>
        <AnimatePresence>
          {justSaved && (
            <motion.span
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="hidden sm:inline-flex items-center gap-1 text-[13px] font-semibold text-emerald-700"
              role="status"
            >
              <Check className="w-4 h-4" strokeWidth={3} /> Saved
            </motion.span>
          )}
        </AnimatePresence>
        <Button variant="secondary" onClick={() => (open ? cancel() : setOpen(true))} aria-expanded={open} aria-controls="titles-editor" className="shrink-0 !px-3 sm:!px-4">
          {open ? 'Close' : (
            <>
              <span className="sm:hidden">Edit</span>
              <span className="hidden sm:inline">Customize</span>
            </>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </Button>
      </div>

      {!open && next && (
        <div className="px-4 sm:px-5 pb-4 -mt-1">
          <NextUp award={next} measure={measure} />
        </div>
      )}

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="titles-editor"
            key="editor"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--card-border)]">
              {/* Tabs */}
              <div className="px-4 sm:px-5 pt-4">
                <div role="tablist" aria-label="Customize profile" className="grid grid-cols-2 p-1 rounded-2xl bg-slate-100 max-w-sm">
                  {(
                    [
                      { id: 'titles', label: 'Title', count: `${earnedCount}/${AWARDS.length}` },
                      { id: 'frames', label: 'Frame', count: `${framesUnlocked}/${FRAMES.length}` }
                    ] as Array<{ id: Tab; label: string; count: string }>
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="tab"
                      aria-selected={tab === t.id}
                      onClick={() => setTab(t.id)}
                      className={`h-9 rounded-xl text-[13.5px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors ${
                        tab === t.id ? 'bg-[var(--surface-solid)] text-slate-900 ring-1 ring-[var(--card-border)] shadow-[0_1px_3px_rgb(0_0_0/0.12)]' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {t.label}
                      <span className="text-[11.5px] font-mono font-medium text-slate-400">{t.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {tab === 'titles' ? (
                <div className="px-4 sm:px-5 pt-4" role="tabpanel">
                  <div className="flex gap-1.5 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0" role="group" aria-label="Kind of title">
                    {AWARD_GROUPS.map((g) => {
                      const inGroup = AWARDS.filter((a) => a.group === g.id);
                      const got = inGroup.filter((a) => earned[a.id]).length;
                      return (
                        <button
                          key={g.id}
                          type="button"
                          aria-pressed={group === g.id}
                          onClick={() => setGroup(g.id)}
                          className={`shrink-0 whitespace-nowrap h-8 px-3 rounded-full border text-[12.5px] font-semibold transition-colors ${
                            group === g.id
                              ? 'bg-slate-900 border-slate-900 text-[var(--surface-solid)]'
                              : 'border-[var(--card-border)] text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {GROUP_LABEL[g.id]} <span className="opacity-60 font-mono font-medium ml-0.5">{got}/{inGroup.length}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[12.5px] text-slate-500 mt-2.5">{AWARD_GROUPS.find((g) => g.id === group)?.subtitle}</p>

                  <div role="radiogroup" aria-label="Title" className="mt-2 divide-y divide-[var(--card-border)]">
                    {AWARDS.filter((a) => a.group === group).map((a) => (
                      <TitleRow
                        key={a.id}
                        award={a}
                        measure={measure}
                        earnedOn={earned[a.id]}
                        selected={draftTitle === a.id}
                        onSelect={() => setDraftTitle(a.id)}
                      />
                    ))}
                  </div>
                  <label className="mt-1 flex items-center gap-2.5 py-2.5 text-[13px] text-slate-600 cursor-pointer w-fit">
                    <input
                      type="checkbox"
                      checked={draftTitle === 'none'}
                      onChange={(e) => setDraftTitle(e.target.checked ? 'none' : savedTitleId !== 'none' ? savedTitleId : bestEarned(earned) ?? 'none')}
                      className="w-4 h-4 accent-[var(--color-indigo-600)]"
                    />
                    Don&apos;t show a title under my name
                  </label>
                </div>
              ) : (
                <div className="px-4 sm:px-5 pt-4" role="tabpanel">
                  <div role="radiogroup" aria-label="Avatar frame" className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                    {FRAMES.map((f) => {
                      const unlocked = isFrameUnlocked(f, earned);
                      const selected = draftFrame === f.id;
                      const award = getAward(f.awardId);
                      return (
                        <button
                          key={f.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          disabled={!unlocked}
                          onClick={() => setDraftFrame(f.id)}
                          title={unlocked ? f.name : `Locked: ${award?.requirement}`}
                          className={`min-w-0 flex flex-col items-center gap-1 rounded-2xl py-2.5 px-1 border transition-colors ${
                            selected
                              ? 'border-indigo-600/50 bg-[var(--soft-red)]'
                              : unlocked
                              ? 'border-transparent hover:bg-slate-100'
                              : 'border-transparent cursor-not-allowed'
                          }`}
                        >
                          <span className={`relative ${unlocked ? '' : 'opacity-35 grayscale-[0.6]'}`}>
                            <ProfileAvatar size={44} frame={f.id} name={settings.userName} />
                            {!unlocked && (
                              <span className="absolute inset-0 flex items-center justify-center">
                                <span className="w-5 h-5 rounded-full bg-[#1c1917]/70 text-[#fff] flex items-center justify-center">
                                  <Lock className="w-2.5 h-2.5" />
                                </span>
                              </span>
                            )}
                          </span>
                          <span className={`text-[12px] font-semibold leading-tight ${unlocked ? 'text-slate-800' : 'text-slate-400'}`}>{f.name}</span>
                          {!unlocked && award && (
                            <span className="text-[10.5px] leading-tight text-slate-400 text-center">{shortRequirement(award)}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[12.5px] text-slate-500 mt-3">Each frame unlocks with a title. Locked ones show what to do next.</p>
                </div>
              )}

              {/* Save bar */}
              <div className="mt-4 px-4 sm:px-5 py-3.5 border-t border-[var(--card-border)] flex items-center justify-end gap-2 bg-[var(--surface-solid)]/40">
                <span className="mr-auto text-[12.5px] text-slate-500">{dirty ? 'You have unsaved changes' : 'No changes yet'}</span>
                <Button variant="ghost" onClick={cancel}>
                  Cancel
                </Button>
                <Button onClick={save} disabled={!dirty}>
                  <Check className="w-4 h-4" strokeWidth={2.5} /> Save
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

function bestEarned(earned: Record<string, string>): string | undefined {
  return [...AWARDS].reverse().find((a) => a.group === 'path' && earned[a.id])?.id ?? AWARDS.find((a) => earned[a.id])?.id;
}

/** A few words for small spaces, e.g. "Finish HSK 1" or "7-day streak". */
function shortRequirement(a: Award): string {
  const r = a.requirement;
  let m: RegExpMatchArray | null;
  if ((m = r.match(/^Finish (HSK \d)/))) return `Finish ${m[1]}`;
  if ((m = r.match(/^Study (\d+) days in a row$/))) return `${m[1]}-day streak`;
  if ((m = r.match(/^Study your first (\d+) words$/))) return `${m[1]} words`;
  if ((m = r.match(/^Know ([\d,]+) words well$/))) return `${m[1]} words known`;
  if (/all 2,000/.test(r)) return 'All 2,000 words';
  return r;
}

const Seal: React.FC<{ award: Award; earned: boolean; size?: 'sm' | 'md' }> = ({ award, earned, size = 'md' }) => (
  <span
    lang="zh-CN"
    className={`shrink-0 rounded-xl flex items-center justify-center font-hanzi font-bold ${
      size === 'sm' ? 'w-8 h-8 text-[12px]' : 'w-10 h-10 text-[14px]'
    } ${
      earned
        ? 'text-[#7a4b0c] bg-[linear-gradient(135deg,#fbecc4,#e8c877)] shadow-[inset_0_0_0_1px_rgb(150_100_20/0.25)]'
        : 'text-slate-400 bg-slate-100'
    }`}
  >
    {award.hanzi.slice(0, 2)}
  </span>
);

const ProgressLine: React.FC<{ done: number; needed: number }> = ({ done, needed }) => {
  const pct = Math.min(100, Math.round((done / needed) * 100));
  return (
    <span className="flex items-center gap-2 w-full">
      <span className="flex-1 h-1 rounded-full bg-slate-100 overflow-hidden">
        <span className="block h-full rounded-full bg-[linear-gradient(90deg,#c19a32,#e5c260)]" style={{ width: `${pct}%` }} />
      </span>
      <span className="text-[11px] text-slate-500 font-mono shrink-0">
        {Math.min(done, needed).toLocaleString()}/{needed.toLocaleString()}
      </span>
    </span>
  );
};

/** One compact row in the title list. */
const TitleRow: React.FC<{
  award: Award;
  measure: ProgressMeasure;
  earnedOn?: string;
  selected: boolean;
  onSelect: () => void;
}> = ({ award, measure, earnedOn, selected, onSelect }) => {
  const [done, needed] = award.progress(measure);
  const earned = Boolean(earnedOn);

  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-disabled={!earned}
      onClick={earned ? onSelect : undefined}
      title={earned ? award.meaning : award.requirement}
      className={`w-full text-left flex items-center gap-3 py-2.5 px-2 -mx-2 rounded-xl transition-colors ${
        earned ? 'hover:bg-slate-50 cursor-pointer' : 'cursor-default'
      } ${selected ? 'bg-[var(--soft-amber)]' : ''}`}
    >
      <Seal award={award} earned={earned} />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline gap-1.5 min-w-0">
          <span className={`text-[14px] font-semibold leading-snug ${earned ? 'text-slate-900' : 'text-slate-500'}`}>{award.title}</span>
          <span className="hidden sm:inline text-[12px] text-slate-400 shrink-0">
            <span lang="zh-CN" className="font-hanzi">{award.hanzi}</span> {award.pinyin}
          </span>
        </span>
        <span className="block mt-1">
          {earned ? (
            <span className="text-[12px] text-[#a07421] font-semibold">Earned {formatDay(earnedOn!)}</span>
          ) : (
            <span className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
              <span className="text-[12px] text-slate-500 shrink-0">
                <span className="sm:hidden">{shortRequirement(award)}</span>
                <span className="hidden sm:inline">{award.requirement}</span>
              </span>
              <span className="sm:max-w-[200px] flex-1">
                <ProgressLine done={done} needed={needed} />
              </span>
            </span>
          )}
        </span>
      </span>
      <span
        aria-hidden
        className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center border-2 transition-colors ${
          selected ? 'bg-[#b8892a] border-[#b8892a] text-[#fff]' : earned ? 'border-slate-300' : 'border-transparent'
        }`}
      >
        {selected ? <Check className="w-3 h-3" strokeWidth={3} /> : !earned ? <Lock className="w-3.5 h-3.5 text-slate-300" /> : null}
      </span>
    </button>
  );
};

/** Closed state: one line about the next title to earn. */
const NextUp: React.FC<{ award: Award; measure: ProgressMeasure }> = ({ award, measure }) => {
  const [done, needed] = award.progress(measure);
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-2.5">
      <Seal award={award} earned={false} size="sm" />
      <div className="min-w-0 flex-1">
        <div className="text-[12.5px] text-slate-600 truncate">
          <span className="text-slate-400">Next: </span>
          <span className="font-semibold text-slate-800">{award.title}</span> · {award.requirement}
        </div>
        <div className="mt-1">
          <ProgressLine done={done} needed={needed} />
        </div>
      </div>
    </div>
  );
};
