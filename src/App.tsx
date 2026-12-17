import React, { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { playSound } from './utils/audio';
import { getWordsByLevel, getAllWords, getLevelConfig } from './data/hskRegistry';
import { HSKWord, WordProgress, LearningStatus, UserStats, AppSettings, HSKLevel } from './types';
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
  hasAnyProgress,
  isOnboarded,
  setOnboarded,
  DEFAULT_SETTINGS
} from './utils/storage';
import { buildDailyQueue, ReviewRating } from './utils/srs';
import { getAccountState, replaceCloudWithLocal, startCloud, subscribeAccount } from './utils/cloud';
import { Screen, useScreen } from './utils/router';
import { AppShell, Page, ScreenHeader } from './components/shell/AppShell';
import { TodayScreen } from './components/screens/TodayScreen';
import { LearnHub, PracticeHub } from './components/screens/Hubs';
import { MeScreen } from './components/screens/MeScreen';
import { AwardWatcher } from './components/profile/AwardWatcher';
import { InstallPrompt } from './components/shell/InstallPrompt';
import { Onboarding } from './components/screens/Onboarding';
import { WordList } from './components/WordList';
import { WordModal } from './components/WordModal';
import { Flashcards } from './components/Flashcards';
import { ListeningPractice } from './components/ListeningPractice';
import { ReadingPractice } from './components/ReadingPractice';
import { SpeakingPractice } from './components/SpeakingPractice';
import { SituationalPack } from './components/SituationalPack';
import { GamesHub } from './components/GamesHub';
import { PinyinProvider, PinyinToggle } from './utils/pinyin';
import { charsWrittenToday, dailyWritingTarget, loadWritingRecords } from './utils/strokes';
import { openTitlesPicker } from './components/profile/AwardsCard';

// Stories are loaded only when opened, so their texts don't slow down the first load.
const StoriesScreen = lazy(() => import('./components/StoriesScreen'));
// The grammar guide is large, so it loads only when opened.
const GrammarGuide = lazy(() => import('./components/GrammarGuide'));
// Stroke-order writing pulls in Hanzi Writer, so it also loads only when opened.
const WritingPractice = lazy(() => import('./components/WritingPractice'));
const DailyWriting = lazy(() => import('./components/writing/DailyWriting'));

/** Titles for screens inside Learn and Practice. */
const SUB_SCREENS: Partial<Record<Screen, { title: string; subtitle?: string; back: 'learn' | 'practice' }>> = {
  'learn/words': { title: 'Words', back: 'learn' },
  'learn/dialogues': { title: 'Dialogues', subtitle: 'Tap a line to hear it. Tap a highlighted word to look it up.', back: 'learn' },
  'learn/stories': { title: 'Stories', subtitle: 'Graded reading. Tap any word to look it up.', back: 'learn' },
  'learn/grammar': { title: 'Grammar', subtitle: 'How Chinese sentences work, level by level.', back: 'learn' },
  'practice/flashcards': { title: 'Flashcards', back: 'practice' },
  'practice/listening': { title: 'Listening', back: 'practice' },
  'practice/reading': { title: 'Reading', back: 'practice' },
  'practice/writing': { title: 'Writing', subtitle: 'Learn the stroke order, then write each character from memory.', back: 'practice' },
  'practice/speaking': { title: 'Speaking', subtitle: 'Beta: uses your browser’s speech recognition.', back: 'practice' },
  'practice/games': { title: 'Games', back: 'practice' }
};

/** A short burst of red and gold confetti from both sides when the daily goal is reached. */
function celebrateGoal() {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  void import('canvas-confetti').then(({ default: confetti }) => {
    const colors = ['#a8452c', '#d9694a', '#e8b04a', '#f5d78e', '#ffffff'];
    const base = { particleCount: 60, spread: 62, startVelocity: 48, ticks: 180, colors, zIndex: 60 };
    confetti({ ...base, angle: 60, origin: { x: 0, y: 0.75 } });
    confetti({ ...base, angle: 120, origin: { x: 1, y: 0.75 } });
  });
}

