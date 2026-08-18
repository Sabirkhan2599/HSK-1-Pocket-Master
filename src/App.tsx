import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { getWordsByLevel, getAllWords } from './data/hskRegistry';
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
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [selectedWord, setSelectedWord] = useState<HSKWord | null>(null);

  // Dynamic active words based on selected HSK Level (HSK 1: 150 words, HSK 2: 200 words)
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

  // Count due for review for the currently active level
  const reviewDueCount = useMemo(() => {
    const currentWordIds = new Set(words.map((w) => w.id));
    return (Object.values(progressMap) as WordProgress[]).filter(
      (p) => p && currentWordIds.has(p.wordId) && (p.status === 'learning' || p.status === 'difficult')
    ).length;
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
