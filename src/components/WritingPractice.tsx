import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PenTool, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  Eraser, 
  RotateCw, 
  Award, 
  Sparkles, 
  Keyboard, 
  Eye, 
  EyeOff 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { HSKWord, AppSettings } from '../types';
import { speakChinese, playSound } from '../utils/audio';

interface WritingPracticeProps {
  words: HSKWord[];
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
}

export const WritingPractice: React.FC<WritingPracticeProps> = ({
  words,
  settings,
  onRewardXP
}) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [currentWord, setCurrentWord] = useState<HSKWord | null>(null);
  const [inputPinyin, setInputPinyin] = useState('');
  const [inputHanzi, setInputHanzi] = useState('');
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [drawingMode, setDrawingMode] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showCanvasGuide, setShowCanvasGuide] = useState(true);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const TOTAL_QUESTIONS = 10;

  const generateQuestion = () => {
    if (words.length === 0) return;
    const target = words[Math.floor(Math.random() * words.length)];
    setCurrentWord(target);
    setInputPinyin('');
    setInputHanzi('');
    setIsAnswered(false);
    setIsCorrect(false);
    setShowHint(false);

    // Clear canvas if in drawing mode
    setTimeout(() => {
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }, 50);
  };

  useEffect(() => {
    generateQuestion();
    setScore(0);
    setQuestionIdx(0);
    setIsFinished(false);
  }, []);

  // Canvas drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, [drawingMode]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    playSound('click');
  };

  const handleCheckAnswer = () => {
    if (!currentWord || isAnswered) return;

    // Normalize comparison
    const targetHanzi = currentWord.hanzi.trim();
    const targetPinyin = currentWord.pinyin.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùüǖǘǚǜ]/g, '');
    const userPinyin = inputPinyin.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùüǖǘǚǜ]/g, '');

    const hanziMatched = inputHanzi.trim() === targetHanzi;
    const pinyinMatched = userPinyin === targetPinyin;
    const ok = hanziMatched || pinyinMatched;

    setIsCorrect(ok);
    setIsAnswered(true);

    if (ok) {
      setScore((s) => s + 1);
      playSound('correct');
      onRewardXP(20);
    } else {
      playSound('incorrect');
    }
  };

  const handleInsertTone = (char: string) => {
    setInputPinyin((prev) => prev + char);
  };

  const handleNext = () => {
    if (questionIdx + 1 < TOTAL_QUESTIONS) {
      setQuestionIdx((q) => q + 1);
      generateQuestion();
    } else {
      setIsFinished(true);
      if (score >= 7) {
        confetti({ particleCount: 70, spread: 60 });
        playSound('win');
      }
    }
  };

  if (!currentWord) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Mode Switcher */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDrawingMode(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
              !drawingMode ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>Type Pinyin / Character</span>
          </button>
          <button
            onClick={() => setDrawingMode(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition ${
              drawingMode ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <PenTool className="w-3.5 h-3.5" />
            <span>Practice canvas</span>
          </button>
        </div>

        <button
          onClick={() => setShowHint(!showHint)}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
            showHint ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
          }`}
        >
          {showHint ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
        </button>
      </div>

      {!isFinished ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {/* Header Progress */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>
              Writing <strong className="text-slate-900">{questionIdx + 1}</strong> of {TOTAL_QUESTIONS}
            </span>
            <div className="flex items-center gap-2">
              <span>Score: <strong className="text-emerald-700 font-bold">{score}</strong></span>
              <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${((questionIdx + 1) / TOTAL_QUESTIONS) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Prompt Card */}
          <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center space-y-3">
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-500">
              Write or Type the Chinese Word for:
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-slate-900">
              {currentWord.english}
            </div>

            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => speakChinese(currentWord.hanzi, settings.audioSpeed)}
                className="px-3 py-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-xs font-semibold flex items-center gap-1 transition border border-indigo-100"
              >
                <Volume2 className="w-4 h-4" />
                <span>Hear Audio</span>
              </button>
            </div>

            {showHint && (
              <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-xs text-amber-900 font-medium animate-in fade-in">
                Pinyin: <strong className="text-indigo-700">{currentWord.pinyin}</strong> · Category: {currentWord.category}
              </div>
            )}
          </div>

          {/* Input Area */}
          {!drawingMode ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Enter Pinyin with tone marks or Chinese character:
                </label>
                <div className="flex gap-2">
                  <input
                    id="input-writing-pinyin"
                    type="text"
                    placeholder={`e.g. ${currentWord.pinyin.split(' ')[0]} or ${currentWord.hanzi}`}
                    value={inputPinyin}
                    onChange={(e) => setInputPinyin(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !isAnswered) handleCheckAnswer();
                    }}
                    disabled={isAnswered}
                    className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-base font-medium focus:outline-hidden focus:border-indigo-500 focus:bg-white"
                  />
                  {!isAnswered && (
                    <button
                      onClick={handleCheckAnswer}
                      className="px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-xs transition"
                    >
                      Check
                    </button>
                  )}
                </div>
              </div>

              {/* Tone Shortcut Keyboard */}
              {!isAnswered && (
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-2">
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    Tone mark shortcuts (Click to insert):
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['ā', 'á', 'ǎ', 'à', 'ē', 'é', 'ě', 'è', 'ī', 'í', 'ǐ', 'ì', 'ō', 'ó', 'ǒ', 'ò', 'ū', 'ú', 'ǔ', 'ù', 'ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ'].map(
                      (toneChar) => (
                        <button
                          key={toneChar}
                          onClick={() => handleInsertTone(toneChar)}
                          className="w-8 h-8 rounded-lg bg-white border border-slate-200 hover:border-indigo-400 text-slate-800 text-sm font-semibold hover:bg-indigo-50 transition"
                        >
                          {toneChar}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Free drawing canvas (strokes are not checked yet) */
            <div className="flex flex-col items-center space-y-3">
              <div className="relative w-64 h-64 border-2 border-indigo-200 bg-white rounded-2xl overflow-hidden shadow-inner">
                {/* Tianzige grid */}
                <div className="absolute inset-0 pointer-events-none grid grid-cols-2 grid-rows-2">
                  <div className="border-r border-b border-dashed border-indigo-100" />
                  <div className="border-b border-dashed border-indigo-100" />
                  <div className="border-r border-dashed border-indigo-100" />
                  <div />
                </div>

                {showCanvasGuide && (
                  <div className="absolute inset-0 flex items-center justify-center text-8xl text-slate-200 font-bold select-none pointer-events-none">
                    {currentWord.hanzi}
                  </div>
                )}

                <canvas
                  ref={canvasRef}
                  width={256}
                  height={256}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="w-full h-full cursor-crosshair touch-none relative z-10"
                />
              </div>
              <p className="text-[11px] text-slate-500 text-center max-w-64">
                Stroke order is not checked yet. Draw the character, then compare it with the guide.
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span>Clear Canvas</span>
                </button>
                <button
                  onClick={() => setShowCanvasGuide(!showCanvasGuide)}
                  className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl transition"
                >
                  {showCanvasGuide ? 'Hide Guide' : 'Show Guide'}
                </button>
                {!isAnswered && (
                  <button
                    onClick={() => {
                      setIsCorrect(true);
                      setIsAnswered(true);
                      setScore((s) => s + 1);
                      playSound('correct');
                      onRewardXP(20);
                    }}
                    className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition"
                  >
                    I Drew It! (✓)
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Feedback & Answer Revelation */}
          {isAnswered && (
            <div
              className={`p-4 rounded-2xl border space-y-3 animate-in fade-in ${
                isCorrect ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-600" />
                  )}
                  <span className={`font-bold text-base ${isCorrect ? 'text-emerald-900' : 'text-rose-900'}`}>
                    {isCorrect ? 'Correct!' : 'Review Answer:'}
                  </span>
                </div>
                <button
                  onClick={() => speakChinese(currentWord.hanzi, settings.audioSpeed)}
                  className="text-xs font-semibold text-indigo-600 flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-indigo-200"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Pronounce
                </button>
              </div>

              <div className="bg-white p-3 rounded-xl border border-slate-200 flex items-center justify-around">
                <div className="text-center">
                  <span className="text-xs font-bold text-slate-400 block uppercase">Hanzi</span>
                  <span className="text-3xl font-bold text-slate-900">{currentWord.hanzi}</span>
                </div>
                <div className="text-center">
                  <span className="text-xs font-bold text-slate-400 block uppercase">Pinyin</span>
                  <span className="text-lg font-bold text-indigo-600">{currentWord.pinyin}</span>
                </div>
                <div className="text-center">
                  <span className="text-xs font-bold text-slate-400 block uppercase">Meaning</span>
                  <span className="text-sm font-semibold text-slate-700">{currentWord.english}</span>
                </div>
              </div>

              <button
                onClick={handleNext}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-xs transition"
              >
                {questionIdx + 1 < TOTAL_QUESTIONS ? 'Next Word →' : 'View Results'}
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Results Screen */
        <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 shadow-lg max-w-lg mx-auto space-y-6">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100 shadow-xs">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Writing Session Completed!</h2>
            <p className="text-sm text-slate-500 mt-1">
              You scored <strong className="text-slate-900">{score}</strong> / {TOTAL_QUESTIONS}
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-600 space-y-1">
            <div className="flex justify-between">
              <span>Writing Accuracy:</span>
              <strong className="text-slate-900">{Math.round((score / TOTAL_QUESTIONS) * 100)}%</strong>
            </div>
            <div className="flex justify-between">
              <span>Earned XP:</span>
              <strong className="text-emerald-700 font-bold">+{score * 20} XP</strong>
            </div>
          </div>

          <button
            onClick={() => {
              setScore(0);
              setQuestionIdx(0);
              setIsFinished(false);
              generateQuestion();
            }}
            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-md transition"
          >
            Practice Again
          </button>
        </div>
      )}
    </div>
  );
};
