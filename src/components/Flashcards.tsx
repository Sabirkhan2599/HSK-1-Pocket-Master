import React, { useState, useEffect, useMemo } from 'react';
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
  EyeOff
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { HSKWord, WordProgress, LearningStatus, AppSettings } from '../types';
import { CATEGORIES } from '../data/hsk1Words';
import { speakChinese, playSound } from '../utils/audio';

export type FlashcardMode = 
  | 'hanzi-to-english' 
  | 'english-to-hanzi' 
  | 'pinyin-to-hanzi' 
  | 'audio-to-hanzi';

interface FlashcardsProps {
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  settings: AppSettings;
  onUpdateStatus: (wordId: number, status: LearningStatus, isCorrect?: boolean) => void;
  onToggleFavorite: (wordId: number) => void;
}

export const Flashcards: React.FC<FlashcardsProps> = ({
  words,
  progressMap,
  settings,
  onUpdateStatus,
  onToggleFavorite
}) => {
  const [mode, setMode] = useState<FlashcardMode>('hanzi-to-english');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterPool, setFilterPool] = useState<'all' | 'learning' | 'difficult' | 'favorites'>('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [sessionCompleted, setSessionCompleted] = useState(false);
  const [sessionScore, setSessionScore] = useState({ easy: 0, good: 0, hard: 0, again: 0 });

  // Prepare deck based on filters
  const deck = useMemo(() => {
    let list = words.filter((w) => {
      const prog = progressMap[w.id];
      const status = prog?.status || 'new';
      const isFav = prog?.isFavorite || false;

      if (filterCategory !== 'all' && w.category !== filterCategory) return false;
      if (filterPool === 'learning' && status !== 'learning') return false;
      if (filterPool === 'difficult' && status !== 'difficult') return false;
      if (filterPool === 'favorites' && !isFav) return false;
      return true;
    });

    if (isShuffled) {
      list = [...list].sort(() => Math.random() - 0.5);
    }
    return list;
  }, [words, progressMap, filterCategory, filterPool, isShuffled]);

  const currentWord = deck[currentIndex];

  // Auto-play audio when mode is audio-to-hanzi or on word flip
  useEffect(() => {
    setIsFlipped(false);
    if (currentWord && (mode === 'audio-to-hanzi' || (settings.autoPlayAudio && mode !== 'english-to-hanzi'))) {
      speakChinese(currentWord.hanzi, settings.audioSpeed);
    }
  }, [currentIndex, mode, currentWord, settings.autoPlayAudio, settings.audioSpeed]);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    playSound('flip');
    if (!isFlipped && currentWord) {
      speakChinese(currentWord.hanzi, settings.audioSpeed);
    }
  };

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!currentWord) return;

    if (rating === 'easy') {
      onUpdateStatus(currentWord.id, 'mastered', true);
      setSessionScore(s => ({ ...s, easy: s.easy + 1 }));
      playSound('correct');
    } else if (rating === 'good') {
      onUpdateStatus(currentWord.id, 'learning', true);
      setSessionScore(s => ({ ...s, good: s.good + 1 }));
      playSound('correct');
    } else if (rating === 'hard') {
      onUpdateStatus(currentWord.id, 'difficult', false);
      setSessionScore(s => ({ ...s, hard: s.hard + 1 }));
      playSound('incorrect');
    } else {
      onUpdateStatus(currentWord.id, 'difficult', false);
      setSessionScore(s => ({ ...s, again: s.again + 1 }));
      playSound('incorrect');
    }

    if (currentIndex < deck.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setSessionCompleted(true);
      confetti({ particleCount: 80, spread: 60 });
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionCompleted(false);
    setSessionScore({ easy: 0, good: 0, hard: 0, again: 0 });
  };

  if (deck.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center border border-slate-200 shadow-sm max-w-md mx-auto space-y-4">
        <Layers className="w-12 h-12 text-slate-300 mx-auto" />
        <h3 className="text-lg font-bold text-slate-800">No cards in selected deck</h3>
        <p className="text-xs text-slate-500">
          Try changing your topic filter or selecting &quot;All Words&quot; to practice more vocabulary.
        </p>
        <button
          onClick={() => {
            setFilterCategory('all');
            setFilterPool('all');
          }}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition shadow-xs"
        >
          Reset Deck Filters
        </button>
      </div>
    );
  }

  if (sessionCompleted) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 shadow-lg max-w-lg mx-auto space-y-6 animate-in zoom-in-95">
        <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-200 shadow-xs">
          <Award className="w-8 h-8" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Deck Session Completed!</h2>
          <p className="text-xs text-slate-500 mt-1">
            You reviewed {deck.length} HSK 1 flashcards.
          </p>
        </div>

        {/* Score Breakdown */}
        <div className="grid grid-cols-4 gap-2 bg-slate-50 p-4 rounded-2xl border border-slate-200">
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-700">Easy</span>
            <span className="text-lg font-bold text-slate-800">{sessionScore.easy}</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-indigo-700">Good</span>
            <span className="text-lg font-bold text-slate-800">{sessionScore.good}</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-amber-700">Hard</span>
            <span className="text-lg font-bold text-slate-800">{sessionScore.hard}</span>
          </div>
          <div className="text-center">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-rose-700">Again</span>
            <span className="text-lg font-bold text-slate-800">{sessionScore.again}</span>
          </div>
        </div>

        <button
          onClick={handleRestart}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-md transition"
        >
          Practice Again
        </button>
      </div>
    );
  }

  const isFavorite = progressMap[currentWord.id]?.isFavorite || false;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Controls Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3">
        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full sm:w-auto">
          {[
            { id: 'hanzi-to-english', label: '汉字 → En' },
            { id: 'english-to-hanzi', label: 'En → 汉字' },
            { id: 'pinyin-to-hanzi', label: 'Pinyin → 汉字' },
            { id: 'audio-to-hanzi', label: 'Audio → 汉字' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMode(m.id as FlashcardMode);
                setCurrentIndex(0);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition ${
                mode === m.id
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Filters & Shuffle */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          <select
            value={filterCategory}
            onChange={(e) => {
              setFilterCategory(e.target.value);
              setCurrentIndex(0);
            }}
            className="py-1.5 px-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
          >
            <option value="all">All Topics ({words.length})</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <button
            onClick={() => {
              setIsShuffled(!isShuffled);
              setCurrentIndex(0);
              playSound('click');
            }}
            title={isShuffled ? 'Shuffle is ON' : 'Shuffle is OFF'}
            className={`p-2 rounded-xl border transition ${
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
          Card <strong className="text-slate-900">{currentIndex + 1}</strong> of {deck.length}
        </span>
        <div className="w-48 bg-slate-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-indigo-600 h-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / deck.length) * 100}%` }}
          />
        </div>
        <span className="text-slate-400 font-mono text-[11px]">
          HSK 1 #{currentWord.id}
        </span>
      </div>

      {/* Flashcard Area */}
      <motion.div
        id="flashcard-container"
        onClick={handleFlip}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="cursor-pointer select-none touch-manipulation perspective-1000"
      >
        <div
          className={`min-h-[340px] sm:min-h-[380px] w-full rounded-3xl bg-white border border-slate-200 hover:border-indigo-300 shadow-sm hover:shadow-md p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 relative ${
            isFlipped ? 'bg-linear-to-b from-slate-50/70 via-white to-white' : ''
          }`}
        >
          {/* Card Top Metadata */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-md uppercase tracking-wider border border-indigo-100">
                {currentWord.category}
              </span>
              <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-md uppercase tracking-wider font-mono">
                #{currentWord.id}
              </span>
            </div>
            <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onToggleFavorite(currentWord.id)}
                className={`p-2 rounded-xl border transition ${
                  isFavorite ? 'bg-amber-50 text-amber-500 border-amber-300' : 'bg-slate-50 text-slate-400 border-slate-200 hover:text-amber-500'
                }`}
              >
                <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-500' : ''}`} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => speakChinese(currentWord.hanzi, settings.audioSpeed)}
                className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-100 active:bg-indigo-200 border border-indigo-100 transition-colors shadow-xs"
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
                  <div className="text-7xl sm:text-8xl font-bold text-slate-900 mb-2 tracking-tighter">
                    {currentWord.hanzi}
                  </div>
                )}

                {mode === 'english-to-hanzi' && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest">
                      Translate to Chinese:
                    </div>
                    <div className="text-3xl sm:text-4xl font-light text-slate-800 italic">
                      {currentWord.english}
                    </div>
                  </div>
                )}

                {mode === 'pinyin-to-hanzi' && (
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest">
                      Read Pinyin:
                    </div>
                    <div className="text-4xl sm:text-5xl font-medium text-indigo-600">
                      {currentWord.pinyin}
                    </div>
                  </div>
                )}

                {mode === 'audio-to-hanzi' && (
                  <div className="space-y-3">
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto border border-indigo-100 shadow-inner"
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
                  <span>Click anywhere to reveal answer</span>
                </div>
              </motion.div>
            ) : (
              /* BACK OF CARD */
              <motion.div 
                key="back"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="text-6xl sm:text-7xl font-bold text-slate-900 tracking-tight">
                  {currentWord.hanzi}
                </div>
                <div className="flex items-center justify-center gap-3">
                  <div className="text-2xl font-medium text-indigo-600">
                    {currentWord.pinyin}
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      speakChinese(currentWord.hanzi, settings.audioSpeed);
                    }}
                    className="w-8 h-8 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-100 transition-colors"
                  >
                    <Volume2 className="w-4 h-4" />
                  </motion.button>
                </div>
                <div className="text-2xl sm:text-3xl font-light text-slate-600 italic">
                  {currentWord.english}
                </div>

                {/* Example sentence on back */}
                <div className="mt-6 w-full max-w-lg mx-auto bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-5 text-left">
                  <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-2">
                    Example Sentence
                  </div>
                  <div className="text-base sm:text-lg text-slate-800 mb-1 font-medium">
                    {currentWord.example.hanzi}
                  </div>
                  <div className="text-xs text-indigo-600 mb-2 font-mono">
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
            <span className="font-semibold text-indigo-600">{isFlipped ? 'Answer Revealed' : 'Tap to Flip'}</span>
          </div>
        </div>
      </motion.div>

      {/* Spaced Repetition Response Buttons */}
      {isFlipped ? (
        <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('again')}
            className="py-3 px-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 font-bold text-xs flex flex-col items-center gap-1 transition shadow-xs"
          >
            <span>Again</span>
            <span className="text-[10px] opacity-75">&lt; 1 min</span>
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('hard')}
            className="py-3 px-2 rounded-xl bg-slate-100 hover:bg-amber-50 text-slate-600 hover:text-amber-700 border border-slate-200 hover:border-amber-200 font-bold text-xs flex flex-col items-center gap-1 transition shadow-xs"
          >
            <span>Hard</span>
            <span className="text-[10px] opacity-75">1 day</span>
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('good')}
            className="py-3 px-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-bold text-xs flex flex-col items-center gap-1 transition shadow-xs"
          >
            <span>Good</span>
            <span className="text-[10px] opacity-75">3 days</span>
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleRate('easy')}
            className="py-3 px-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white border border-emerald-600 font-bold text-xs flex flex-col items-center gap-1 shadow-md shadow-emerald-200 transition"
          >
            <span>Mastered</span>
            <span className="text-[10px] opacity-90">7 days</span>
          </motion.button>
        </div>
      ) : (
        /* Flip Prompt Button */
        <motion.button
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleFlip}
          className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
        >
          <RotateCw className="w-4 h-4" />
          <span>Show Answer</span>
        </motion.button>
      )}
    </div>
  );
};
