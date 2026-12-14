import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Volume2, 
  VolumeX, 
  Star, 
  Check, 
  BookOpen, 
  Eraser, 
  PenTool, 
  Sparkles, 
  AlertCircle,
  GraduationCap
} from 'lucide-react';
import { HSKWord, WordProgress, LearningStatus, AppSettings } from '../types';
import { getLevelStyle, getWordLevel } from '../data/hskRegistry';
import { speakChinese, playSound } from '../utils/audio';

interface WordModalProps {
  word: HSKWord;
  progress?: WordProgress;
  settings: AppSettings;
  onClose: () => void;
  onUpdateStatus: (wordId: number, status: LearningStatus) => void;
  onToggleFavorite: (wordId: number) => void;
}

export const WordModal: React.FC<WordModalProps> = ({
  word,
  progress,
  settings,
  onClose,
  onUpdateStatus,
  onToggleFavorite
}) => {
  // Close with the Escape key, and stop the page behind from scrolling
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showCanvasGuide, setShowCanvasGuide] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const status = progress?.status || 'new';
  const isFavorite = progress?.isFavorite || false;
  const wordLevel = getWordLevel(word);

  const handleSpeakWord = async (slow: boolean = false) => {
    setIsPlayingAudio(true);
    await speakChinese(word.hanzi, slow ? 0.65 : settings.audioSpeed);
    setIsPlayingAudio(false);
  };

  const handleSpeakSentence = async () => {
    setIsPlayingAudio(true);
    await speakChinese(word.example.hanzi, settings.audioSpeed);
    setIsPlayingAudio(false);
  };

  // Canvas drawing setup
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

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

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    playSound('click');
  };

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 overflow-y-auto"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-[20px] shadow-2xl border border-slate-200/90 w-full max-w-xl max-h-[92vh] flex flex-col overflow-hidden my-auto"
      >
        {/* Header */}
        <div className="bg-slate-50/80 border-b border-slate-200/80 px-4 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-md text-[12px] font-semibold border font-mono ${
              getLevelStyle(wordLevel).badge
            }`}>
              HSK {wordLevel} · #{word.id}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[12px] font-semibold">
              {word.category}
            </span>
            <span className="text-xs text-slate-400 capitalize hidden sm:inline">
              {word.partOfSpeech}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                onToggleFavorite(word.id);
                playSound('click');
              }}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              className={`p-1.5 rounded-xl border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-amber-50 text-amber-500 border-amber-300'
                  : 'bg-white text-slate-400 border-slate-200 hover:text-amber-500'
              }`}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-500' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body - Scrollable */}
        <div className="p-4 sm:p-6 space-y-4 sm:space-y-5 overflow-y-auto">
          {/* Main Word Display + practice canvas */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 bg-slate-50/80 p-4 sm:p-5 rounded-2xl border border-slate-200/80">
            {/* Left: Big Hanzi & Pinyin */}
            <div className="text-center sm:text-left space-y-1 sm:space-y-1.5 flex-1 w-full">
              <div className="text-5xl sm:text-6xl font-semibold text-slate-900 tracking-tight font-hanzi">
                {word.hanzi}
              </div>
              <div className="text-xl sm:text-2xl font-semibold text-indigo-600">
                {word.pinyin}
              </div>
              <div className="text-slate-600 font-medium text-sm sm:text-base">
                {word.english}
              </div>

              {/* Audio Playback Controls */}
              <div className="flex items-center gap-2 pt-2 justify-center sm:justify-start">
                <button
                  onClick={() => handleSpeakWord(false)}
                  disabled={isPlayingAudio}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Normal</span>
                </button>
                <button
                  onClick={() => handleSpeakWord(true)}
                  disabled={isPlayingAudio}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                  <span>0.7x Slow</span>
                </button>
              </div>
            </div>

            {/* Right: character practice grid (not checked) */}
            <div className="flex flex-col items-center">
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 border-2 border-indigo-200/80 bg-white rounded-2xl overflow-hidden shadow-inner">
                {/* Tianzige grid guidelines */}
                <div className="absolute inset-0 pointer-events-none grid grid-cols-2 grid-rows-2">
                  <div className="border-r border-b border-dashed border-indigo-200/60" />
                  <div className="border-b border-dashed border-indigo-200/60" />
                  <div className="border-r border-dashed border-indigo-200/60" />
                  <div />
                </div>

                {/* Guide Character */}
                {showCanvasGuide && (
                  <div className="absolute inset-0 flex items-center justify-center text-5xl sm:text-6xl text-slate-200 font-semibold select-none pointer-events-none font-hanzi">
                    {word.hanzi}
                  </div>
                )}

                {/* Drawing canvas */}
                <canvas
                  ref={canvasRef}
                  width={144}
                  height={144}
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

              <div className="flex items-center gap-2 mt-2">
                <button
                  onClick={clearCanvas}
                  className="flex items-center gap-1 text-[12px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-md transition cursor-pointer"
                >
                  <Eraser className="w-3 h-3" />
                  <span>Clear</span>
                </button>
                <button
                  onClick={() => setShowCanvasGuide(!showCanvasGuide)}
                  className="text-[12px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2 py-0.5 rounded-md transition cursor-pointer"
                >
                  {showCanvasGuide ? 'Hide Guide' : 'Show Guide'}
                </button>
              </div>
            </div>
          </div>

          {/* Example Sentence Card */}
          <div className="bg-slate-50/80 rounded-2xl p-3.5 sm:p-4 border border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-slate-500 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                Example Sentence (例句)
              </span>
              <button
                onClick={handleSpeakSentence}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Play</span>
              </button>
            </div>

            <div className="text-base sm:text-lg font-medium text-slate-900 font-hanzi">
              {word.example.hanzi}
            </div>
            <div className="text-xs font-mono text-indigo-600">
              {word.example.pinyin}
            </div>
            <div className="text-xs font-medium text-slate-600">
              {word.example.english}
            </div>
          </div>

          {/* Usage Tip / Details */}
          {word.usageTip && (
            <div className="bg-amber-50/80 rounded-2xl p-3 sm:p-3.5 border border-amber-200/80 flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-900 leading-relaxed">
                <strong className="font-semibold">Learning Tip:</strong> {word.usageTip}
              </p>
            </div>
          )}

          {/* Learning Status Switcher */}
          <div>
            <label className="block text-[12px] font-semibold text-slate-400 mb-2">
              Learning Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['new', 'learning', 'mastered', 'difficult'] as LearningStatus[]).map((s) => {
                const isSelected = status === s;
                return (
                  <button
                    key={s}
                    onClick={() => {
                      onUpdateStatus(word.id, s);
                      playSound('click');
                    }}
                    className={`py-2 px-2 rounded-xl text-xs font-semibold capitalize transition-all border flex items-center justify-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? s === 'mastered'
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                          : s === 'learning'
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                          : s === 'difficult'
                          ? 'bg-rose-600 text-white border-rose-600 shadow-xs'
                          : 'bg-slate-900 text-white border-slate-900 shadow-xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>{s}</span>
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50/80 border-t border-slate-200/80 px-4 sm:px-6 py-3 sm:py-3.5 flex items-center justify-between text-xs text-slate-500 shrink-0">
          <div>
            Reviewed: <strong className="text-slate-800 font-mono font-semibold">{progress?.reviewCount || 0} times</strong>
          </div>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-semibold transition-colors shadow-xs cursor-pointer"
          >
            Done
          </button>
        </div>
      </motion.div>
    </div>
  );
};
