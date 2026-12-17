import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Pinyin, PinyinToggle } from '../utils/pinyin';
import { motion } from 'motion/react';
import { Volume2, Shuffle, Check, Star, Layers, X, ArrowRight } from 'lucide-react';
import { HSKWord, WordProgress, AppSettings } from '../types';
import { getWordLevel } from '../data/hskRegistry';
import { speakChinese, playSound } from '../utils/audio';
import {
  applyReview,
  buildDailyQueue,
  isInLearningSteps,
  previewIntervals,
  ReviewRating
} from '../utils/srs';

type DeckPool = 'today' | 'all' | 'learning' | 'difficult' | 'favorites';

export type FlashcardMode = 
  | 'hanzi-to-english' 
  | 'english-to-hanzi' 
  | 'pinyin-to-hanzi' 
  | 'audio-to-hanzi';

interface FlashcardsProps {
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  settings: AppSettings;
  onReview: (wordId: number, rating: ReviewRating) => void;
  onToggleFavorite: (wordId: number) => void;
  /**
   * 'session': today's focused review (no deck controls, exit button).
   * 'deck': free practice with mode, deck and topic choices.
   */
  variant?: 'session' | 'deck';
  onExit?: () => void;
  /** In a session: the step that comes after the cards (today's writing), if any is left. */
  nextStep?: { title: string; description: string; onStart: () => void };
}

/** "One more step": the writing that follows the cards in the daily session. */
const NextStepCard: React.FC<{ step: NonNullable<FlashcardsProps['nextStep']> }> = ({ step }) => (
  <button
    type="button"
    onClick={step.onStart}
    className="group mt-6 w-full text-left flex items-center gap-4 p-4 rounded-2xl bg-[var(--soft-amber)] ring-1 ring-amber-200/70 hover:-translate-y-0.5 transition-transform"
  >
    <span className="w-12 h-12 shrink-0 rounded-2xl bg-[#d98a1c] text-white flex items-center justify-center shadow-sm font-hanzi text-[24px]">写</span>
    <span className="flex-1 min-w-0">
      <span className="block text-[12px] font-semibold text-amber-800">One more step</span>
      <span className="block text-[15px] font-bold text-slate-900">{step.title}</span>
      <span className="block text-[13px] text-slate-600 leading-snug">{step.description}</span>
    </span>
    <ArrowRight className="w-5 h-5 text-slate-500 group-hover:translate-x-0.5 transition-transform shrink-0" />
  </button>
);

