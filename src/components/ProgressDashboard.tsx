import React, { useState } from 'react';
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
  Target
} from 'lucide-react';
import { HSKWord, WordProgress, UserStats, AppSettings } from '../types';
import { CATEGORIES } from '../data/hsk1Words';
import { playSound } from '../utils/audio';

interface ProgressDashboardProps {
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onStartReview: () => void;
  onResetAllProgress: () => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  words,
  progressMap,
  stats,
  settings,
  onUpdateSettings,
  onUpdateStats,
  onStartReview,
  onResetAllProgress
}) => {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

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

  const totalWords = words.length;
  const masteryPercentage = Math.round((masteredCount / totalWords) * 100);

  // Category stats breakdown
  const categoryStats = CATEGORIES.map((cat) => {
    const catWords = words.filter((w) => w.category === cat);
    const catMastered = catWords.filter((w) => progressMap[w.id]?.status === 'mastered').length;
    const catLearning = catWords.filter((w) => progressMap[w.id]?.status === 'learning').length;
    return {
      name: cat,
      total: catWords.length,
      mastered: catMastered,
      learning: catLearning,
      pct: Math.round((catMastered / catWords.length) * 100)
    };
  });

  // Calculate user level
  const userLevel = Math.floor(stats.xp / 100) + 1;
  const levelTitle =
    userLevel >= 15
      ? 'HSK 1 Grandmaster'
      : userLevel >= 10
      ? 'Fluent Scholar'
      : userLevel >= 5
      ? 'Dedicated Explorer'
      : 'Novice Student';

  // Export JSON backup
  const handleExportData = () => {
    const backupData = {
      progressMap,
      stats,
      settings,
      exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk1_pocket_master_progress_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    playSound('click');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Total Mastery Ring Card */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200 transition flex items-center gap-5"
        >
          <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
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
              <span className="text-xl font-bold text-slate-900 leading-none">{masteryPercentage}%</span>
              <span className="text-[9px] text-slate-400 font-semibold uppercase">HSK 1</span>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">HSK 1 Mastery</div>
            <div className="text-lg font-bold text-slate-900">
              {masteredCount} <span className="text-xs text-slate-400 font-normal">/ {totalWords} words</span>
            </div>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {totalWords - masteredCount} words left to master
            </p>
          </div>
        </motion.div>

        {/* Daily Streak & XP */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-200 transition flex items-center justify-between"
        >
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Study Streak</div>
            <div className="text-2xl font-bold text-amber-600 flex items-center gap-1.5">
              <Flame className="w-6 h-6 fill-amber-500 text-amber-500" />
              <span>{stats.streakDays} Days</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Today: <strong className="text-slate-800">{stats.todayReviewedCount}</strong> / {stats.dailyGoal} words
            </p>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold text-indigo-600">Level {userLevel}</div>
            <div className="text-sm font-bold text-slate-900">{levelTitle}</div>
            <span className="inline-block mt-1 text-[11px] px-2.5 py-0.5 bg-indigo-50 text-indigo-700 rounded-full font-bold border border-indigo-100">
              {stats.xp} Total XP
            </span>
          </div>
        </motion.div>

        {/* Quick Review SRS Trigger */}
        <motion.div 
          whileHover={{ y: -2 }}
          className="bg-indigo-600 text-white rounded-3xl p-6 shadow-sm hover:shadow-md border border-indigo-700 flex flex-col justify-between"
        >
          <div>
            <div className="text-xs font-semibold text-indigo-200 uppercase tracking-wider">Review Queue</div>
            <div className="text-xl font-bold mt-1">
              {learningCount + difficultCount} Words Need Practice
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onStartReview}
            className="w-full mt-3 py-2.5 bg-white hover:bg-slate-50 text-indigo-700 rounded-xl font-bold text-xs shadow-xs transition flex items-center justify-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Launch Smart Flashcards</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Breakdown by Status Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-emerald-50/70 border border-emerald-200 p-4 rounded-2xl">
          <div className="flex items-center justify-between text-emerald-800 text-xs font-bold">
            <span>Mastered</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-900 mt-1">{masteredCount}</div>
          <span className="text-[10px] text-emerald-700">Solid recall</span>
        </div>

        <div className="bg-indigo-50/70 border border-indigo-200 p-4 rounded-2xl">
          <div className="flex items-center justify-between text-indigo-800 text-xs font-bold">
            <span>Learning</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-bold text-indigo-900 mt-1">{learningCount}</div>
          <span className="text-[10px] text-indigo-700">In progress</span>
        </div>

        <div className="bg-rose-50/70 border border-rose-200 p-4 rounded-2xl">
          <div className="flex items-center justify-between text-rose-800 text-xs font-bold">
            <span>Difficult</span>
            <AlertCircle className="w-4 h-4 text-rose-600" />
          </div>
          <div className="text-2xl font-bold text-rose-900 mt-1">{difficultCount}</div>
          <span className="text-[10px] text-rose-700">Need attention</span>
        </div>

        <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl">
          <div className="flex items-center justify-between text-slate-600 text-xs font-bold">
            <span>Unstudied</span>
            <Target className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-900 mt-1">{newCount}</div>
          <span className="text-[10px] text-slate-500">Ready to learn</span>
        </div>
      </div>

      {/* Category Breakdown Bars */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-900">Topic & Category Mastery</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categoryStats.map((c) => (
            <div key={c.name} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-800">{c.name}</span>
                <span className="text-emerald-700">{c.mastered} / {c.total} ({c.pct}%)</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 h-full" style={{ width: `${(c.mastered / c.total) * 100}%` }} />
                <div className="bg-indigo-400 h-full" style={{ width: `${(c.learning / c.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Daily Goal Settings & Data Management */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <h3 className="text-lg font-bold text-slate-900">Study Preferences & Data Management</h3>

        {/* Daily Goal Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Target Daily Words Goal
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
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition ${
                  stats.dailyGoal === goal
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {goal} Words / Day
              </button>
            ))}
          </div>
        </div>

        {/* Export / Reset Actions */}
        <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handleExportData}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition border border-slate-200"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Progress (JSON)</span>
            </button>
          </div>

          <div>
            {!showResetConfirm ? (
              <button
                onClick={() => setShowResetConfirm(true)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset All Progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 bg-rose-50 p-2 rounded-xl border border-rose-200">
                <span className="text-xs text-rose-800 font-bold">Are you sure?</span>
                <button
                  onClick={() => {
                    onResetAllProgress();
                    setShowResetConfirm(false);
                  }}
                  className="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-xs font-bold"
                >
                  Yes, Reset
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-2.5 py-1 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold"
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
