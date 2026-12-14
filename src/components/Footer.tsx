import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Check, Copy, GraduationCap, Sparkles } from 'lucide-react';
import { HSKLevel } from '../types';
import { playSound } from '../utils/audio';

interface FooterProps {
  currentLevel: HSKLevel;
  onSelectLevel: (level: HSKLevel) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLevel, onSelectLevel }) => {
  const [copied, setCopied] = useState(false);
  const wechatId = 'dylan2599';

  const handleCopyWechat = () => {
    playSound('click');
    if (navigator.clipboard) {
      navigator.clipboard.writeText(wechatId).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      }).catch(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      });
    } else {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleLevelChange = (level: HSKLevel) => {
    if (currentLevel !== level) {
      onSelectLevel(level);
      playSound('click');
    }
  };

  return (
    <footer 
      id="app-footer"
      className="relative mt-auto border-t border-slate-200/80 bg-white/80 backdrop-blur-xl py-3.5 sm:py-4 px-4 sm:px-8 mb-16 sm:mb-0 transition-all z-20 shadow-[0_-1px_3px_rgba(0,0,0,0.02)]"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3.5 sm:gap-4 text-xs">
        
        {/* Left: Brand Identity & Version Badge */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-slate-900 text-sm tracking-tight">
              HSK Pocket Master
            </span>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-900 text-white shadow-2xs" title="Word lists follow the HSK 3.0 syllabus (2025)">
              HSK 3.0
            </span>
          </div>
        </div>

        {/* Center: Million-Dollar SaaS Segmented Pill Toggle (HSK 1 / HSK 2) */}
        <div className="relative flex items-center p-1 bg-slate-100/90 backdrop-blur-md rounded-xl border border-slate-200/90 shadow-inner">
          {/* HSK 1 Button */}
          <button
            type="button"
            id="footer-toggle-hsk-1"
            onClick={() => handleLevelChange(1)}
            className={`relative z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none ${
              currentLevel === 1 ? 'text-indigo-950' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {currentLevel === 1 && (
              <motion.div
                layoutId="footerActiveLevelPill"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="absolute inset-0 bg-white rounded-lg shadow-xs border border-indigo-100"
              />
            )}
            <GraduationCap className={`w-3.5 h-3.5 relative z-10 transition-colors ${currentLevel === 1 ? 'text-indigo-600' : 'text-slate-400'}`} />
            <span className="relative z-10">HSK 1</span>
          </button>

          {/* HSK 2 Button */}
          <button
            type="button"
            id="footer-toggle-hsk-2"
            onClick={() => handleLevelChange(2)}
            className={`relative z-10 flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer select-none ${
              currentLevel === 2 ? 'text-emerald-950' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {currentLevel === 2 && (
              <motion.div
                layoutId="footerActiveLevelPill"
                transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                className="absolute inset-0 bg-white rounded-lg shadow-xs border border-emerald-100"
              />
            )}
            <GraduationCap className={`w-3.5 h-3.5 relative z-10 transition-colors ${currentLevel === 2 ? 'text-emerald-600' : 'text-slate-400'}`} />
            <span className="relative z-10">HSK 2</span>
          </button>
        </div>

        {/* Right: Animated "Sabir Khan" Credit & WeChat Badge */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-slate-600">
          
          {/* Animated "Sabir Khan" Name with Shimmer & Spring Micro-interactions */}
          <div className="flex items-center gap-1.5 text-xs font-medium">
            <span className="text-slate-500">Built by</span>
            
            <motion.div 
              className="relative inline-flex items-center gap-1 group cursor-default"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 400, damping: 14 }}
            >
              <span className="font-extrabold bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent animate-text-shimmer drop-shadow-2xs tracking-tight text-xs sm:text-[13px]">
                Sabir Khan
              </span>

              <motion.span
                animate={{ 
                  rotate: [0, 15, -10, 0],
                  scale: [1, 1.25, 1.1, 1]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 3, 
                  ease: 'easeInOut' 
                }}
                className="text-amber-500 text-xs inline-flex"
              >
                <Sparkles className="w-3 h-3 text-amber-500 fill-amber-400/30" />
              </motion.span>
            </motion.div>
          </div>

          <span className="text-slate-300 hidden sm:inline select-none">•</span>

          {/* SaaS-Style WeChat Direct Contact Button */}
          <motion.button
            id="btn-footer-wechat"
            onClick={handleCopyWechat}
            whileHover={{ scale: 1.03, y: -0.5 }}
            whileTap={{ scale: 0.97 }}
            title="Click to copy WeChat ID"
            className="group relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/90 hover:bg-slate-50 active:bg-slate-100 border border-slate-200/90 shadow-2xs hover:shadow-xs text-slate-800 transition-all cursor-pointer select-none"
          >
            <div className="w-4 h-4 rounded-md bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
              <MessageSquare className="w-2.5 h-2.5 fill-emerald-600" />
            </div>

            <span className="text-slate-500 text-[11px] font-medium">WeChat:</span>
            <span className="font-mono text-slate-900 font-bold text-[11px] tracking-tight">{wechatId}</span>

            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="inline-flex items-center gap-0.5 text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.2 rounded text-[10px] font-bold"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                  <span>Copied</span>
                </motion.span>
              ) : (
                <Copy className="w-3 h-3 text-slate-400 group-hover:text-slate-600 transition-colors ml-0.5" />
              )}
            </AnimatePresence>
          </motion.button>

        </div>

      </div>
    </footer>
  );
};
