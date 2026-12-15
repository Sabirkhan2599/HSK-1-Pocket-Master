import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  RotateCw, 
  Award, 
  Sparkles, 
  Flame, 
  Eye, 
  EyeOff, 
  Volume2 
} from 'lucide-react';
import { HSKWord, AppSettings } from '../types';
import { speakChinese, playSound } from '../utils/audio';
import { ScrollableRow } from './ScrollableRow';

interface ReadingPracticeProps {
  words: HSKWord[];
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
}

export type ReadingMode = 'fill-blank' | 'true-false' | 'dialogue-qa';

export const ReadingPractice: React.FC<ReadingPracticeProps> = ({
  words,
  settings,
  onRewardXP
}) => {
  const [mode, setMode] = useState<ReadingMode>('fill-blank');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [currentWord, setCurrentWord] = useState<HSKWord | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [correctAnswer, setCorrectAnswer] = useState<string>('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showPinyinHint, setShowPinyinHint] = useState(false);
  const [trueFalseData, setTrueFalseData] = useState<{ statement: string; isTrue: boolean }>({ statement: '', isTrue: true });

  const TOTAL_QUESTIONS = 10;

  const generateQuestion = () => {
    if (words.length < 4) return;
    const target = words[Math.floor(Math.random() * words.length)];
    setCurrentWord(target);
    setSelectedOption(null);
    setIsAnswered(false);
    setShowPinyinHint(false);

    const distractors = words
      .filter((w) => w.id !== target.id)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    if (mode === 'fill-blank') {
      setCorrectAnswer(target.hanzi);
      setOptions([target.hanzi, ...distractors.map((d) => d.hanzi)].sort(() => Math.random() - 0.5));
    } else if (mode === 'true-false') {
      const isActuallyTrue = Math.random() > 0.5;
      let statementEn = target.example.english;
      if (!isActuallyTrue) {
        const otherWord = distractors[0];
        statementEn = otherWord.example.english;
      }
      setTrueFalseData({ statement: statementEn, isTrue: isActuallyTrue });
      setCorrectAnswer(isActuallyTrue ? 'True' : 'False');
      setOptions(['True', 'False']);
    } else if (mode === 'dialogue-qa') {
      setCorrectAnswer(target.english);
      setOptions([target.english, ...distractors.map((d) => d.english)].sort(() => Math.random() - 0.5));
    }
  };

  useEffect(() => {
    generateQuestion();
    setScore(0);
    setQuestionIdx(0);
    setIsFinished(false);
  }, [mode]);

  const handleSelect = (opt: string) => {
    if (isAnswered) return;
    setSelectedOption(opt);
    setIsAnswered(true);

    const isCorrect = opt === correctAnswer;
    if (isCorrect) {
      setScore((s) => s + 1);
      playSound('correct');
      onRewardXP(15);
    } else {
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

  if (!currentWord) return null;

  return (
    <div className="w-full space-y-5">
      {/* Mode Selector with small scroll arrows */}
      <div className="surface !rounded-2xl p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-2">
        <ScrollableRow idPrefix="reading-modes" ariaLabel="Reading Modes" contentClassName="gap-1.5 py-0.5">
          {[
            { id: 'fill-blank', label: 'Fill in the Blank' },
            { id: 'true-false', label: 'True / False Reading' },
            { id: 'dialogue-qa', label: 'Sentence Meaning' },
          ].map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id as ReadingMode)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition shrink-0 cursor-pointer ${
                mode === m.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </ScrollableRow>

        <button
          onClick={() => setShowPinyinHint(!showPinyinHint)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition shrink-0 cursor-pointer ${
            showPinyinHint
              ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
              : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {showPinyinHint ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showPinyinHint ? 'Hide Pinyin' : 'Hint'}</span>
        </button>
      </div>

      {!isFinished ? (
        <div className="surface !rounded-[20px] p-6 sm:p-8 space-y-6">
          {/* Header Progress */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>
              Reading <strong className="text-slate-900">{questionIdx + 1}</strong> of {TOTAL_QUESTIONS}
            </span>
            <div className="flex items-center gap-2">
              <span>Score: <strong className="text-emerald-700 font-semibold">{score}</strong></span>
              <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${((questionIdx + 1) / TOTAL_QUESTIONS) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Reading Prompt Box */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4">
            <div className="text-xs font-semibold text-indigo-500">
              {mode === 'fill-blank' && 'Choose the character that completes the sentence:'}
              {mode === 'true-false' && 'Does the English statement match the Chinese sentence?'}
              {mode === 'dialogue-qa' && 'What is the meaning of the highlighted word in this sentence?'}
            </div>

            {/* Chinese Sentence */}
            <div className="text-xl sm:text-2xl font-semibold text-slate-900 leading-relaxed">
              {mode === 'fill-blank' ? (
                (() => {
                  const [before, ...rest] = currentWord.example.hanzi.split(currentWord.hanzi);
                  return (
                    <>
                      {before}
                      <span
                        aria-label="blank"
                        className="inline-block align-baseline mx-1 border-b-[3px] border-indigo-500 rounded-sm"
                        style={{ width: `${Math.max(2, currentWord.hanzi.length) * 1.1}em` }}
                      >
                        &nbsp;
                      </span>
                      {rest.join(currentWord.hanzi)}
                    </>
                  );
                })()
              ) : (
                currentWord.example.hanzi
              )}
            </div>

            {/* Optional Pinyin Hint */}
            {(showPinyinHint || settings.showPinyin) && (
              <div className="text-sm font-medium text-slate-400">
                {mode === 'fill-blank'
                  ? currentWord.example.pinyin.replace(currentWord.pinyin, `[ ${currentWord.pinyin} ]`)
                  : currentWord.example.pinyin}
              </div>
            )}

            {/* True/False Statement prompt */}
            {mode === 'true-false' && (
              <div className="mt-3 pt-3 border-t border-slate-200 text-slate-700 text-sm font-light italic">
                English translation: <span className="font-semibold text-slate-900 not-italic">&quot;{trueFalseData.statement}&quot;</span>
              </div>
            )}

            {mode === 'dialogue-qa' && (
              <div className="text-xs text-slate-500 font-semibold">
                Target Word: <span className="text-base font-semibold text-indigo-600 ml-1">{currentWord.hanzi}</span>
              </div>
            )}
          </div>

          {/* Options Grid */}
          <div className={`grid gap-3 ${mode === 'true-false' ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
            {options.map((opt, idx) => {
              const isSelected = selectedOption === opt;
              const isCorrect = opt === correctAnswer;

              let btnClass = 'bg-slate-50 hover:bg-indigo-50/40 text-slate-800 border-slate-200';
              if (isAnswered) {
                if (isCorrect) {
                  btnClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                } else if (isSelected) {
                  btnClass = 'bg-rose-50 border-rose-500 text-rose-900 font-semibold';
                } else {
                  btnClass = 'bg-slate-50 text-slate-400 border-slate-200 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(opt)}
                  disabled={isAnswered}
                  className={`p-4 rounded-2xl border text-center text-lg font-medium transition shadow-xs flex items-center justify-between ${btnClass}`}
                >
                  <span className="w-full text-center">{opt}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Explanation on Answered */}
          {isAnswered && (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-base font-semibold text-slate-900">{currentWord.example.hanzi}</span>
                </div>
                <button
                  onClick={() => speakChinese(currentWord.example.hanzi, settings.audioSpeed)}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 bg-indigo-50 px-2.5 py-1 rounded-lg"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Pronounce
                </button>
              </div>
              <div className="text-xs text-slate-400 font-mono">{currentWord.example.pinyin}</div>
              <div className="text-xs text-slate-600 font-medium">{currentWord.example.english}</div>

              <button
                onClick={handleNext}
                className="w-full mt-3 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm shadow-xs transition"
              >
                {questionIdx + 1 < TOTAL_QUESTIONS ? 'Next Reading →' : 'View Results'}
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
            <h2 className="text-2xl font-semibold text-slate-900">Reading Session Completed!</h2>
            <p className="text-sm text-slate-500 mt-1">
              You scored <strong className="text-slate-900">{score}</strong> / {TOTAL_QUESTIONS}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="flex justify-between">
              <span>Reading Comprehension:</span>
              <strong className="text-slate-900">{Math.round((score / TOTAL_QUESTIONS) * 100)}%</strong>
            </div>
          </div>

          <button
            onClick={() => {
              setScore(0);
              setQuestionIdx(0);
              setIsFinished(false);
              generateQuestion();
            }}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold text-sm shadow-sm transition"
          >
            Practice Again
          </button>
        </div>
      )}
    </div>
  );
};