export const Flashcards: React.FC<FlashcardsProps> = ({
  words,
  progressMap,
  settings,
  onReview,
  onToggleFavorite,
  variant = 'deck',
  onExit,
  nextStep
}) => {
  const isSession = variant === 'session';
  const [mode, setMode] = useState<FlashcardMode>('hanzi-to-english');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterPool, setFilterPool] = useState<DeckPool>(isSession ? 'today' : 'all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [sessionScore, setSessionScore] = useState({ easy: 0, good: 0, hard: 0, again: 0 });

  const currentLevel = settings.currentLevel || 1;

  // Extract dynamic categories present in the active words
  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    words.forEach((w) => {
      if (w.category) set.add(w.category);
    });
    return Array.from(set);
  }, [words]);

  // Latest progress, read when a session starts (kept in a ref so rating a card does not rebuild the deck)
  const progressRef = useRef(progressMap);
  progressRef.current = progressMap;

  const wordById = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);

  // Build the list of cards for a session from the current filters.
  const buildDeck = useCallback((): number[] => {
    const inCategory = words.filter((w) => filterCategory === 'all' || w.category === filterCategory);
    const progressMap = progressRef.current;
    let ids: number[];
    if (filterPool === 'today') {
      const queue = buildDailyQueue(
        inCategory.map((w) => w.id),
        progressMap,
        settings.newWordsPerDay ?? 10
      );
      ids = [...queue.due, ...queue.fresh];
    } else {
      ids = inCategory
        .filter((w) => {
          const prog = progressMap[w.id];
          const status = prog?.status || 'new';
          if (filterPool === 'learning') return status === 'learning';
          if (filterPool === 'difficult') return status === 'difficult';
          if (filterPool === 'favorites') return prog?.isFavorite || false;
          return true;
        })
        .map((w) => w.id);
    }
    if (isShuffled) {
      ids = [...ids].sort(() => Math.random() - 0.5);
    }
    return ids;
  }, [words, filterCategory, filterPool, isShuffled, settings.newWordsPerDay]);

  // The session's cards are fixed when it starts; cards still being learned are added again at the end.
  const [deckIds, setDeckIds] = useState<number[]>(() => buildDeck());
  useEffect(() => {
    setDeckIds(buildDeck());
    setCurrentIndex(0);
    setSessionCompleted(false);
  }, [buildDeck]);

  const deck = useMemo(
    () => deckIds.map((id) => wordById.get(id)).filter((w): w is HSKWord => Boolean(w)),
    [deckIds, wordById]
  );

  const todaySummary = useMemo(() => {
    const queue = buildDailyQueue(words.map((w) => w.id), progressMap, settings.newWordsPerDay ?? 10);
    return { due: queue.due.length, fresh: queue.fresh.length };
  }, [words, progressMap, settings.newWordsPerDay]);

  const currentWord = deck[currentIndex];
  const intervals = useMemo(
    () => (currentWord ? previewIntervals(progressMap[currentWord.id]) : null),
    [currentWord, progressMap]
  );
  const isFavorite = currentWord ? progressMap[currentWord.id]?.isFavorite || false : false;

  // Auto-play audio when mode is audio-to-hanzi or on word flip
  useEffect(() => {
    setIsFlipped(false);
    if (currentWord && (mode === 'audio-to-hanzi' || (settings.autoPlayAudio && mode !== 'english-to-hanzi'))) {
      speakChinese(currentWord.hanzi, settings.audioSpeed);
    }
  }, [currentIndex, mode, currentWord, settings.autoPlayAudio, settings.audioSpeed]);

  const handleFlip = useCallback(() => {
    setIsFlipped(prev => {
      const next = !prev;
      playSound('flip');
      if (next && currentWord) {
        speakChinese(currentWord.hanzi, settings.audioSpeed);
      }
      return next;
    });
  }, [currentWord, settings.audioSpeed]);

  const handleRate = useCallback((rating: ReviewRating) => {
    if (!currentWord) return;

    // Check where the word will land, so short-step cards come back later in this session.
    const before = progressMap[currentWord.id];
    const after = before ? applyReview(before, rating) : undefined;
    const comesBackToday = isInLearningSteps(after);

    onReview(currentWord.id, rating);
    setSessionScore((s) => ({ ...s, [rating]: s[rating] + 1 }));
    playSound(rating === 'again' ? 'incorrect' : 'tap');

    const nextDeckLength = comesBackToday ? deck.length + 1 : deck.length;
    if (comesBackToday) {
      setDeckIds((ids) => [...ids, currentWord.id]);
    }

    if (currentIndex < nextDeckLength - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setSessionCompleted(true);
      playSound('win');
    }
  }, [currentWord, currentIndex, deck.length, onReview, progressMap]);

  // Global Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        handleFlip();
      } else if (e.key === '1' && isFlipped) {
        e.preventDefault();
        handleRate('again');
      } else if (e.key === '2' && isFlipped) {
        e.preventDefault();
        handleRate('hard');
      } else if (e.key === '3' && isFlipped) {
        e.preventDefault();
        handleRate('good');
      } else if (e.key === '4' && isFlipped) {
        e.preventDefault();
        handleRate('easy');
      } else if ((e.key === 'a' || e.key === 'A') && currentWord) {
        e.preventDefault();
        speakChinese(currentWord.hanzi, settings.audioSpeed);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleFlip, handleRate, isFlipped, currentWord, settings.audioSpeed]);

  const handleRestart = () => {
    setDeckIds(buildDeck());
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionCompleted(false);
    setSessionScore({ easy: 0, good: 0, hard: 0, again: 0 });
  };

  const modeLabels: Record<FlashcardMode, string> = {
    'hanzi-to-english': 'Character → meaning',
    'english-to-hanzi': 'Meaning → character',
    'pinyin-to-hanzi': 'Pinyin → character',
    'audio-to-hanzi': 'Sound → character'
  };

  const selectClass =
    'h-9 pl-3 pr-8 bg-white border border-slate-200 rounded-full text-[13px] font-medium text-slate-700 hover:border-slate-300';

  // Top bar: a focused progress bar in a session, deck choices otherwise
  const topBar = isSession ? (
    <div className="flex items-center gap-3 sm:gap-4 h-14">
      <button
        type="button"
        onClick={onExit}
        aria-label="Close session"
        className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100"
      >
        <X className="w-5 h-5" />
      </button>
      <div className="flex-1 h-2 rounded-full bg-slate-200/70 overflow-hidden">
        <div
          className="h-full bg-indigo-600 rounded-full transition-[width] duration-300"
          style={{ width: `${deck.length ? (currentIndex / deck.length) * 100 : 0}%` }}
        />
      </div>
      <span className="text-[13px] text-slate-500 font-mono w-12 text-right">
        {Math.min(currentIndex + 1, deck.length)} / {deck.length}
      </span>
      <PinyinToggle compact />
    </div>
  ) : (
    <div className="flex flex-wrap items-center gap-2 mb-5">
      <select
        aria-label="Which words"
        value={filterPool}
        onChange={(e) => {
          setFilterPool(e.target.value as DeckPool);
          setCurrentIndex(0);
        }}
        className={selectClass}
      >
        <option value="all">All words ({words.length})</option>
        <option value="today">
          Today&apos;s review ({todaySummary.due} due + {todaySummary.fresh} new)
        </option>
        <option value="learning">Learning</option>
        <option value="difficult">Hard words</option>
        <option value="favorites">Favourites</option>
      </select>
      <select
        aria-label="Topic"
        value={filterCategory}
        onChange={(e) => {
          setFilterCategory(e.target.value);
          setCurrentIndex(0);
        }}
        className={selectClass}
      >
        <option value="all">All topics</option>
        {availableCategories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <select
        aria-label="Card type"
        value={mode}
        onChange={(e) => {
          setMode(e.target.value as FlashcardMode);
          setIsFlipped(false);
        }}
        className={selectClass}
      >
        {(Object.keys(modeLabels) as FlashcardMode[]).map((m) => (
          <option key={m} value={m}>
            {modeLabels[m]}
          </option>
        ))}
      </select>
      <button
        type="button"
        onClick={() => {
          setIsShuffled(!isShuffled);
          setCurrentIndex(0);
        }}
        aria-pressed={isShuffled}
        className={`h-9 px-3 rounded-full border text-[13px] font-medium inline-flex items-center gap-1.5 ${
          isShuffled ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
        }`}
      >
        <Shuffle className="w-3.5 h-3.5" /> Shuffle
      </button>
    </div>
  );

  if (deck.length === 0) {
    const doneForToday = filterPool === 'today' && filterCategory === 'all';
    return (
      <div className="max-w-xl mx-auto">
        {isSession && topBar}
        {!isSession && topBar}
        <div className="bg-white rounded-[20px] p-8 sm:p-10 text-center surface mt-4">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            {doneForToday ? <Check className="w-6 h-6" /> : <Layers className="w-6 h-6" />}
          </div>
          <h2 className="text-[20px] font-semibold text-slate-900">{doneForToday ? 'All done for today' : 'No cards here'}</h2>
          <p className="text-[15px] text-slate-500 mt-2 leading-relaxed">
            {doneForToday
              ? 'No words are due and you have started today’s new words. Come back tomorrow.'
              : 'Try another topic, or choose "All words".'}
          </p>
          {isSession && nextStep && <NextStepCard step={nextStep} />}
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {isSession ? (
              <button
                type="button"
                onClick={onExit}
                className="h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                Back to Today
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setFilterCategory('all');
                  setFilterPool('all');
                }}
                className="h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
              >
                Practise all words
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (sessionCompleted) {
    const reviewed = sessionScore.easy + sessionScore.good + sessionScore.hard + sessionScore.again;
    return (
      <div className="max-w-xl mx-auto pt-6 sm:pt-12">
        <div className="bg-white rounded-[20px] p-7 sm:p-9 text-center surface">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-5">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <h2 className="text-[24px] font-semibold tracking-tight text-slate-900">
            {filterPool === 'today' ? (isSession && nextStep ? 'Cards done' : 'Session complete') : 'Deck complete'}
          </h2>
          <p className="text-[15px] text-slate-500 mt-2 leading-relaxed">
            You went through {reviewed} {reviewed === 1 ? 'card' : 'cards'} from HSK {currentLevel}. Each word will come back just
            before you are likely to forget it.
          </p>

          <div className="grid grid-cols-4 gap-2 mt-6 py-4 rounded-2xl bg-slate-50">
            {(
              [
                ['again', 'Again', 'text-rose-700'],
                ['hard', 'Hard', 'text-amber-700'],
                ['good', 'Good', 'text-slate-700'],
                ['easy', 'Easy', 'text-emerald-700']
              ] as const
            ).map(([key, label, color]) => (
              <div key={key}>
                <div className="text-[20px] font-semibold text-slate-900 font-mono">{sessionScore[key]}</div>
                <div className={`text-[12px] font-medium ${color}`}>{label}</div>
              </div>
            ))}
          </div>

          {isSession && nextStep && <NextStepCard step={nextStep} />}

          <div className="mt-7 flex flex-col sm:flex-row gap-2 justify-center">
            {isSession && (
              <button
                type="button"
                onClick={onExit}
                className={`h-11 px-6 rounded-xl text-sm font-semibold ${
                  nextStep
                    ? 'bg-white border border-slate-200 text-slate-800 hover:border-slate-300'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                {nextStep ? 'Skip for today' : 'Back to Today'}
              </button>
            )}
            <button
              type="button"
              onClick={handleRestart}
              className={`h-11 px-6 rounded-xl text-sm font-semibold ${
                isSession
                  ? 'bg-white border border-slate-200 text-slate-800 hover:border-slate-300'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {filterPool === 'today' ? 'Check for more cards' : 'Go through again'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const ratingButtons: Array<{ rating: ReviewRating; label: string; key: string; tone: string }> = [
    { rating: 'again', label: 'Again', key: '1', tone: 'hover:border-rose-300 hover:bg-rose-50 text-rose-700' },
    { rating: 'hard', label: 'Hard', key: '2', tone: 'hover:border-amber-300 hover:bg-amber-50 text-amber-800' },
    { rating: 'good', label: 'Good', key: '3', tone: 'hover:border-slate-400 hover:bg-slate-50 text-slate-900' },
    { rating: 'easy', label: 'Easy', key: '4', tone: 'hover:border-emerald-300 hover:bg-emerald-50 text-emerald-700' }
  ];

  return (
    <div className={`max-w-xl mx-auto ${isSession ? 'min-h-dvh flex flex-col pb-safe' : ''}`}>
      {topBar}
      {!isSession && (
        <div className="flex items-center justify-between text-[13px] text-slate-500 mb-3 px-1">
          <span className="font-mono">
            {currentIndex + 1} / {deck.length}
          </span>
          <span>HSK {getWordLevel(currentWord)}</span>
        </div>
      )}

      {/* The card */}
      <div
        id="flashcard-container"
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? 'Answer shown' : 'Show answer'}
        onClick={handleFlip}
        className={`cursor-pointer select-none touch-manipulation outline-none [perspective:1400px] ${isSession ? 'flex-1 flex sm:flex-none' : ''}`}
      >
        {/* A new card slides in; tapping turns it over like a real card. */}
        <motion.div
          key={`${currentWord.id}-${isFlipped ? 'back' : 'front'}`}
          initial={isFlipped ? { rotateY: -75, opacity: 0.4 } : { x: 36, opacity: 0, scale: 0.98 }}
          animate={{ rotateY: 0, x: 0, opacity: 1, scale: 1 }}
          transition={isFlipped ? { type: 'spring', stiffness: 260, damping: 24 } : { type: 'spring', stiffness: 320, damping: 30 }}
          className="min-h-[360px] sm:min-h-[420px] w-full rounded-[24px] surface p-5 sm:p-7 flex flex-col [transform-origin:center] will-change-transform"
        >
          <div className="flex items-center justify-between">
            <span className="text-[12px] text-slate-500">{currentWord.category}</span>
            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => onToggleFavorite(currentWord.id)}
                aria-label={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
                aria-pressed={isFavorite}
                className={`w-9 h-9 rounded-full flex items-center justify-center hover:bg-slate-100 ${
                  isFavorite ? 'text-amber-500' : 'text-slate-400'
                }`}
              >
                <Star className={`w-[18px] h-[18px] ${isFavorite ? 'fill-amber-400' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => speakChinese(currentWord.hanzi, settings.audioSpeed)}
                aria-label="Play sound"
                className="w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              >
                <Volume2 className="w-[18px] h-[18px]" />
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center text-center py-6">
            {!isFlipped ? (
              <motion.div key="front" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }}>
                {mode === 'hanzi-to-english' && (
                  <div>
                    <div className="text-[76px] sm:text-[96px] leading-none font-medium text-slate-900 font-hanzi">{currentWord.hanzi}</div>
                    <Pinyin zh={currentWord.hanzi} py={currentWord.pinyin} hint className="mt-4 text-[22px] !text-indigo-700" />
                  </div>
                )}
                {mode === 'english-to-hanzi' && (
                  <div>
                    <div className="text-[13px] text-slate-500 mb-3">Say or write it in Chinese</div>
                    <div className="text-[28px] sm:text-[34px] text-slate-900 leading-snug">{currentWord.english}</div>
                  </div>
                )}
                {mode === 'pinyin-to-hanzi' && (
                  <div>
                    <div className="text-[13px] text-slate-500 mb-3">Which word is this?</div>
                    <div className="text-[40px] sm:text-[48px] font-medium text-indigo-700">{currentWord.pinyin}</div>
                  </div>
                )}
                {mode === 'audio-to-hanzi' && (
                  <div>
                    <div className="w-20 h-20 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center mx-auto">
                      <Volume2 className="w-9 h-9" />
                    </div>
                    <p className="text-[15px] text-slate-500 mt-4">Listen, then recall the word</p>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div key="back" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.15 }} className="w-full">
                <div className="text-[60px] sm:text-[76px] leading-none font-medium text-slate-900 font-hanzi">{currentWord.hanzi}</div>
                <div className="text-[22px] text-indigo-700 mt-3">{currentWord.pinyin}</div>
                <div className="text-[19px] sm:text-[21px] text-slate-700 mt-1.5">{currentWord.english}</div>
                <div className="mt-6 text-center rounded-2xl bg-slate-50 px-5 py-4 max-w-md mx-auto">
                  <div className="text-[17px] text-slate-900 font-hanzi leading-relaxed">{currentWord.example.hanzi}</div>
                  <Pinyin zh={currentWord.example.hanzi} py={currentWord.example.pinyin} hint className="text-[13px] mt-1" />
                  <div className="text-[14px] text-slate-700 mt-1">{currentWord.example.english}</div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="text-center text-[12px] text-slate-400 h-4">
            {!isFlipped && (
              <span>
                Tap the card<span className="hidden sm:inline"> or press <kbd className="kbd-shortcut">Space</kbd></span>
              </span>
            )}
            {isFlipped && <span className="capitalize">{currentWord.partOfSpeech}</span>}
          </div>
        </motion.div>
      </div>

      {/* Answer buttons */}
      <div className={`mt-4 ${isSession ? 'mb-2' : ''}`}>
        {isFlipped ? (
          <>
            <div className="grid grid-cols-4 gap-2">
              {ratingButtons.map((b) => (
                <button
                  key={b.rating}
                  type="button"
                  onClick={() => handleRate(b.rating)}
                  className={`h-16 rounded-2xl bg-white border border-slate-200 flex flex-col items-center justify-center gap-0.5 transition-colors ${b.tone}`}
                >
                  <span className="text-[14px] font-semibold">{b.label}</span>
                  <span className="text-[11px] text-slate-500 font-mono">{intervals?.[b.rating]}</span>
                </button>
              ))}
            </div>
            <p className="hidden sm:block text-center text-[12px] text-slate-400 mt-3">
              How well did you remember it? Keys <kbd className="kbd-shortcut">1</kbd> to <kbd className="kbd-shortcut">4</kbd>. The time
              shows when you&apos;ll see it again.
            </p>
          </>
        ) : (
          <button
            type="button"
            onClick={handleFlip}
            className="w-full h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-[15px] font-semibold transition-colors"
          >
            Show answer
          </button>
        )}
      </div>
    </div>
  );
};
