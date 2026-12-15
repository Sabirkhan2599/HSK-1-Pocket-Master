import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { X } from 'lucide-react';
import { AppSettings, HSKWord, UserStats, WordProgress } from '../../types';
import { TitlePlaque } from './TitlePlaque';
import { ProfileAvatar } from './ProfileAvatar';
import { getWordLevel } from '../../data/hskRegistry';
import { Award, FRAMES, measureProgress, newlyEarned } from '../../utils/awards';
import { localDateKey } from '../../utils/date';
import { playSound } from '../../utils/audio';

/**
 * Watches the learner's progress and records titles and frames as soon as they are earned,
 * with a quiet, elegant notice. Renders nothing most of the time.
 */
export const AwardWatcher: React.FC<{
  allWords: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  onUpdateStats: (s: Partial<UserStats>) => void;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
  settings: AppSettings;
  onOpenProfile: () => void;
}> = ({ allWords, progressMap, stats, onUpdateStats, onUpdateSettings, settings, onOpenProfile }) => {
  const [shown, setShown] = useState<Award[]>([]);
  const [levelDone, setLevelDone] = useState<{ award: Award; level: number } | null>(null);
  const measure = useMemo(
    () => measureProgress(allWords, progressMap, stats, getWordLevel),
    [allWords, progressMap, stats.streakDays, stats.bestStreak] // eslint-disable-line react-hooks/exhaustive-deps
  );

  useEffect(() => {
    const fresh = newlyEarned(measure, stats.awards);
    if (fresh.length === 0) return;
    const today = localDateKey();
    const awards = { ...(stats.awards || {}) };
    fresh.forEach((a) => (awards[a.id] = today));
    onUpdateStats({ awards, bestStreak: measure.bestStreak });

    // A new rank on the scholar's path is worn straight away, with its frame.
    const rank = [...fresh].reverse().find((a) => a.group === 'path');
    if (rank) onUpdateSettings({ profileTitle: rank.id, ...(rank.frame ? { profileFrame: rank.frame } : {}) });

    // Finishing a level gets a full celebration; anything else a quiet notice.
    const level = rank ? LEVEL_OF_RANK[rank.id] : undefined;
    if (rank && level) {
      setLevelDone({ award: rank, level });
      const rest = fresh.filter((a) => a !== rank);
      if (rest.length) setTimeout(() => setShown(rest), 400);
    } else {
      setShown(fresh);
    }
    playSound('win');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, stats.awards]);

  useEffect(() => {
    if (shown.length === 0) return;
    const t = setTimeout(() => setShown([]), 9000);
    return () => clearTimeout(t);
  }, [shown]);

  // Lead with the highest rank on the scholar's path, if one was earned; mention the others.
  const main = [...shown].reverse().find((a) => a.group === 'path') ?? shown[shown.length - 1];
  const frame = main?.frame ? FRAMES.find((f) => f.id === main.frame) : undefined;

  return (
    <>
    {levelDone && createPortal(
      <LevelComplete
        award={levelDone.award}
        level={levelDone.level}
        name={settings.userName}
        onClose={() => setLevelDone(null)}
        onView={() => {
          setLevelDone(null);
          onOpenProfile();
        }}
      />,
      document.body
    )}
    <AnimatePresence>
      {main && !levelDone && (
        <motion.div
          key={main.id}
          role="status"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed z-[70] inset-x-4 mx-auto bottom-[calc(84px+env(safe-area-inset-bottom))] lg:bottom-8 max-w-[400px]"
        >
          <div className="relative overflow-hidden rounded-[22px] p-4 pr-11 text-[#fff] bg-[linear-gradient(135deg,#2a1d14,#4a3218)] shadow-[0_18px_40px_-14px_rgb(60_35_10/0.7)] ring-1 ring-[#e5c260]/40">
            <span aria-hidden="true" className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-[#e5c260]/10" />
            <div className="flex items-center gap-3.5">
              <span
                lang="zh-CN"
                className="shrink-0 min-w-12 h-12 px-2 rounded-xl flex items-center justify-center text-[17px] font-bold text-[#5a3608] bg-[linear-gradient(135deg,#fff1c4,#e2bd5e)]"
              >
                {main.hanzi.slice(0, 2)}
              </span>
              <button type="button" onClick={() => { setShown([]); onOpenProfile(); }} className="text-left min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#e9cf86]">New title earned</div>
                <div className="text-[15.5px] font-bold leading-snug">
                  <span lang="zh-CN">{main.hanzi}</span> · {main.title}
                </div>
                <div className="text-[12.5px] text-[#fff]/70 leading-snug">
                  {frame ? `${frame.name} frame unlocked. ` : ''}
                  {shown.length > 1 ? `+${shown.length - 1} more. ` : ''}
                  Tap to wear it.
                </div>
              </button>
            </div>
            <button
              type="button"
              aria-label="Dismiss"
              onClick={() => setShown([])}
              className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center text-[#fff]/60 hover:text-[#fff] hover:bg-[#fff]/10"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};

/** Ranks on the scholar's path that mean a whole HSK level is finished. */
const LEVEL_OF_RANK: Record<string, number> = { xiucai: 1, juren: 2, jinshi: 3, zhuangyuan: 4 };

/** Full-screen congratulations when a level is finished. */
const LevelComplete: React.FC<{ award: Award; level: number; name?: string; onClose: () => void; onView: () => void }> = ({
  award,
  level,
  name,
  onClose,
  onView
}) => {
  const frame = award.frame ? FRAMES.find((f) => f.id === award.frame) : undefined;

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const colors = ['#e5c260', '#fff1c4', '#d4613f', '#b8892a'];
    const burst = (x: number) => confetti({ particleCount: 70, spread: 70, startVelocity: 45, origin: { x, y: 0.65 }, colors, zIndex: 200 });
    burst(0.25);
    const t1 = setTimeout(() => burst(0.75), 250);
    const t2 = setTimeout(() => confetti({ particleCount: 120, spread: 120, origin: { y: 0.4 }, colors, zIndex: 200 }), 650);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('keydown', esc);
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-done-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[150] flex items-center justify-center p-5 bg-[#120906]/70 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[420px] overflow-hidden rounded-[28px] text-center text-[#fff] p-7 pt-9 bg-[radial-gradient(120%_90%_at_50%_0%,#5a2a16_0%,#2a130c_55%,#170a07_100%)] ring-1 ring-[#e5c260]/40 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)]"
      >
        <span aria-hidden className="absolute left-1/2 -translate-x-1/2 -top-24 w-80 h-80 rounded-full bg-[#e5c260]/15 blur-3xl" />
        <div className="relative">
          <div className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#e9cf86]">HSK {level} complete</div>
          <motion.div
            initial={{ scale: 0.6, rotate: -8, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.25 }}
            className="mt-6 flex justify-center"
          >
            <ProfileAvatar size={104} frame={award.frame ?? 'none'} name={name} />
          </motion.div>
          <h2 id="level-done-title" className="mt-5 text-[26px] font-extrabold tracking-tight leading-tight">
            Congratulations{name ? `, ${name}` : ''}!
          </h2>
          <p className="mt-2 text-[14.5px] text-[#fff]/75 leading-relaxed">
            You know 90% of the HSK {level} words well. Your new title is now on your profile
            {frame ? `, with the ${frame.name} frame` : ''}.
          </p>
          <div className="mt-5 flex justify-center">
            <TitlePlaque award={award} size="lg" />
          </div>
          <p className="mt-3 text-[12.5px] text-[#fff]/60 leading-snug">{award.meaning}</p>
          <div className="mt-7 grid gap-2">
            <button
              type="button"
              onClick={onView}
              className="h-12 rounded-2xl bg-[linear-gradient(180deg,#f3d98a,#c9a13b)] text-[#3a2208] text-[15px] font-bold active:scale-[0.98] transition-transform"
            >
              See my profile
            </button>
            <button type="button" onClick={onClose} className="h-11 rounded-2xl text-[14px] font-semibold text-[#fff]/75 hover:text-[#fff]">
              Keep learning
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
