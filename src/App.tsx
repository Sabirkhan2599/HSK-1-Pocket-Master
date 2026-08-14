import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ALL_HSK1_WORDS } from './data/hsk1Words';
import { HSKWord, WordProgress, LearningStatus, UserStats, AppSettings } from './types';
import { 
  loadWordProgressMap, 
  saveWordProgressMap, 
  loadUserStats, 
  saveUserStats, 
  loadSettings, 
  saveSettings, 
  updateWordStatus, 
  toggleWordFavorite,
  DEFAULT_STATS,
  DEFAULT_SETTINGS
} from './utils/storage';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { WordList } from './components/WordList';
import { WordModal } from './components/WordModal';
import { Flashcards } from './components/Flashcards';
import { ListeningPractice } from './components/ListeningPractice';
import { ReadingPractice } from './components/ReadingPractice';
import { WritingPractice } from './components/WritingPractice';
import { SpeakingPractice } from './components/SpeakingPractice';
import { SituationalPack } from './components/SituationalPack';
import { GamesHub } from './components/GamesHub';
import { ProgressDashboard } from './components/ProgressDashboard';
import { Footer } from './components/Footer';
import { playSound } from './utils/audio';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('words');
  const [words] = useState<HSKWord[]>(ALL_HSK1_WORDS);
  const [progressMap, setProgressMap] = useState<Record<number, WordProgress>>({});
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [selectedWord, setSelectedWord] = useState<HSKWord | null>(null);

  // Initialize data on mount
  useEffect(() => {
    setProgressMap(loadWordProgressMap());
    setStats(loadUserStats());
    setSettings(loadSettings());
  }, []);

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      saveSettings(updated);
      return updated;
    });
  };

  const handleUpdateStats = (newStats: Partial<UserStats>) => {
    setStats((prev) => {
      const updated = { ...prev, ...newStats };
      saveUserStats(updated);
      return updated;
    });
  };

  const handleUpdateStatus = (wordId: number, status: LearningStatus, isCorrect?: boolean) => {
    const updatedMap = updateWordStatus(wordId, status, isCorrect);
    setProgressMap({ ...updatedMap });
    setStats(loadUserStats());
  };

  const handleToggleFavorite = (wordId: number) => {
    toggleWordFavorite(wordId);
    setProgressMap(loadWordProgressMap());
  };

  const handleRewardXP = (amount: number) => {
    setStats((prev) => {
      const updated = { ...prev, xp: prev.xp + amount, todayReviewedCount: prev.todayReviewedCount + 1 };
      saveUserStats(updated);
      return updated;
    });
  };

  const handleResetAllProgress = () => {
    localStorage.clear();
    const initialMap = loadWordProgressMap();
    setProgressMap(initialMap);
    setStats(DEFAULT_STATS);
    setSettings(DEFAULT_SETTINGS);
    playSound('click');
  };

  // Count due for review
  const reviewDueCount = useMemo(() => {
    return (Object.values(progressMap) as WordProgress[]).filter(
      (p) => p && (p.status === 'learning' || p.status === 'difficult')
    ).length;
  }, [progressMap]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      {/* Top Fixed Header */}
      <Header
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        stats={stats}
        onOpenStats={() => setActiveTab('progress')}
      />

      {/* Main Tab Navigation */}
      <Navigation
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        reviewDueCount={reviewDueCount}
      />

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 pb-24 sm:pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full"
          >
            {activeTab === 'words' && (
              <WordList
                words={words}
                progressMap={progressMap}
                settings={settings}
                onSelectWord={(w) => setSelectedWord(w)}
                onToggleFavorite={handleToggleFavorite}
                onUpdateStatus={handleUpdateStatus}
              />
            )}

            {activeTab === 'flashcards' && (
              <Flashcards
                words={words}
                progressMap={progressMap}
                settings={settings}
                onUpdateStatus={handleUpdateStatus}
                onToggleFavorite={handleToggleFavorite}
              />
            )}

            {activeTab === 'listening' && (
              <ListeningPractice
                words={words}
                settings={settings}
                onRewardXP={handleRewardXP}
              />
            )}

            {activeTab === 'reading' && (
              <ReadingPractice
                words={words}
                settings={settings}
                onRewardXP={handleRewardXP}
              />
            )}

            {activeTab === 'writing' && (
              <WritingPractice
                words={words}
                settings={settings}
                onRewardXP={handleRewardXP}
              />
            )}

            {activeTab === 'speaking' && (
              <SpeakingPractice
                words={words}
                settings={settings}
                onRewardXP={handleRewardXP}
              />
            )}

            {activeTab === 'situations' && (
              <SituationalPack
                words={words}
                settings={settings}
                onSelectWord={(w) => setSelectedWord(w)}
                onRewardXP={handleRewardXP}
              />
            )}

            {activeTab === 'games' && (
              <GamesHub
                words={words}
                settings={settings}
                stats={stats}
                onUpdateStats={handleUpdateStats}
                onRewardXP={handleRewardXP}
              />
            )}

            {activeTab === 'progress' && (
              <ProgressDashboard
                words={words}
                progressMap={progressMap}
                stats={stats}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
                onUpdateStats={handleUpdateStats}
                onStartReview={() => setActiveTab('flashcards')}
                onResetAllProgress={handleResetAllProgress}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Word Details Modal with Tracing Canvas */}
      {selectedWord && (
        <WordModal
          word={selectedWord}
          progress={progressMap[selectedWord.id]}
          settings={settings}
          onClose={() => setSelectedWord(null)}
          onUpdateStatus={handleUpdateStatus}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
