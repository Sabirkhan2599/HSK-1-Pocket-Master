import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Flame, 
  Sparkles, 
  Award, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  RotateCw, 
  Download, 
  Upload, 
  Trash2, 
  Layers, 
  ChevronRight,
  ShieldCheck,
  Target,
  Zap,
  TrendingUp
} from 'lucide-react';
import { HSKWord, WordProgress, UserStats, AppSettings } from '../types';
import { playSound } from '../utils/audio';
import { isDue } from '../utils/srs';
import { createBackup, restoreBackup } from '../utils/storage';
import { localDateKey } from '../utils/date';

interface ProgressDashboardProps {
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onStartReview: () => void;
  onResetAllProgress: () => void;
  onDataRestored: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  words,
  progressMap,
  stats,
  settings,
  onUpdateSettings,
  onUpdateStats,
  onStartReview,
  onResetAllProgress,
  onDataRestored
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Count progress stats
  let masteredCount = 0;
  let learningCount = 0;
  let difficultCount = 0;
  let newCount = 0;
  let favoriteCount = 0;

  words.forEach((w) => {
    const prog = progressMap[w.id];
    const s = prog?.status || 'new';
    if (s === 'mastered') masteredCount++;
    else if (s === 'learning') learningCount++;
    else if (s === 'difficult') difficultCount++;
    else newCount++;

    if (prog?.isFavorite) favoriteCount++;
  });

  const now = new Date();
  const dueCount = words.filter((w) => isDue(progressMap[w.id], now)).length;

  const totalWords = words.length;
  const masteryPercentage = Math.round((masteredCount / totalWords) * 100);
  const currentLevel = settings.currentLevel || 1;

  // Dynamically extract categories present in current words
  const availableCategories = Array.from(new Set(words.map((w) => w.category).filter(Boolean)));

  // Category stats breakdown
  const categoryStats = availableCategories.map((cat) => {
    const catWords = words.filter((w) => w.category === cat);
    const catMastered = catWords.filter((w) => progressMap[w.id]?.status === 'mastered').length;
    const catLearning = catWords.filter((w) => progressMap[w.id]?.status === 'learning').length;
    return {
      name: cat,
      total: catWords.length,
      mastered: catMastered,
      learning: catLearning,
      pct: catWords.length > 0 ? Math.round((catMastered / catWords.length) * 100) : 0
    };
  });

  // Calculate user level
  const userLevel = Math.floor(stats.xp / 100) + 1;
  const levelTitle =
    userLevel >= 15
      ? `HSK ${currentLevel} Grandmaster`
      : userLevel >= 10
      ? 'Fluent Scholar'
      : userLevel >= 5
      ? 'Dedicated Explorer'
      : 'Novice Student';

