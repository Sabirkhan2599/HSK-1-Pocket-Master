import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  RotateCw, 
  Shuffle, 
  Check, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  Star,
  Settings2,
  Award,
  Layers,
  Eye,
  EyeOff,
  Keyboard
} from 'lucide-react';
import confetti from 'canvas-confetti';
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
}

export const Flashcards: React.FC<FlashcardsProps> = ({
  words,
  progressMap,
  settings,
  onReview,
  onToggleFavorite
}) => {
  const [mode, setMode] = useState<FlashcardMode>('hanzi-to-english');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterPool, setFilterPool] = useState<DeckPool>('today');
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
    playSound(rating === 'again' ? 'incorrect' : 'correct');

    const nextDeckLength = comesBackToday ? deck.length + 1 : deck.length;
    if (comesBackToday) {
      setDeckIds((ids) => [...ids, currentWord.id]);
    }

    if (currentIndex < nextDeckLength - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setSessionCompleted(true);
      confetti({ particleCount: 90, spread: 70 });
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

  if (deck.length === 0) {
    const doneForToday = filterPool === 'today' && filterCategory === 'all';
    return (
      <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-sm max-w-md mx-auto space-y-4">
        <Layers className="w-12 h-12 text-slate-300 mx-auto" />
        <h3 className="text-lg font-bold text-slate-800">
          {doneForToday ? 'All done for today' : 'No cards in selected deck'}
        </h3>
        <p className="text-xs text-slate-500">
          {doneForToday
            ? 'No words are due and you have started today\'s new words. Come back tomorrow, or practise any words with "All words".'
            : 'Try changing your topic filter or choose "All words" to practise more vocabulary.'}
        </p>
        <button
          onClick={() => {
            setFilterCategory('all');
            setFilterPool('all');
          }}
          className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition-colors shadow-xs cursor-pointer"
        >
          Practise all words
        </button>
      </div>
    );
  }

  if (sessionCompleted) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center border border-slate-200/90 shadow-xl max-w-lg mx-auto space-y-6 animate-in zoom-in-95">
        <div className="w-16 h-16 bg-amber-500/10 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-500/20 shadow-xs">
          <Award className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            {filterPool === 'today' ? "Today's review is done!" : 'Deck session completed!'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            You reviewed {deck.length} cards from HSK {currentLevel}. Each word is scheduled to come back
            just before you are likely to forget it.
          </p>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-4 gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-700">Easy</span>
            <span className="text-lg font-mono font-bold text-slate-800">{sessionScore.easy}</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-indigo-700">Good</span>
            <span className="text-lg font-mono font-bold text-slate-800">{sessionScore.good}</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-700">Hard</span>
            <span className="text-lg font-mono font-bold text-slate-800">{sessionScore.hard}</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-700">Again</span>
            <span className="text-lg font-mono font-bold text-slate-800">{sessionScore.again}</span>
          </div>
        </div>

        <button
          onClick={handleRestart}
          className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-md transition-colors cursor-pointer"
        >
          {filterPool === 'today' ? 'Check for more cards' : 'Review deck again'}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      {/* SaaS Controls Header */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Practice Mode Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {(['hanzi-to-english', 'english-to-hanzi', 'pinyin-to-hanzi', 'audio-to-hanzi'] as FlashcardMode[]).map((m) => (
            <button
              key={m}
              onClick={() => {
                setMode(m);
                setIsFlipped(false);
              }}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                mode === m
                  ? 'bg-slate-900 text-white shadow-xs font-bold'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200/70'
              }`}
            >
              {m === 'hanzi-to-english' && 'Hanzi → Meaning'}
              {m === 'english-to-hanzi' && 'Meaning → Hanzi'}
              {m === 'pinyin-to-hanzi' && 'Pinyin → Hanzi'}
              {m === 'audio-to-hanzi' && 'Audio → Hanzi'}
            </button>
          ))}
        </div>

        {/* Filter Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
          <select
            value={filterPool}
            onChange={(e) => {
              setFilterPool(e.target.value as DeckPool);
              setCurrentIndex(0);
            }}
            className="flex-1 sm:flex-none py-1.5 px-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 cursor-pointer"
          >
            <option value="today">
              Today&apos;s review ({todaySummary.due} due + {todaySummary.fresh} new)
            </option>
            <option value="all">All words ({words.length})</option>
            <option value="learning">In Learning</option>
            <option value="difficult">Difficult Only</option>
            <option value="favorites">★ Favorites Only</option>
          </select>

          <button
            onClick={() => {
              setIsShuffled(!isShuffled);
              setCurrentIndex(0);
              playSound('click');
            }}
            title={isShuffled ? 'Shuffle is active' : 'Shuffle is off'}
            className={`p-1.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
              isShuffled ? 'bg-indigo-50 text-indigo-600 border-indigo-200 font-bold' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Progress Bar & Header Stats */}
      <div className="flex items-center justify-between text-xs text-slate-500 font-semibold px-1">
        <span>
          Card <strong className="text-slate-900 font-mono">{currentIndex + 1}</strong> <span className="text-slate-400 font-mono">/ {deck.length}</span>
        </span>
        <div className="w-40 sm:w-56 bg-slate-200/80 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-slate-900 h-full transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-400 font-mono text-[11px]">
          HSK {getWordLevel(currentWord)} #{currentWord.id}
        </span>
      </div>

      {/* Flashcard Area */}
      <motion.div
        id="flashcard-container"
        onClick={handleFlip}
        whileHover={{ scale: 1.008 }}
        whileTap={{ scale: 0.992 }}
        className="cursor-pointer select-none touch-manipulation perspective-1000"
      >
        <div
          className={`min-h-[340px] sm:min-h-[380px] w-full rounded-3xl bg-white border border-slate-200/90 shadow-sm hover:shadow-lg p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
            isFlipped ? 'bg-linear-to-b from-slate-50/50 via-white to-white' : ''
          }`}
        >
          {/* Card Top Metadata */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-md uppercase tracking-wider border border-slate-200">
                {currentWord.category}
              </span>
              <span className="px-2.5 py-0.5 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-md font-mono">
                #{currentWord.id}
              </span>
            </div>
            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onToggleFavorite(currentWord.id)}
                className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                  isFavorite ? 'bg-amber-50 text-amber-500 border-amber-300' : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-amber-500'
                }`}
              >
                <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-500' : ''}`} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => speakChinese(currentWord.hanzi, settings.audioSpeed)}
                className="w-9 h-9 bg-slate-100 text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl flex items-center justify-center transition-colors cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {/* Card Center Content */}
          <div className="text-center py-6 space-y-3">
            {!isFlipped ? (
              /* FRONT OF CARD */
              <motion.div
                key="front"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {mode === 'hanzi-to-english' && (
                  <div className="text-7xl sm:text-8xl font-bold text-slate-900 mb-2 tracking-tight font-hanzi">
                    {currentWord.hanzi}
                  </div>
                )}

                {mode === 'english-to-hanzi' && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Translate to Chinese:
                    </div>
                    <div className="text-3xl sm:text-4xl font-light text-slate-800 italic">
                      {currentWord.english}
                    </div>
                  </div>
                )}

                {mode === 'pinyin-to-hanzi' && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                      Read Pinyin:
                    </div>
                    <div className="text-4xl sm:text-5xl font-semibold text-indigo-600">
                      {currentWord.pinyin}
                    </div>
                  </div>
                )}

                {mode === 'audio-to-hanzi' && (
                  <div className="space-y-3">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="w-20 h-20 bg-slate-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-slate-200 shadow-inner"
                    >
                      <Volume2 className="w-10 h-10" />
                    </motion.div>
                    <p className="text-sm font-semibold text-slate-600">
                      Listen and recall the character
                    </p>
                  </div>
                )}

                <div className="text-xs text-slate-400 mt-6 font-medium flex items-center justify-center gap-1.5">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Click or press <kbd className="kbd-shortcut mx-1">Space</kbd> to reveal</span>
                </div>
              </motion.div>
            ) : (
              /* BACK OF CARD */
              <motion.div 
                key="back"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                <div className="text-6xl sm:text-7xl font-bold text-slate-900 tracking-tight font-hanzi">
                  {currentWord.hanzi}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="text-2xl font-semibold text-indigo-600">
                    {currentWord.pinyin}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(currentWord.hanzi, settings.audioSpeed);
                    }}
                    className="w-7 h-7 bg-slate-100 text-slate-600 hover:text-indigo-600 rounded-lg flex items-center justify-center transition-colors"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
                <div className="text-2xl sm:text-3xl font-light text-slate-700 italic">
                  {currentWord.english}
                </div>

                {/* Example sentence on back */}
                <div className="mt-4 w-full max-w-lg mx-auto bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-left">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Example Sentence
                  </div>
                  <div className="text-base sm:text-lg text-slate-900 mb-1 font-medium font-hanzi">
                    {currentWord.example.hanzi}
                  </div>
                  <div className="text-xs text-indigo-600 mb-1 font-mono">
                    {currentWord.example.pinyin}
                  </div>
                  <div className="text-xs text-slate-600 font-medium">
                    {currentWord.example.english}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Card Bottom Hint */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="capitalize font-medium">{currentWord.partOfSpeech}</span>
            <span className="font-semibold text-slate-700">{isFlipped ? 'Answer Revealed' : 'Tap to Flip'}</span>
          </div>
        </div>
      </motion.div>

      {/* Spaced repetition rating buttons; each shows when the card will come back */}
      {isFlipped ? (
        <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('again')}
            className="py-3 px-2 rounded-xl bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200/90 hover:border-rose-200 font-bold text-xs flex flex-col items-center gap-1 transition-all shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-1">
              <span>Again</span>
              <kbd className="kbd-shortcut text-[9px] py-0 px-1">1</kbd>
            </div>
            <span className="text-[10px] opacity-75 font-mono">{intervals?.again}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('hard')}
            className="py-3 px-2 rounded-xl bg-white hover:bg-amber-50 text-slate-700 hover:text-amber-700 border border-slate-200/90 hover:border-amber-200 font-bold text-xs flex flex-col items-center gap-1 transition-all shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-1">
              <span>Hard</span>
              <kbd className="kbd-shortcut text-[9px] py-0 px-1">2</kbd>
            </div>
            <span className="text-[10px] opacity-75 font-mono">{intervals?.hard}</span>
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('good')}
            className="py-3 px-2 rounded-xl bg-white hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200/90 hover:border-indigo-200 font-bold text-xs flex flex-col items-center gap-1 transition-all shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-1">
              <span>Good</span>
              <kbd className="kbd-shortcut text-[9px] py-0 px-1">3</kbd>
            </div>
            <span className="text-[10px] opacity-75 font-mono">{intervals?.good}</span>
          </motion.button>

          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('easy')}
            className="py-3 px-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-slate-900 font-bold text-xs flex flex-col items-center gap-1 shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-center gap-1">
              <span>Easy</span>
              <kbd className="bg-slate-700 text-slate-200 text-[9px] py-0 px-1 rounded font-mono">4</kbd>
            </div>
            <span className="text-[10px] opacity-85 font-mono text-emerald-300">{intervals?.easy}</span>
          </motion.button>
        </div>
      ) : (
        /* Flip Prompt Button */
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleFlip}
          className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCw className="w-4 h-4" />
          <span>Show Answer</span>
          <kbd className="bg-slate-800 text-slate-300 text-[10px] py-0.5 px-2 rounded font-mono ml-1">Space</kbd>
        </motion.button>
      )}
    </div>
  );
};
