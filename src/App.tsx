import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getWordsByLevel, getAllWords } from './data/hskRegistry';
import { HSKWord, WordProgress, LearningStatus, UserStats, AppSettings } from './types';
import {
  loadWordProgressMap,
  loadUserStats,
  saveUserStats,
  loadSettings,
  saveSettings,
  reviewWord,
  setWordStatus,
  toggleWordFavorite,
  markActiveToday,
  clearAllProgress,
  createDefaultStats,
  DEFAULT_SETTINGS
} from './utils/storage';
import { isDue, ReviewRating } from './utils/srs';
import { Header } from './components/Header';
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
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { playSound } from './utils/audio';
import { TabType } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('words');
  const [progressMap, setProgressMap] = useState<Record<number, WordProgress>>({});
  const [stats, setStats] = useState<UserStats>(() => createDefaultStats());
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [selectedWord, setSelectedWord] = useState<HSKWord | null>(null);

  // Words for the selected HSK 3.0 level (300 / 200 / 500 / 1,000 new words for levels 1-4)
  const words = useMemo(() => {
    return getWordsByLevel(settings.currentLevel || 1);
  }, [settings.currentLevel]);

  // Combined word lookup to find any word by ID regardless of level (e.g. For dialogues or cross-level links)
  const allWords = useMemo(() => {
    return getAllWords();
  }, []);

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

  // Manual label change from the word details window or word list
  const handleUpdateStatus = (wordId: number, status: LearningStatus) => {
    setProgressMap({ ...setWordStatus(wordId, status) });
  };

  // Flashcard rating: updates the spaced-repetition schedule
  const handleReview = (wordId: number, rating: ReviewRating) => {
    const result = reviewWord(wordId, rating);
    setProgressMap({ ...result.progressMap });
    setStats(result.stats);
  };

  const reloadAllData = () => {
    setProgressMap(loadWordProgressMap());
    setStats(loadUserStats());
    setSettings(loadSettings());
  };

  const handleToggleFavorite = (wordId: number) => {
    toggleWordFavorite(wordId);
    setProgressMap(loadWordProgressMap());
  };

  // Practice and games give XP and keep the streak alive, but do not count
  // as flashcard reviews toward the daily goal.
  const handleRewardXP = (amount: number) => {
    setStats((prev) => {
      const active = markActiveToday(prev);
      const updated = { ...active, xp: active.xp + amount };
      saveUserStats(updated);
      return updated;
    });
  };

  const handleResetAllProgress = () => {
    clearAllProgress();
    setProgressMap(loadWordProgressMap());
    setStats(createDefaultStats());
    setSettings({ ...DEFAULT_SETTINGS });
    playSound('click');
  };

  // Words due for spaced-repetition review today in the active level
  const reviewDueCount = useMemo(() => {
    const now = new Date();
    return words.filter((w) => isDue(progressMap[w.id], now)).length;
  }, [progressMap, words]);

  return (
    <div className="min-h-screen saas-bg-canvas text-slate-900 flex flex-col font-sans selection:bg-[#4e38f5] selection:text-white relative">
      {/* Top Fixed Header with Desktop Horizontal Nav and Mobile Hamburger Menu */}
      <Header
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
        stats={stats}
        onOpenStats={() => setActiveTab('progress')}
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
                onReview={handleReview}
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
                words={allWords}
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
                onDataRestored={reloadAllData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Word Details Modal with practice canvas */}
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

      {/* Clean & Simple Footer */}
      <Footer 
        currentLevel={settings.currentLevel || 1}
        onSelectLevel={(level) => handleUpdateSettings({ currentLevel: level })}
      />

      {/* Mobile Footer Bar Navigation Menu */}
      <Navigation
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        reviewDueCount={reviewDueCount}
      />
    </div>
  );
}

export default App;