export function App() {
  const [screen, navigate] = useScreen();
  const [progressMap, setProgressMap] = useState<Record<number, WordProgress>>(() => loadWordProgressMap());
  const [stats, setStats] = useState<UserStats>(() => loadUserStats());
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings());
  const [selectedWord, setSelectedWord] = useState<HSKWord | null>(null);
  const [dialogueId, setDialogueId] = useState<string | undefined>(undefined);
  // First visit: show the short welcome. People who already studied skip it.
  const [showOnboarding, setShowOnboarding] = useState(() => !isOnboarded() && !hasAnyProgress());

  useEffect(() => {
    if (!showOnboarding && !isOnboarded()) setOnboarded();
  }, [showOnboarding]);

  const level: HSKLevel = settings.currentLevel || 1;
  const words = useMemo(() => getWordsByLevel(level), [level]);
  const allWords = useMemo(() => getAllWords(), []);

  // Browser tab title follows the screen; a word window closes when the screen changes
  useEffect(() => {
    setSelectedWord(null);
    const sub = SUB_SCREENS[screen]?.title;
    const section = screen === 'review' ? 'Review' : screen === 'today/write' ? 'Writing' : screen === 'me/settings' ? 'Settings' : screen === 'me/progress' ? 'Progress' : sub || screen.charAt(0).toUpperCase() + screen.slice(1);
    document.title = `${section} · HSK Pocket`;
  }, [screen]);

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

  const handleUpdateStatus = (wordId: number, status: LearningStatus) => {
    setProgressMap({ ...setWordStatus(wordId, status) });
  };

  const handleReview = (wordId: number, rating: ReviewRating) => {
    const before = stats;
    const result = reviewWord(wordId, rating);
    setProgressMap({ ...result.progressMap });
    setStats(result.stats);
    // Celebrate the first card of the day (streak stamped) and reaching the daily goal.
    const goal = result.stats.dailyGoal || 20;
    const wasToday = before.lastActiveDate === result.stats.lastActiveDate;
    const prevCount = wasToday ? before.todayReviewedCount : 0;
    if (!wasToday) window.setTimeout(() => playSound('stamp'), 260);
    else if (prevCount < goal && result.stats.todayReviewedCount >= goal) {
      window.setTimeout(() => playSound('win'), 260);
      celebrateGoal();
    }
  };

  const reloadAllData = () => {
    setProgressMap(loadWordProgressMap());
    setStats(loadUserStats());
    setSettings(loadSettings());
  };

  // Optional accounts: merge progress from the cloud when signed in. Does nothing if Supabase isn't set up.
  useEffect(() => {
    startCloud(reloadAllData);
    // A password-reset link opens the app; take the learner to Me, where the new-password form is.
    return subscribeAccount(() => {
      if (getAccountState().recovering) navigate('me/settings');
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDataRestored = () => {
    reloadAllData();
    replaceCloudWithLocal();
  };

  const handleToggleFavorite = (wordId: number) => {
    toggleWordFavorite(wordId);
    setProgressMap(loadWordProgressMap());
  };

  // Practice and games give points and keep the streak alive, but do not
  // count as flashcard reviews toward the daily goal.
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
    setOnboarded();
    setProgressMap(loadWordProgressMap());
    setStats(createDefaultStats());
    setSettings({ ...DEFAULT_SETTINGS });
    replaceCloudWithLocal();
  };

  // Today's session for the active level: due reviews plus a few new words
  const queue = useMemo(() => {
    const q = buildDailyQueue(
      words.map((w) => w.id),
      progressMap,
      settings.newWordsPerDay ?? 10
    );
    return { due: q.due.length, fresh: q.fresh.length, nextIds: [...q.due, ...q.fresh].slice(0, 3) };
  }, [words, progressMap, settings.newWordsPerDay]);

  // Characters still to write in today's session (re-checked whenever the screen changes)
  const writingLeft = useMemo(
    () => Math.max(0, dailyWritingTarget(settings) - charsWrittenToday(loadWritingRecords()).length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [screen, settings.dailyWriting, stats.todayReviewedCount]
  );
  const writingStep =
    writingLeft > 0
      ? {
          title: `Write ${writingLeft} character${writingLeft === 1 ? '' : 's'}`,
          description: 'From the words you just studied. About a minute.',
          onStart: () => navigate('today/write')
        }
      : undefined;

  if (showOnboarding) {
    return (
      <Onboarding
        initialLevel={level}
        onFinish={(r) => {
          handleUpdateSettings({ currentLevel: r.level, newWordsPerDay: r.newWordsPerDay, dailyGoalWords: r.dailyGoal, userName: r.name || undefined });
          handleUpdateStats({ dailyGoal: r.dailyGoal });
          setOnboarded();
          setShowOnboarding(false);
          navigate('today');
        }}
      />
    );
  }

  const sub = SUB_SCREENS[screen];
  const config = getLevelConfig(level);

  const renderScreen = () => {
    switch (screen) {
      case 'today':
        return (
          <TodayScreen
            level={level}
            name={settings.userName}
            words={words}
            progressMap={progressMap}
            stats={stats}
            queue={queue}
            writingLeft={writingLeft}
            onNavigate={navigate}
            onOpenDialogue={(id) => {
              setDialogueId(id);
              navigate('learn/dialogues');
            }}
            onSelectWord={(w) => setSelectedWord(w)}
          />
        );
      case 'review':
        return (
          <div className="px-4 sm:px-6 sm:pt-6">
            <Flashcards
              key={`session-${level}`}
              variant="session"
              words={words}
              progressMap={progressMap}
              settings={settings}
              onReview={handleReview}
              onToggleFavorite={handleToggleFavorite}
              onExit={() => navigate('today')}
              nextStep={writingStep}
            />
          </div>
        );
      case 'today/write':
        return (
          <Suspense fallback={<div className="surface m-6 h-96 animate-pulse" aria-label="Loading writing" />}>
            <DailyWriting
              key={`write-${level}`}
              words={words}
              level={level}
              progressMap={progressMap}
              settings={settings}
              onRewardXP={handleRewardXP}
              onExit={() => navigate('today')}
            />
          </Suspense>
        );
      case 'learn':
        return <LearnHub level={level} onNavigate={navigate} />;
      case 'practice':
        return <PracticeHub level={level} onNavigate={navigate} />;
      case 'me':
      case 'me/progress':
      case 'me/settings':
        return (
          <MeScreen
            tab={screen === 'me/progress' ? 'progress' : screen === 'me/settings' ? 'settings' : 'profile'}
            onNavigate={navigate}
            words={words}
            progressMap={progressMap}
            stats={stats}
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onUpdateStats={handleUpdateStats}
            onResetAllProgress={handleResetAllProgress}
            onDataRestored={handleDataRestored}
          />
        );
      default:
        break;
    }

    if (!sub) return null;
    const wide = screen === 'learn/words' || screen === 'learn/dialogues' || screen === 'learn/stories' || screen === 'learn/grammar' || screen === 'practice/games';
    return (
      <Page wide={wide}>
        <ScreenHeader
          title={sub.title}
          subtitle={sub.subtitle ?? `${config.name} words`}
          back={{ label: sub.back === 'learn' ? 'Learn' : 'Practice', onClick: () => navigate(sub.back) }}
          action={<PinyinToggle />}
        />
        {screen === 'learn/words' && (
          <WordList
            words={words}
            progressMap={progressMap}
            settings={settings}
            onSelectWord={(w) => setSelectedWord(w)}
            onToggleFavorite={handleToggleFavorite}
            onUpdateStatus={handleUpdateStatus}
          />
        )}
        {screen === 'learn/dialogues' && (
          <SituationalPack
            key={`${level}-${dialogueId ?? ''}`}
            words={allWords}
            settings={settings}
            onSelectWord={(w) => setSelectedWord(w)}
            onRewardXP={handleRewardXP}
            initialDialogueId={dialogueId}
          />
        )}
        {screen === 'learn/stories' && (
          <Suspense fallback={<div className="py-16 text-center text-sm text-slate-500">Loading stories…</div>}>
            <StoriesScreen words={allWords} settings={settings} onSelectWord={(w) => setSelectedWord(w)} />
          </Suspense>
        )}
        {screen === 'learn/grammar' && (
          <Suspense fallback={<div className="surface h-48 animate-pulse" aria-label="Loading grammar" />}>
            <GrammarGuide level={level} settings={settings} />
          </Suspense>
        )}
        {screen === 'practice/flashcards' && (
          <Flashcards
            key={`deck-${level}`}
            variant="deck"
            words={words}
            progressMap={progressMap}
            settings={settings}
            onReview={handleReview}
            onToggleFavorite={handleToggleFavorite}
          />
        )}
        {screen === 'practice/listening' && <ListeningPractice words={words} settings={settings} onRewardXP={handleRewardXP} />}
        {screen === 'practice/reading' && <ReadingPractice words={words} settings={settings} onRewardXP={handleRewardXP} />}
        {screen === 'practice/writing' && (
          <Suspense fallback={<div className="surface h-96 animate-pulse" aria-label="Loading writing practice" />}>
            <WritingPractice words={words} level={level} settings={settings} onRewardXP={handleRewardXP} />
          </Suspense>
        )}
        {screen === 'practice/speaking' && <SpeakingPractice words={words} settings={settings} onRewardXP={handleRewardXP} />}
        {screen === 'practice/games' && (
          <GamesHub words={words} settings={settings} stats={stats} onUpdateStats={handleUpdateStats} onRewardXP={handleRewardXP} />
        )}
      </Page>
    );
  };

  return (
    <PinyinProvider show={settings.showPinyin !== false} onChange={(v) => handleUpdateSettings({ showPinyin: v })}>
      <AppShell
        screen={screen}
        onNavigate={navigate}
        level={level}
        onChangeLevel={(l) => handleUpdateSettings({ currentLevel: l })}
        stats={stats}
        sessionLeft={queue.due + queue.fresh}
        focus={screen === 'review' || screen === 'today/write'}
      >
        <div key={screen.startsWith('me') ? 'me' : screen} className="animate-[fadein_.18s_ease-out]">
          {renderScreen()}
        </div>
      </AppShell>

      <InstallPrompt />

      <AwardWatcher
        allWords={allWords}
        progressMap={progressMap}
        stats={stats}
        onUpdateStats={handleUpdateStats}
        onUpdateSettings={handleUpdateSettings}
        settings={settings}
        onOpenProfile={() => {
          navigate('me');
          setTimeout(openTitlesPicker, 350);
        }}
      />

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
    </PinyinProvider>
  );
}

export default App;
