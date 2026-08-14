import React from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  Eye, 
  EyeOff, 
  Languages, 
  Gauge,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { AppSettings, UserStats } from '../types';

interface HeaderProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  stats: UserStats;
  onOpenStats: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onUpdateSettings,
  stats,
  onOpenStats
}) => {
  const goalProgress = Math.min(100, Math.round((stats.todayReviewedCount / stats.dailyGoal) * 100));

  const cycleAudioSpeed = () => {
    const speeds = [0.75, 1.0, 1.25];
    const nextIdx = (speeds.indexOf(settings.audioSpeed) + 1) % speeds.length;
    onUpdateSettings({ audioSpeed: speeds[nextIdx] });
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs px-2.5 sm:px-6 py-2 sm:py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Brand & Animated Title (Compact logo perfectly fitted for mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0">
          <motion.div 
            whileHover={{ scale: 1.08, rotate: [0, -6, 6, 0] }}
            whileTap={{ scale: 0.94 }}
            className="relative w-6.5 h-6.5 sm:w-8 sm:h-8 bg-linear-to-br from-indigo-600 via-indigo-700 to-purple-700 rounded-lg sm:rounded-xl flex items-center justify-center shadow-xs shadow-indigo-500/20 shrink-0 select-none cursor-pointer border border-indigo-500/30"
          >
            <span className="text-white font-extrabold text-xs sm:text-sm leading-none font-serif">
              汉
            </span>
            {/* Pulsing micro corner accent */}
            <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-emerald-400 border border-white ring-1 ring-emerald-500/40 animate-pulse" />
          </motion.div>

          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <h1 className="text-xs sm:text-sm md:text-base font-extrabold tracking-tight text-slate-900 leading-tight whitespace-nowrap">
                <span className="bg-linear-to-r from-slate-900 via-indigo-950 to-slate-800 bg-clip-text text-transparent">
                  HSK 1 Pocket Master
                </span>
              </h1>
            </div>
            <p className="text-[11px] text-slate-500 hidden md:block mt-0.5 font-medium">
              Complete Chinese Standard Vocabulary & Mastery
            </p>
          </div>
        </div>

        {/* Global Controls & Stats with Even Spacing */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          {/* Audio Speed Selector */}
          <motion.button
            id="btn-audio-speed"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={cycleAudioSpeed}
            title={`Audio Speed: ${settings.audioSpeed}x (Click to cycle)`}
            className="flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold bg-slate-50 hover:bg-indigo-50/80 hover:text-indigo-700 text-slate-700 border border-slate-200/90 shadow-2xs transition touch-manipulation min-h-[30px] sm:min-h-[36px]"
          >
            <Gauge className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-500" />
            <span className="font-mono">{settings.audioSpeed}x</span>
          </motion.button>

          {/* Pinyin Visibility Toggle */}
          <motion.button
            id="btn-toggle-pinyin"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onUpdateSettings({ showPinyin: !settings.showPinyin })}
            title={settings.showPinyin ? 'Hide Pinyin (Test reading)' : 'Show Pinyin'}
            className={`flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold border transition touch-manipulation min-h-[30px] sm:min-h-[36px] ${
              settings.showPinyin
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-2xs font-bold'
                : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {settings.showPinyin ? <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <EyeOff className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
            <span className="hidden md:inline">Pinyin</span>
          </motion.button>

          {/* English Meaning Toggle */}
          <motion.button
            id="btn-toggle-english"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onUpdateSettings({ showEnglish: !settings.showEnglish })}
            title={settings.showEnglish ? 'Hide English Translation' : 'Show English Translation'}
            className={`flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-semibold border transition touch-manipulation min-h-[30px] sm:min-h-[36px] ${
              settings.showEnglish
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 shadow-2xs font-bold'
                : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Languages className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
            <span className="hidden md:inline">Meaning</span>
          </motion.button>

          <div className="h-3.5 w-px bg-slate-200 hidden sm:block mx-0.5" />

          {/* Animated Streak Flame */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            title={`${stats.streakDays} Day Study Streak`}
            className="flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-linear-to-r from-amber-50 to-orange-50 text-amber-900 border border-amber-200 text-[11px] sm:text-xs font-bold shadow-2xs min-h-[30px] sm:min-h-[36px]"
          >
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, -8, 8, 0]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            >
              <Flame className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-500 fill-amber-500 shrink-0" />
            </motion.div>
            <span>{stats.streakDays}d</span>
          </motion.div>

          {/* XP & Daily Goal Button with Animated Progress */}
          <motion.button
            id="btn-open-progress-header"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpenStats}
            title="View Learning Progress & Goals"
            className="flex items-center gap-1 sm:gap-1.5 bg-linear-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl border border-indigo-200/90 transition shadow-2xs group touch-manipulation min-h-[30px] sm:min-h-[36px]"
          >
            <span className="text-indigo-700 text-[11px] sm:text-xs font-extrabold">{stats.xp} XP</span>
            <div className="w-10 sm:w-18 h-1.5 sm:h-2 bg-indigo-200/80 rounded-full overflow-hidden hidden sm:block">
              <motion.div 
                className="h-full bg-linear-to-r from-indigo-600 to-purple-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, goalProgress)}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </div>
            <span className="text-indigo-600 text-[10px] sm:text-xs font-bold hidden xs:inline">
              {stats.todayReviewedCount}/{stats.dailyGoal}
            </span>
          </motion.button>
        </div>
      </div>
    </header>
  );
};
