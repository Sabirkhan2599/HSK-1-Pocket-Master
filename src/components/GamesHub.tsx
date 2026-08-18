import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, 
  Sparkles, 
  RotateCw, 
  Flame, 
  Award, 
  Timer, 
  CheckCircle2, 
  XCircle, 
  Volume2, 
  Shuffle, 
  Zap 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { HSKWord, UserStats, AppSettings } from '../types';
import { speakChinese, playSound } from '../utils/audio';
import { ScrollableRow } from './ScrollableRow';

interface GamesHubProps {
  words: HSKWord[];
  settings: AppSettings;
  stats: UserStats;
  onUpdateStats: (newStats: Partial<UserStats>) => void;
  onRewardXP: (xp: number) => void;
}

export type GameType = 'memory' | 'quiz' | 'listen-tap' | 'sentence-builder' | 'speed-sprint';

export const GamesHub: React.FC<GamesHubProps> = ({
  words,
  settings,
  stats,
  onUpdateStats,
  onRewardXP
}) => {
  const [activeGame, setActiveGame] = useState<GameType>('memory');

  // =====================
  // 1. MEMORY MATCH GAME
  // =====================
  const [memoryCards, setMemoryCards] = useState<Array<{ id: string; wordId: number; label: string; type: 'hanzi' | 'meaning'; isFlipped: boolean; isMatched: boolean }>>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [memoryMatchesFound, setMemoryMatchesFound] = useState(0);
  const [memoryMoves, setMemoryMoves] = useState(0);
  const [memoryCompleted, setMemoryCompleted] = useState(false);

  const initMemoryGame = () => {
    if (words.length < 6) return;
    const pool = [...words].sort(() => Math.random() - 0.5).slice(0, 6);
    const cards: typeof memoryCards = [];

    pool.forEach((w) => {
      cards.push({
        id: `${w.id}-hanzi`,
        wordId: w.id,
        label: w.hanzi,
        type: 'hanzi',
        isFlipped: false,
        isMatched: false
      });
      cards.push({
        id: `${w.id}-meaning`,
        wordId: w.id,
        label: w.english,
        type: 'meaning',
        isFlipped: false,
        isMatched: false
      });
    });

    cards.sort(() => Math.random() - 0.5);
    setMemoryCards(cards);
    setSelectedCards([]);
    setMemoryMatchesFound(0);
    setMemoryMoves(0);
    setMemoryCompleted(false);
  };

  const handleFlipMemoryCard = (index: number) => {
    if (selectedCards.length === 2 || memoryCards[index].isFlipped || memoryCards[index].isMatched) {
      return;
    }

    playSound('flip');
    const newCards = [...memoryCards];
    newCards[index].isFlipped = true;
    setMemoryCards(newCards);

    const newSelected = [...selectedCards, index];
    setSelectedCards(newSelected);

    if (newCards[index].type === 'hanzi') {
      speakChinese(newCards[index].label, settings.audioSpeed);
    }

    if (newSelected.length === 2) {
      setMemoryMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newSelected;
      const firstCard = newCards[firstIdx];
      const secondCard = newCards[secondIdx];

      if (firstCard.wordId === secondCard.wordId && firstCard.type !== secondCard.type) {
        // MATCH!
        setTimeout(() => {
          firstCard.isMatched = true;
          secondCard.isMatched = true;
          setMemoryCards([...newCards]);
          setSelectedCards([]);
          setMemoryMatchesFound((prev) => {
            const next = prev + 1;
            if (next === 6) {
              setMemoryCompleted(true);
              confetti({ particleCount: 70, spread: 60 });
              playSound('win');
              onRewardXP(40);
            } else {
              playSound('correct');
            }
            return next;
          });
        }, 300);
      } else {
        // NO MATCH
        setTimeout(() => {
          firstCard.isFlipped = false;
          secondCard.isFlipped = false;
          setMemoryCards([...newCards]);
          setSelectedCards([]);
          playSound('incorrect');
        }, 900);
      }
    }
  };

  // =====================
  // 2. SPEED SPRINT (60s)
  // =====================
  const [speedTimer, setSpeedTimer] = useState(60);
  const [speedScore, setSpeedScore] = useState(0);
  const [speedActive, setSpeedActive] = useState(false);
  const [speedTarget, setSpeedTarget] = useState<HSKWord | null>(null);
  const [speedOptions, setSpeedOptions] = useState<string[]>([]);
  const speedIntervalRef = useRef<number | null>(null);

  const startSpeedSprint = () => {
    setSpeedTimer(60);
    setSpeedScore(0);
    setSpeedActive(true);
    nextSpeedQuestion();

    if (speedIntervalRef.current) clearInterval(speedIntervalRef.current);
    speedIntervalRef.current = window.setInterval(() => {
      setSpeedTimer((t) => {
        if (t <= 1) {
          if (speedIntervalRef.current) clearInterval(speedIntervalRef.current);
          setSpeedActive(false);
          playSound('win');
          confetti({ particleCount: 80, spread: 60 });
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const nextSpeedQuestion = () => {
    const target = words[Math.floor(Math.random() * words.length)];
    setSpeedTarget(target);
    const distractors = words
      .filter((w) => w.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    const opts = [target.english, ...distractors.map((d) => d.english)].sort(() => Math.random() - 0.5);
    setSpeedOptions(opts);
  };

  const handleSpeedAnswer = (opt: string) => {
    if (!speedActive || !speedTarget) return;
    if (opt === speedTarget.english) {
      setSpeedScore((s) => s + 1);
      playSound('correct');
      onRewardXP(10);
      nextSpeedQuestion();
    } else {
      playSound('incorrect');
      nextSpeedQuestion();
    }
  };

  // =====================
  // 3. SENTENCE BUILDER
  // =====================
  const [builderWord, setBuilderWord] = useState<HSKWord | null>(null);
  const [scrambledTokens, setScrambledTokens] = useState<string[]>([]);
  const [placedTokens, setPlacedTokens] = useState<string[]>([]);
  const [builderResult, setBuilderResult] = useState<'correct' | 'wrong' | null>(null);

  const initSentenceBuilder = () => {
    const target = words[Math.floor(Math.random() * words.length)];
    setBuilderWord(target);
    const sentence = target.example.hanzi;
    
    // Split into characters / 2-char chunks
    const tokens = sentence.split('');
    tokens.sort(() => Math.random() - 0.5);

    setScrambledTokens(tokens);
    setPlacedTokens([]);
    setBuilderResult(null);
  };

  const handleAddToken = (token: string, idx: number) => {
    playSound('click');
    setPlacedTokens([...placedTokens, token]);
    const next = [...scrambledTokens];
    next.splice(idx, 1);
    setScrambledTokens(next);
  };

  const handleRemoveToken = (token: string, idx: number) => {
    playSound('click');
    setScrambledTokens([...scrambledTokens, token]);
    const next = [...placedTokens];
    next.splice(idx, 1);
    setPlacedTokens(next);
  };

  const handleCheckSentence = () => {
    if (!builderWord) return;
    const constructed = placedTokens.join('');
    const original = builderWord.example.hanzi;

    if (constructed === original) {
      setBuilderResult('correct');
      playSound('correct');
      confetti({ particleCount: 50, spread: 50 });
      onRewardXP(25);
    } else {
      setBuilderResult('wrong');
      playSound('incorrect');
    }
  };

  // Initialize on mount
  useEffect(() => {
    if (activeGame === 'memory') initMemoryGame();
    if (activeGame === 'sentence-builder') initSentenceBuilder();
    if (activeGame === 'speed-sprint' && !speedActive) {
      // ready
    }
  }, [activeGame]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Game Tabs with small navigation arrows */}
      <div className="bg-white rounded-2xl p-2.5 sm:p-3.5 border border-slate-200 shadow-xs">
        <ScrollableRow idPrefix="arcade-games-tab" ariaLabel="Arcade Game Modes" contentClassName="gap-1.5 py-0.5">
          {[
            { id: 'memory', label: 'Memory Match (翻牌配对)' },
            { id: 'speed-sprint', label: 'Speed Sprint (60s 限时)' },
            { id: 'sentence-builder', label: 'Sentence Builder (组句)' },
          ].map((g) => (
            <motion.button
              key={g.id}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setActiveGame(g.id as GameType);
                playSound('click');
              }}
              className={`px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition shrink-0 cursor-pointer ${
                activeGame === g.id
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {g.label}
            </motion.button>
          ))}
        </ScrollableRow>
      </div>

      {/* ===================== GAME 1: MEMORY MATCH ===================== */}
      {activeGame === 'memory' && (
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Memory Match</h2>
              <p className="text-xs text-slate-500">Pair Chinese characters with their English translations</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600">
                Moves: <strong className="text-slate-900">{memoryMoves}</strong>
              </span>
              <motion.button
                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={initMemoryGame}
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition border border-slate-200"
                title="Restart Game"
              >
                <RotateCw className="w-4 h-4" />
              </motion.button>
            </div>
          </div>

          {!memoryCompleted ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 sm:gap-4">
              {memoryCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  onClick={() => handleFlipMemoryCard(idx)}
                  whileHover={!card.isMatched && !card.isFlipped ? { scale: 1.03 } : {}}
                  whileTap={!card.isMatched && !card.isFlipped ? { scale: 0.97 } : {}}
                  className={`h-24 sm:h-32 rounded-2xl p-2 border-2 flex items-center justify-center text-center cursor-pointer select-none transition-all duration-300 font-bold ${
                    card.isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                      : card.isFlipped
                      ? 'bg-indigo-50 border-indigo-400 text-slate-900 shadow-xs'
                      : 'bg-slate-800 border-slate-700 text-transparent hover:bg-slate-700 shadow-xs'
                  }`}
                >
                  {card.isFlipped || card.isMatched ? (
                    <div className="space-y-1">
                      <span className={card.type === 'hanzi' ? 'text-2xl sm:text-3xl font-bold text-slate-900' : 'text-xs sm:text-sm font-semibold text-slate-800'}>
                        {card.label}
                      </span>
                    </div>
                  ) : (
                    <span className="text-2xl text-slate-500 font-serif">?</span>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-200">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">You Won Memory Match!</h3>
              <p className="text-xs text-slate-500">
                Completed in {memoryMoves} moves. +40 XP earned!
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={initMemoryGame}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-xs transition"
              >
                Play Again
              </motion.button>
            </motion.div>
          )}
        </div>
      )}

      {/* ===================== GAME 2: SPEED SPRINT ===================== */}
      {activeGame === 'speed-sprint' && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900">60-Second Speed Sprint</h2>
              <p className="text-xs text-slate-500">Answer as many HSK 1 words as fast as you can</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 bg-rose-50 text-rose-700 border border-rose-200 px-3 py-1 rounded-xl text-xs font-bold">
                <Timer className="w-4 h-4 text-rose-600" />
                <span>{speedTimer}s</span>
              </div>
              <div className="flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-xl text-xs font-bold">
                <Zap className="w-4 h-4 text-amber-600" />
                <span>Score: {speedScore}</span>
              </div>
            </div>
          </div>

          {!speedActive && speedTimer === 60 ? (
            <div className="text-center py-10 space-y-4">
              <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100 shadow-xs">
                <Zap className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Ready for the 60s Challenge?</h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Test your instinct! Choose the correct translation before time runs out.
              </p>
              <button
                onClick={startSpeedSprint}
                className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-base font-bold shadow-md transition"
              >
                Start Sprint!
              </button>
            </div>
          ) : speedActive && speedTarget ? (
            <div className="space-y-6">
              <div className="bg-slate-50 rounded-2xl p-6 text-center border border-slate-200 space-y-2">
                <div className="text-5xl sm:text-6xl font-bold text-slate-900">
                  {speedTarget.hanzi}
                </div>
                <div className="text-xl font-medium text-slate-400 font-mono">
                  {speedTarget.pinyin}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {speedOptions.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSpeedAnswer(opt)}
                    className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-50 hover:border-indigo-400 border-2 border-slate-200 text-base font-bold text-slate-800 transition active:scale-98"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto border border-amber-200">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Time Up! Final Score: {speedScore}</h3>
              <p className="text-xs text-slate-500">
                You answered {speedScore} words correctly in 60 seconds. +{speedScore * 10} XP earned!
              </p>
              <button
                onClick={startSpeedSprint}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-xs transition"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      )}

      {/* ===================== GAME 3: SENTENCE BUILDER ===================== */}
      {activeGame === 'sentence-builder' && builderWord && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Sentence Builder</h2>
              <p className="text-xs text-slate-500">Arrange the character blocks to construct the Chinese sentence</p>
            </div>
            <button
              onClick={initSentenceBuilder}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition border border-slate-200"
              title="Next Sentence"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-2 text-center">
            <div className="text-xs font-bold text-slate-400 uppercase">Target Meaning:</div>
            <div className="text-lg font-bold text-slate-900">{builderWord.example.english}</div>
            <div className="text-xs text-slate-400 font-mono">{builderWord.example.pinyin}</div>
          </div>

          {/* Placed Tokens Box */}
          <div className="min-h-16 p-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50/50 flex flex-wrap gap-2 items-center justify-center">
            {placedTokens.length === 0 ? (
              <span className="text-xs text-slate-400">Tap characters below to place them in order</span>
            ) : (
              placedTokens.map((token, idx) => (
                <button
                  key={idx}
                  onClick={() => handleRemoveToken(token, idx)}
                  className="px-3.5 py-2 bg-indigo-600 text-white rounded-xl font-bold text-lg shadow-xs hover:bg-indigo-700 transition"
                >
                  {token}
                </button>
              ))
            )}
          </div>

          {/* Scrambled Pool */}
          <div className="flex flex-wrap gap-2 justify-center">
            {scrambledTokens.map((token, idx) => (
              <button
                key={idx}
                onClick={() => handleAddToken(token, idx)}
                className="px-3.5 py-2 bg-white border-2 border-slate-300 hover:border-indigo-400 rounded-xl font-bold text-lg text-slate-900 shadow-2xs hover:bg-slate-50 transition"
              >
                {token}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={handleCheckSentence}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-bold text-sm shadow-xs transition"
            >
              Check Sentence
            </button>
            <button
              onClick={initSentenceBuilder}
              className="px-5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl font-bold text-sm border border-slate-200 transition"
            >
              Skip
            </button>
          </div>

          {builderResult && (
            <div
              className={`p-4 rounded-2xl border flex items-center justify-between animate-in fade-in ${
                builderResult === 'correct' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {builderResult === 'correct' ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <XCircle className="w-5 h-5 text-rose-600" />
                )}
                <span className="font-bold text-sm">
                  {builderResult === 'correct' ? 'Correct Order! Great job!' : `Incorrect. Answer: ${builderWord.example.hanzi}`}
                </span>
              </div>
              <button
                onClick={initSentenceBuilder}
                className="px-3 py-1 bg-white rounded-lg text-xs font-bold border border-slate-200 shadow-2xs"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
