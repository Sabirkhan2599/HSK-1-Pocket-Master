import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  RotateCw, 
  Award, 
  Sparkles, 
  Flame, 
  Headphones,
  Sliders
} from 'lucide-react';
import { HSKWord, AppSettings } from '../types';
import { speakChinese, playSound } from '../utils/audio';
import { ScrollableRow } from './ScrollableRow';
import { maskPinyin, Pinyin } from '../utils/pinyin';

interface ListeningPracticeProps {
  words: HSKWord[];
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
}

export type ListeningMode = 'word-meaning' | 'word-hanzi' | 'word-pinyin' | 'sentence-fill' | 'tone-id';

function isSingleToneWord(word: HSKWord): boolean {
  return word.tones.length === 1 && word.tones[0] >= 1 && word.tones[0] <= 4;
}

export const ListeningPractice: React.FC<ListeningPracticeProps> = ({
  words,
  settings,
  onRewardXP
}) => {
  const [mode, setMode] = useState<ListeningMode>('word-meaning');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [currentWord, setCurrentWord] = useState<HSKWord | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const pinyinByHanzi = useMemo(() => new Map(words.map((w) => [w.hanzi, w.pinyin])), [words]);
  const [correctAnswer, setCorrectAnswer] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const TOTAL_QUESTIONS = 10;

  // Generate a question
  const generateQuestion = () => {
    if (words.length < 4) return;
    // The tone test only uses one-syllable words with a full tone (1-4),
    // so the right answer is never a neutral tone or the wrong syllable.
    const pool = mode === 'tone-id' ? words.filter(isSingleToneWord) : words;
    if (pool.length === 0) return;
    const target = pool[Math.floor(Math.random() * pool.length)];
    setCurrentWord(target);
    setSelectedOption(null);
    setIsAnswered(false);

    // Pick 3 distractors
    const distractors = words
      .filter((w) => w.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    let correct = '';
    let opts: string[] = [];

    if (mode === 'word-meaning') {
      correct = target.english;
      opts = [target.english, ...distractors.map((d) => d.english)].sort(() => Math.random() - 0.5);
    } else if (mode === 'word-hanzi') {
      correct = target.hanzi;
      opts = [target.hanzi, ...distractors.map((d) => d.hanzi)].sort(() => Math.random() - 0.5);
    } else if (mode === 'word-pinyin') {
      correct = target.pinyin;
      opts = [target.pinyin, ...distractors.map((d) => d.pinyin)].sort(() => Math.random() - 0.5);
    } else if (mode === 'sentence-fill') {
      correct = target.hanzi;
      opts = [target.hanzi, ...distractors.map((d) => d.hanzi)].sort(() => Math.random() - 0.5);
    } else if (mode === 'tone-id') {
      correct = `Tone ${target.tones[0]}`;
      opts = ['Tone 1 (ā)', 'Tone 2 (á)', 'Tone 3 (ǎ)', 'Tone 4 (à)'];
    }

    setCorrectAnswer(correct);
    setOptions(opts);

    // Auto-play question audio
    setTimeout(() => {
      if (mode === 'sentence-fill') {
        speakChinese(target.example.hanzi, settings.audioSpeed);
      } else {
        speakChinese(target.hanzi, settings.audioSpeed);
      }
    }, 150);
  };

  useEffect(() => {
    generateQuestion();
    setScore(0);
    setStreak(0);
    setQuestionIdx(0);
    setIsFinished(false);
    // Start a new round when the mode or the HSK level changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, words]);

  const handlePlayAudio = (slow: boolean = false) => {
    if (!currentWord) return;
    if (mode === 'sentence-fill') {
      speakChinese(currentWord.example.hanzi, slow ? 0.65 : settings.audioSpeed);
    } else {
      speakChinese(currentWord.hanzi, slow ? 0.65 : settings.audioSpeed);
    }
  };

  const handleSelectOption = (opt: string) => {
    if (isAnswered || !currentWord) return;

    setSelectedOption(opt);
    setIsAnswered(true);

    const isToneCorrect = mode === 'tone-id' && opt.startsWith(`Tone ${currentWord.tones[0]}`);
    const isStandardCorrect = opt === correctAnswer;
    const isCorrect = mode === 'tone-id' ? isToneCorrect : isStandardCorrect;

    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      playSound('correct');
      onRewardXP(15);
    } else {
      setStreak(0);
      playSound('incorrect');
    }
  };

  const handleNext = () => {
    if (questionIdx + 1 < TOTAL_QUESTIONS) {
      setQuestionIdx((q) => q + 1);
      generateQuestion();
    } else {
      setIsFinished(true);
      if (score >= 7) {
        playSound('win');
      }
    }
  };

  const handleRestart = () => {
    setScore(0);
    setStreak(0);
    setQuestionIdx(0);
    setIsFinished(false);
    generateQuestion();
  };

  if (!currentWord) return null;

  return (
    <div className="w-full space-y-5">
      {/* Modes Navigation with small scroll arrows */}
      <div className="surface !rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
        <ScrollableRow idPrefix="listening-modes" ariaLabel="Listening Modes" contentClassName="gap-1.5 py-0.5">
          {[
            { id: 'word-meaning', label: 'Audio → Meaning' },
            { id: 'word-hanzi', label: 'Audio → Hanzi' },
            { id: 'word-pinyin', label: 'Audio → Pinyin' },
            { id: 'sentence-fill', label: 'Sentence Listening' },
            { id: 'tone-id', label: 'Tone Ear-Test' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id as ListeningMode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition shrink-0 cursor-pointer ${
                mode === m.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </ScrollableRow>

        <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200/90 px-2.5 py-1 rounded-xl text-xs font-semibold shrink-0 ml-1">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Correct: {score}</span>
        </div>
      </div>

      {!isFinished ? (
        <div className="surface !rounded-[20px] p-6 sm:p-8 space-y-6">
          {/* Header Progress */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>
              Question <strong className="text-slate-900">{questionIdx + 1}</strong> of {TOTAL_QUESTIONS}
            </span>
            <div className="flex items-center gap-2">
              <span>Score: <strong className="text-emerald-700">{score}</strong></span>
              <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${((questionIdx + 1) / TOTAL_QUESTIONS) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Audio Prompt Card */}
          <div className="text-center py-5 bg-slate-50 rounded-2xl border border-slate-200 space-y-4">
            <div className="text-xs font-semibold text-indigo-500">
              {mode === 'sentence-fill' ? 'Listen to the full sentence:' : 'Listen carefully to pronunciation:'}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => handlePlayAudio(false)}
                className="w-16 h-16 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition"
                title="Play Audio"
              >
                <Volume2 className="w-8 h-8" />
              </button>
              <button
                onClick={() => handlePlayAudio(true)}
                className="px-3 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded-xl text-xs font-semibold transition flex items-center gap-1"
                title="Play Slow (0.65x)"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>0.65x Slow</span>
              </button>
            </div>

            {mode === 'sentence-fill' && (
              <div className="text-base font-medium text-slate-800 px-4">
                {currentWord.example.hanzi.replace(currentWord.hanzi, '\u3000＿＿\u3000')}
                {isAnswered ? (
                  <Pinyin zh={currentWord.example.hanzi} py={currentWord.example.pinyin} force className="text-sm font-normal mt-2" />
                ) : (
                  <Pinyin
                    zh={currentWord.example.hanzi.replace(currentWord.hanzi, '＿＿')}
                    py={maskPinyin(currentWord.example.pinyin, currentWord.pinyin) ?? undefined}
                    hint
                    className="text-sm font-normal mt-2"
                  />
                )}
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isToneOptionCorrect = mode === 'tone-id' && opt.startsWith(`Tone ${currentWord.tones[0]}`);
              const isStandardOptionCorrect = opt === correctAnswer;
              const isThisCorrect = mode === 'tone-id' ? isToneOptionCorrect : isStandardOptionCorrect;

              let btnClass = 'bg-slate-50 hover:bg-indigo-50/40 text-slate-800 border-slate-200';
              if (isAnswered) {
                if (isThisCorrect) {
                  btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold answer-right';
                } else if (isSelected) {
                  btnClass = 'bg-rose-50 border-rose-500 text-rose-900 font-semibold answer-wrong';
                } else {
                  btnClass = 'bg-slate-50 text-slate-400 border-slate-200 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(opt)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border text-center text-base font-medium transition shadow-xs flex items-center justify-between ${btnClass}`}
                >
                  <span className="w-full text-center">
                    {opt}
                    {isAnswered && pinyinByHanzi.has(opt) && (
                      <span className="block text-[12.5px] font-normal text-slate-500 mt-0.5">{pinyinByHanzi.get(opt)}</span>
                    )}
                  </span>
                  {isAnswered && isThisCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  )}
                  {isAnswered && isSelected && !isThisCorrect && (
                    <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation on Answered */}
          {isAnswered && (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xl font-semibold text-slate-900 mr-2">{currentWord.hanzi}</span>
                  <span className="text-sm font-medium text-slate-400 mr-2">{currentWord.pinyin}</span>
                  <span className="text-xs text-slate-600">({currentWord.english})</span>
                </div>
                <button
                  onClick={() => speakChinese(currentWord.hanzi, settings.audioSpeed)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-lg"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Listen
                </button>
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Example: {currentWord.example.hanzi} ({currentWord.example.english})
                <Pinyin zh={currentWord.example.hanzi} py={currentWord.example.pinyin} hint className="mt-1 font-normal" />
              </div>

              <button
                onClick={handleNext}
                className="w-full mt-3 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm shadow-xs transition"
              >
                {questionIdx + 1 < TOTAL_QUESTIONS ? 'Next Question →' : 'View Results'}
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Results Screen */
        <div className="bg-white rounded-[20px] p-8 text-center border border-slate-200 shadow-sm max-w-lg mx-auto space-y-6">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100 shadow-xs">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Listening Practice Complete!</h2>
            <p className="text-sm text-slate-500 mt-1">
              You scored <strong className="text-slate-900">{score}</strong> / {TOTAL_QUESTIONS}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="flex justify-between">
              <span>Accuracy:</span>
              <strong className="text-slate-900">{Math.round((score / TOTAL_QUESTIONS) * 100)}%</strong>
            </div>
          </div>

          <button
            onClick={handleRestart}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm shadow-sm transition"
          >
            Practice Again
          </button>
        </div>
      )}
    </div>
  );
};
