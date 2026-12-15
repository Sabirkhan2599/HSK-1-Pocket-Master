import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Compass, EllipsisVertical, MoreHorizontal, Monitor, Share, SquarePlus } from 'lucide-react';
import { LogoMark } from './LogoMark';
import {
  installGuide,
  InstallGuide,
  markAdded,
  promptInstall,
  remindLater,
  shouldOfferInstall,
  subscribeInstall
} from '../../utils/install';
import { playSound } from '../../utils/audio';

/** Keep the install guide in step with the browser (the install offer can arrive late). */
export function useInstallGuide(): InstallGuide {
  const [guide, setGuide] = useState(installGuide);
  useEffect(() => subscribeInstall(() => setGuide(installGuide())), []);
  return guide;
}

const Step: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <li className="flex items-center gap-3 px-4 py-3">
    <span className="w-7 h-7 shrink-0 rounded-full bg-[var(--soft-red)] text-indigo-700 grid place-items-center text-[13px] font-bold">{n}</span>
    <span className="inline-flex items-center gap-1.5 flex-wrap text-[14.5px] text-slate-700 leading-snug">{children}</span>
  </li>
);
const B: React.FC<{ children: React.ReactNode }> = ({ children }) => <b className="font-semibold text-slate-900">{children}</b>;
const Ico: React.FC<{ icon: typeof Share }> = ({ icon: I }) => <I className="w-[18px] h-[18px] text-indigo-600" aria-hidden />;

/** The taps for this browser. Nothing for 'native', where our button does it. */
export const InstallSteps: React.FC<{ guide: InstallGuide }> = ({ guide }) => {
  let steps: React.ReactNode[] = [];
  switch (guide) {
    case 'ios-safari':
      steps = [
        <>Tap <Ico icon={Share} /> <B>Share</B> at the bottom of Safari</>,
        <>Scroll down and tap <Ico icon={SquarePlus} /> <B>Add to Home Screen</B></>,
        <>Tap <B>Add</B> in the top corner</>
      ];
      break;
    case 'ios-other':
      steps = [
        <>Tap <Ico icon={Share} /> <B>Share</B> next to the address bar</>,
        <>Tap <Ico icon={SquarePlus} /> <B>Add to Home Screen</B>, then <B>Add</B></>,
        <>Don't see it? Open this page in <Ico icon={Compass} /> <B>Safari</B> and do the same</>
      ];
      break;
    case 'wechat':
      steps = [
        <>Tap <Ico icon={MoreHorizontal} /> in the top right corner</>,
        <>Choose <B>Open in Browser</B> (在浏览器打开)</>,
        <>In the browser, choose <B>Add to Home Screen</B> (添加到主屏幕)</>
      ];
      break;
    case 'android':
      steps = [
        <>Open the browser menu <Ico icon={EllipsisVertical} /> (top or bottom corner)</>,
        <>Tap <B>Add to Home screen</B> or <B>Install app</B> (添加到主屏幕)</>,
        <>Tap <B>Add</B> to confirm</>
      ];
      break;
    case 'mac-safari':
      steps = [
        <>In the menu bar, open <B>File</B></>,
        <>Choose <B>Add to Dock</B>, then <B>Add</B></>
      ];
      break;
    case 'desktop':
      steps = [
        <>Click the install icon <Ico icon={Monitor} /> at the right of the address bar</>,
        <>Or open the browser menu and choose <B>Install HSK Pocket</B></>
      ];
      break;
    default:
      return null;
  }
  return (
    <ol className="surface !rounded-2xl divide-y divide-[var(--card-border)] overflow-hidden text-left">
      {steps.map((s, i) => (
        <Step key={i} n={i + 1}>
          {s}
        </Step>
      ))}
    </ol>
  );
};

/** Title and pitch shared by the welcome step and the reminder. */
export const InstallHeader: React.FC<{ done?: boolean }> = ({ done }) => (
  <div className="text-center">
    <div className="flex justify-center mb-5">
      <div className="relative">
        <LogoMark className="w-20 h-20 drop-shadow-[0_14px_28px_rgba(168,69,44,0.45)] floaty" />
        {done && (
          <span className="absolute -right-2 -bottom-2 w-8 h-8 rounded-full bg-emerald-500 text-white grid place-items-center ring-4 ring-white">
            <Check className="w-4 h-4" strokeWidth={3} />
          </span>
        )}
      </div>
    </div>
    <h2 className="text-[24px] font-bold tracking-tight text-slate-900 text-balance">Add HSK Pocket to your home screen</h2>
    <p className="text-[14.5px] text-slate-500 mt-2 text-balance">
      It opens full screen like a real app, works offline, and your daily cards are one tap away.
    </p>
  </div>
);

/**
 * The install screen for people who already use the app. It opens a moment
 * after the app starts, until they install it or say it's already added.
 */
export const InstallPrompt: React.FC = () => {
  const [open, setOpen] = useState(false);
  const guide = useInstallGuide();

  useEffect(() => {
    let timer = 0;
    let first = true;
    const check = () => {
      window.clearTimeout(timer);
      // A moment after the app opens; at once when asked again (e.g. from Settings or after signing in).
      if (shouldOfferInstall()) timer = window.setTimeout(() => setOpen(shouldOfferInstall()), first ? 1500 : 300);
      else setOpen(false);
      first = false;
    };
    check();
    const off = subscribeInstall(check);
    // Coming back to the app (from another app or tab) is when "Remind me later" asks again.
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        first = true;
        check();
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      off();
      document.removeEventListener('visibilitychange', onVisible);
      window.clearTimeout(timer);
    };
  }, []);

  const install = async () => {
    if (await promptInstall()) playSound('win');
  };

  if (typeof document === 'undefined') return null;
  return createPortal(
    <AnimatePresence>
      {open && guide !== 'none' && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Add HSK Pocket to your home screen"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className="w-full sm:max-w-[420px] max-h-[92dvh] overflow-y-auto rounded-t-[28px] sm:rounded-[28px] bg-[var(--surface-solid)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] px-5 pt-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7"
          >
            <InstallHeader />
            <div className="mt-5">
              <InstallSteps guide={guide} />
            </div>
            <div className="mt-5 space-y-2">
              {guide === 'native' && (
                <button
                  type="button"
                  onClick={install}
                  className="w-full h-12 rounded-2xl font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-[0_10px_22px_-12px_rgba(168,69,44,0.9)] active:scale-[0.98] transition inline-flex items-center justify-center gap-2"
                >
                  <SquarePlus className="w-5 h-5" /> Install the app
                </button>
              )}
              <button
                type="button"
                onClick={markAdded}
                className={`w-full h-12 rounded-2xl font-semibold active:scale-[0.98] transition inline-flex items-center justify-center gap-2 ${
                  guide === 'native'
                    ? 'text-slate-700 bg-slate-100 hover:bg-slate-200'
                    : 'text-white bg-indigo-600 hover:bg-indigo-700 shadow-[0_10px_22px_-12px_rgba(168,69,44,0.9)]'
                }`}
              >
                <Check className="w-5 h-5" /> I've already added it
              </button>
              <button
                type="button"
                onClick={remindLater}
                className="w-full h-11 rounded-2xl text-[14px] font-semibold text-slate-500 hover:text-slate-800 transition-colors"
              >
                Remind me later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};