  // Export a backup file with progress for every level
  const handleExportData = () => {
    const blob = new Blob([JSON.stringify(createBackup(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk-pocket-backup-${localDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    playSound('click');
  };

  // Restore a backup file (replaces the progress saved in this browser)
  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!window.confirm('Restoring this backup replaces the progress saved in this browser. Continue?')) return;
    try {
      restoreBackup(await file.text());
      onDataRestored();
      setImportMessage({ ok: true, text: 'Backup restored.' });
      playSound('correct');
    } catch (err) {
      setImportMessage({ ok: false, text: err instanceof Error ? err.message : 'Could not read this file.' });
      playSound('incorrect');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Banner Analytics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        
        {/* Total Mastery Ring Card */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center gap-4"
        >
          <div className="relative w-18 h-18 shrink-0 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3.5"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500 transition-all duration-500"
                strokeDasharray={`${masteryPercentage}, 100`}
                strokeWidth="3.5"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-lg font-bold font-mono text-slate-900 leading-none">{masteryPercentage}%</span>
              <span className="text-[8px] text-slate-400 font-bold uppercase mt-0.5">HSK {currentLevel}</span>
            </div>
          </div>

          <div className="min-w-0">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">HSK {currentLevel} Retention</div>
            <div className="text-base font-bold text-slate-900 mt-0.5">
              <span className="font-mono">{masteredCount}</span> <span className="text-xs text-slate-400 font-normal">/ {totalWords} words</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              {totalWords - masteredCount} words left to master
            </p>
          </div>
        </motion.div>

        {/* Daily Streak & XP Card */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex items-center justify-between"
        >
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Study Streak</div>
            <div className="text-2xl font-bold text-amber-600 flex items-center gap-1 font-mono">
              <Flame className="w-5 h-5 fill-amber-500 text-amber-500" />
              <span>{stats.streakDays}d</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Today: <strong className="text-slate-900 font-mono">{stats.todayReviewedCount}</strong> / {stats.dailyGoal} words
            </p>
          </div>

          <div className="text-right">
            <div className="text-[10px] font-bold text-indigo-600 uppercase">Tier {userLevel}</div>
            <div className="text-xs font-bold text-slate-900">{levelTitle}</div>
            <span className="inline-block mt-1 text-[11px] px-2 py-0.2 bg-slate-100 text-slate-700 rounded-md font-mono font-bold border border-slate-200">
              {stats.xp} XP
            </span>
          </div>
        </motion.div>

        {/* Quick Review SRS Trigger */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-slate-900 text-white rounded-2xl p-5 shadow-xs border border-slate-800 flex flex-col justify-between"
        >
          <div>
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Review Pipeline</div>
            <div className="text-base font-bold mt-1">
              <span className="font-mono text-indigo-400">{dueCount}</span> words due for review today
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStartReview}
            className="w-full mt-3 py-2 bg-white hover:bg-slate-100 text-slate-900 rounded-xl font-bold text-xs shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-indigo-600" />
            <span>Start today&apos;s review</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Breakdown by Status Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-2xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span>Mastered</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{masteredCount}</div>
          <span className="text-[10px] text-slate-400 font-medium">Automatic recall</span>
        </div>

        <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-2xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span>In Learning</span>
            <Clock className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{learningCount}</div>
          <span className="text-[10px] text-slate-400 font-medium">Active memory loop</span>
        </div>

        <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-2xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span>Difficult</span>
            <AlertCircle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{difficultCount}</div>
          <span className="text-[10px] text-slate-400 font-medium">Forgotten recently</span>
        </div>

        <div className="bg-white border border-slate-200/80 p-4 rounded-2xl shadow-2xs">
          <div className="flex items-center justify-between text-slate-600 text-xs font-semibold">
            <span>Unstudied</span>
            <Target className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold font-mono text-slate-900 mt-1">{newCount}</div>
          <span className="text-[10px] text-slate-400 font-medium">Ready in queue</span>
        </div>
      </div>

      {/* Category Breakdown Bars */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-slate-400" />
          <span>Category & Topic Mastery</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {categoryStats.map((c) => (
            <div key={c.name} className="p-3 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-800">{c.name}</span>
                <span className="text-slate-500 font-mono text-[11px]">{c.mastered}/{c.total} ({c.pct}%)</span>
              </div>
              <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${(c.mastered / c.total) * 100}%` }} />
                <div className="bg-indigo-400 h-full transition-all" style={{ width: `${(c.learning / c.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Goal Settings & Data Management */}
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/80 shadow-xs space-y-5">
        <h3 className="text-sm font-bold text-slate-900">Preferences & Data Synchronization</h3>

        {/* Daily Goal Selector */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            Daily review goal (flashcards)
          </label>
          <div className="flex flex-wrap gap-2">
            {[10, 20, 30, 50].map((goal) => (
              <button
                key={goal}
                onClick={() => {
                  onUpdateStats({ dailyGoal: goal });
                  onUpdateSettings({ dailyGoalWords: goal });
                  playSound('click');
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  stats.dailyGoal === goal
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {goal} Words / Day
              </button>
            ))}
          </div>
        </div>

        {/* New words per day */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
            New words added to today&apos;s review
          </label>
          <div className="flex flex-wrap gap-2">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => {
                  onUpdateSettings({ newWordsPerDay: n });
                  playSound('click');
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                  (settings.newWordsPerDay ?? 10) === n
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs font-bold'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {n} new / day
              </button>
            ))}
          </div>
        </div>

        {/* Backup / Reset Actions */}
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Your progress is saved only in this browser. Download a backup now and then, and restore it on a new
          phone or computer, or after clearing your browser.
        </p>
        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportData}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors border border-slate-200 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download backup</span>
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition-colors border border-slate-200 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Restore backup</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleImportFile}
            />
            {importMessage && (
              <span
                role="status"
                className={`text-xs font-semibold ${importMessage.ok ? 'text-emerald-700' : 'text-rose-700'}`}
              >
                {importMessage.text}
              </span>
            )}
          </div>

          <div>
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-rose-50 p-1.5 rounded-xl border border-rose-200">
                <span className="text-xs text-rose-800 font-bold">Confirm Reset?</span>
                <button
                  onClick={() => {
                    onResetAllProgress();
                    setShowResetConfirm(false);
                  }}
                  className="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                >
                  Yes, Reset
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-2.5 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
