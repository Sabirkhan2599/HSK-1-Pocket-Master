import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Check, Copy, Sparkles, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const wechatId = 'dylan2599';

  const handleCopyWechat = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(wechatId).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      }).catch(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2400);
      });
    } else {
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <footer className="relative mt-auto border-t border-slate-200 bg-linear-to-b from-white via-slate-50 to-slate-100/90 py-6 px-4 sm:px-8 mb-16 sm:mb-0">
      {/* Subtle luxury ambient backlight */}
      <div className="absolute inset-0 pointer-events-none flex justify-center -z-10 overflow-hidden">
        <div className="w-[500px] h-24 bg-indigo-500/10 blur-3xl rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand & Animated Creator Credit */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-900 text-sm tracking-tight">
              HSK 1 Pocket Master
            </span>
            <span className="text-slate-300 hidden sm:inline">•</span>
          </div>

          {/* Animated "Created by Sabir Khan" */}
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="group relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-linear-to-r from-indigo-50 via-purple-50 to-indigo-50 border border-indigo-200/90 shadow-xs hover:shadow-md hover:border-indigo-300 transition-all duration-300"
          >
            {/* Animated sparkle icon */}
            <motion.div
              animate={{
                rotate: [0, 20, -20, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
            </motion.div>

            <span className="text-xs sm:text-sm text-slate-700 font-medium">
              Created by{' '}
              <motion.span
                className="font-extrabold bg-linear-to-r from-indigo-600 via-purple-600 to-indigo-800 bg-clip-text text-transparent tracking-wide inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                Sabir Khan
              </motion.span>
            </span>
          </motion.div>
        </div>

        {/* WeChat Contact & Suggestions Box */}
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3">
          <span className="text-xs font-semibold text-slate-600">
            Suggestions & Improvements:
          </span>

          <motion.button
            id="btn-footer-wechat"
            onClick={handleCopyWechat}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            title="Click to copy WeChat ID"
            className="group relative inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white hover:bg-emerald-50/50 active:bg-emerald-100/60 border-2 border-emerald-500/40 hover:border-emerald-500 shadow-xs hover:shadow-md text-slate-800 transition-all cursor-pointer touch-manipulation"
          >
            {/* WeChat Icon */}
            <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 transition-transform">
              <MessageSquare className="w-3.5 h-3.5 fill-white" />
            </div>

            <div className="flex items-center gap-1.5 text-xs sm:text-sm">
              <span className="text-slate-600 font-medium">WeChat:</span>
              <strong className="font-mono text-emerald-900 font-extrabold tracking-wider text-sm bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/80">
                {wechatId}
              </strong>
            </div>

            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="inline-flex items-center gap-1 text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-1 rounded-lg text-xs font-bold shadow-xs"
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>Copied!</span>
                </motion.span>
              ) : (
                <motion.div
                  key="copy-icon"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1 text-[11px] text-emerald-700 font-semibold pl-1"
                >
                  <Copy className="w-3.5 h-3.5 text-emerald-600 group-hover:scale-110 transition-transform" />
                  <span className="hidden xs:inline">Copy</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </footer>
  );
};
