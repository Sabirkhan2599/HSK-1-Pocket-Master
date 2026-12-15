import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { HSKWord, UserStats, WordProgress } from '../../types';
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
  onOpenProfile: () => void;
}> = ({ allWords, progressMap, stats, onUpdateStats, onOpenProfile }) => {
  const [shown, setShown] = useState<Award[]>([]);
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
    setShown(fresh);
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
    <AnimatePresence>
      {main && (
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
  );
};
