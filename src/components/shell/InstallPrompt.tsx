import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Share, SquarePlus, X } from 'lucide-react';
import { LogoMark } from './LogoMark';
import { localDateKey, daysBetweenKeys } from '../../utils/date';
import {
  dismissInstall,
  installPlatform,
  promptInstall,
  recordVisit,
  shouldOfferInstall,
  subscribeInstall
} from '../../utils/install';
import { playSound } from '../../utils/audio';

/**
 * A one-time card that suggests adding HSK Pocket to the home screen.
 * It appears a few seconds after the app loads (new learners see it in onboarding first),
 * and stays away for two weeks after "Not now".
 */
export const InstallPrompt: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [platform, setPlatform] = useState(installPlatform);

  useEffect(() => {
    const today = localDateKey();
    recordVisit(today);
    let timer = 0;
    const check = () => {
      setPlatform(installPlatform());
      window.clearTimeout(timer);
      if (shouldOfferInstall(today, daysBetweenKeys)) timer = window.setTimeout(() => setOpen(true), 4000);
    };
    check();
    const off = subscribeInstall(check);
    return () => {
      off();
      window.clearTimeout(timer);
    };
  }, []);

  const close = () => {
    dismissInstall(localDateKey());
    setOpen(false);
  };

  const install = async () => {
    const ok = await promptInstall();
    if (ok) playSound('win');
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && platform !== 'none' && (
        <motion.aside
          role="dialog"
          aria-label="Add HSK Pocket to your home screen"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
          className="fixed z-40 inset-x-3 bottom-[calc(76px+env(safe-area-inset-bottom))] lg:inset-x-auto lg:right-8 lg:bottom-8 lg:w-[380px] rounded-[26px] bg-white/95 dark:bg-white backdrop-blur-xl border border-[var(--card-border)] shadow-[0_24px_60px_-20px_rgba(40,20,10,0.45)] p-4 sm:p-5"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-3 right-3 w-8 h-8 rounded-full grid place-items-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="flex items-start gap-3.5 pr-8">
            <motion.div
              initial={{ rotate: -8, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.15 }}
              className="shrink-0 rounded-[18px] shadow-[0_10px_24px_-10px_rgba(168,69,44,0.6)]"
            >
              <LogoMark className="w-14 h-14" />
            </motion.div>
            <div className="min-w-0">
              <h2 className="text-[17px] font-bold text-slate-900 leading-tight">Keep HSK Pocket on your phone</h2>
              <p className="text-[13.5px] text-slate-500 leading-snug mt-1">
                Opens full screen like a normal app, works offline, and is one tap away for your daily cards.
              </p>
            </div>
          </div>

          {platform === 'ios' ? (
            <ol className="mt-4 rounded-2xl bg-slate-50 divide-y divide-[var(--card-border)] text-[14px] text-slate-700">
              <li className="flex items-center gap-3 px-4 py-2.5">
                <span className="w-6 h-6 rounded-full bg-white grid place-items-center text-[12px] font-bold text-slate-500 border border-[var(--card-border)]">1</span>
                <span className="inline-flex items-center gap-1.5 flex-wrap">
                  Tap <Share className="w-4 h-4 text-sky-600" aria-label="Share" /> at the bottom of Safari
                </span>
              </li>
              <li className="flex items-center gap-3 px-4 py-2.5">
                <span className="w-6 h-6 rounded-full bg-white grid place-items-center text-[12px] font-bold text-slate-500 border border-[var(--card-border)]">2</span>
                <span className="inline-flex items-center gap-1.5 flex-wrap">
                  Choose <SquarePlus className="w-4 h-4 text-slate-600" aria-hidden /> <b className="font-semibold">Add to Home Screen</b>
                </span>
              </li>
              <li className="px-4 py-2.5">
                <button type="button" onClick={close} className="w-full inline-flex items-center justify-center gap-1.5 h-9 rounded-xl font-semibold text-indigo-600 hover:bg-white transition-colors">
                  <Check className="w-4 h-4" /> Got it
                </button>
              </li>
            </ol>
          ) : (
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={close}
                className="flex-1 h-11 rounded-2xl font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Not now
              </button>
              <button
                type="button"
                onClick={install}
                className="flex-[1.4] h-11 rounded-2xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-[0_10px_22px_-12px_rgba(168,69,44,0.9)] active:scale-[0.98] transition-[transform,background-color]"
              >
                Add to Home Screen
              </button>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
