import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  CheckCircle2, 
  RotateCw, 
  Award, 
  Sparkles, 
  AlertCircle,
  TrendingUp,
  VolumeX
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { HSKWord, AppSettings } from '../types';
import { speakChinese, playSound, createSpeechRecognizer, calculateSimilarity } from '../utils/audio';

interface SpeakingPracticeProps {
  words: HSKWord[];
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
}

export const SpeakingPractice: React.FC<SpeakingPracticeProps> = ({
  words,
  settings,
  onRewardXP
}) => {
  const [questionIdx, setQuestionIdx] = useState(0);
  const [currentWord, setCurrentWord] = useState<HSKWord | null>(null);
  const [isSentenceMode, setIsSentenceMode] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [spokenTranscript, setSpokenTranscript] = useState('');
  const [accuracyScore, setAccuracyScore] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const recognitionRef = useRef<unknown>(null);
  const TOTAL_QUESTIONS = 10;

  const generateQuestion = () => {
    if (words.length === 0) return;
    const target = words[Math.floor(Math.random() * words.length)];
    setCurrentWord(target);
    setSpokenTranscript('');
    setAccuracyScore(null);
    setErrorMessage(null);
  };

  useEffect(() => {
    generateQuestion();
    setScore(0);
    setQuestionIdx(0);
    setIsFinished(false);

    // Check speech support
    const windowObj = window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown };
    if (!windowObj.SpeechRecognition && !windowObj.webkitSpeechRecognition) {
      setSpeechSupported(false);
    }
  }, []);

  const handleStartSpeaking = () => {
    if (!currentWord) return;
    setErrorMessage(null);
    setSpokenTranscript('');
    setAccuracyScore(null);

    const recognizer = createSpeechRecognizer(
      (result) => {
        setSpokenTranscript(result.transcript);
        const targetText = isSentenceMode ? currentWord.example.hanzi : currentWord.hanzi;
        const sim = calculateSimilarity(result.transcript, targetText);
        setAccuracyScore(sim);

        if (sim >= 70) {
          playSound('correct');
          setScore((s) => s + 1);
          onRewardXP(20);
        } else {
          playSound('incorrect');
        }
      },
      (err) => {
        console.warn('Speech err:', err);
        if (err === 'not-allowed') {
          setErrorMessage('Microphone permission denied. Please allow the microphone in your browser.');
        } else if (err === 'network' || err === 'service-not-allowed') {
          // Chrome sends speech to an online Google service, which is blocked in mainland China.
          setErrorMessage(
            "Your browser's speech service could not be reached (this often happens in mainland China). Say the word aloud and mark it yourself."
          );
          setSpeechSupported(false);
        } else {
          setErrorMessage('Could not hear clearly. Please speak closer to the microphone.');
        }
      },
      () => {
        setIsListening(false);
      }
    );

    if (!recognizer) {
      setSpeechSupported(false);
      return;
    }

    recognitionRef.current = recognizer;
    try {
      (recognizer as { start: () => void }).start();
      setIsListening(true);
      playSound('click');
    } catch {
      setIsListening(false);
    }
  };

  const handleStopSpeaking = () => {
    if (recognitionRef.current) {
      try {
        (recognitionRef.current as { stop: () => void }).stop();
      } catch {
        // Ignore
      }
      setIsListening(false);
    }
  };

  // Manual self-rating fallback if speech API is unavailable
  const handleManualPass = () => {
    setAccuracyScore(100);
    playSound('correct');
    setScore((s) => s + 1);
    onRewardXP(15);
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

  const targetText = isSentenceMode ? currentWord.example.hanzi : currentWord.hanzi;
  const targetPinyin = isSentenceMode ? currentWord.example.pinyin : currentWord.pinyin;
  const targetEnglish = isSentenceMode ? currentWord.example.english : currentWord.english;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Mode Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setIsSentenceMode(false);
              setSpokenTranscript('');
              setAccuracyScore(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
              !isSentenceMode ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Word Speaking (单个词语)
          </button>
          <button
            onClick={() => {
              setIsSentenceMode(true);
              setSpokenTranscript('');
              setAccuracyScore(null);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition ${
              isSentenceMode ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Full Sentence Speaking (完整句子)
          </button>
        </div>

        <button
          onClick={() => speakChinese(targetText, settings.audioSpeed)}
          className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl transition border border-indigo-100"
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Reference Audio</span>
        </button>
      </div>

      {!isFinished ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {/* Header Progress */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
            <span>
              Speaking <strong className="text-slate-900">{questionIdx + 1}</strong> of {TOTAL_QUESTIONS}
            </span>
            <div className="flex items-center gap-2">
              <span>Passed: <strong className="text-emerald-700 font-bold">{score}</strong></span>
              <div className="w-24 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${((questionIdx + 1) / TOTAL_QUESTIONS) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* Prompt Card */}
          <div className="bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4">
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-500">
              Read out loud in Mandarin Chinese:
            </div>

            <div className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-wide">
              {targetText}
            </div>

            <div className="text-xl sm:text-2xl font-medium text-slate-400 font-mono">
              {targetPinyin}
            </div>

            <div className="text-sm font-medium text-slate-600">
              {targetEnglish}
            </div>

            {/* Model Audio Player */}
            <div className="pt-2">
              <button
                onClick={() => speakChinese(targetText, 0.75)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition border border-slate-200 shadow-2xs"
              >
                <Volume2 className="w-4 h-4 text-indigo-600" />
                <span>Listen at normal speed</span>
              </button>
            </div>
          </div>

          {/* Speech Recording Button */}
          <div className="text-center space-y-4">
            {!isListening ? (
              <button
                onClick={handleStartSpeaking}
                className="w-20 h-20 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center mx-auto shadow-lg hover:scale-105 active:scale-95 transition"
                title="Tap to speak"
              >
                <Mic className="w-8 h-8" />
              </button>
            ) : (
              <button
                onClick={handleStopSpeaking}
                className="w-20 h-20 rounded-full bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center mx-auto shadow-lg animate-pulse"
                title="Recording... Tap to stop"
              >
                <MicOff className="w-8 h-8" />
              </button>
            )}

            <p className="text-xs font-semibold text-slate-500">
              {isListening ? 'Listening to your pronunciation...' : 'Tap the microphone and speak clearly in Chinese'}
            </p>

            {errorMessage && (
              <div className="bg-rose-50 text-rose-800 border border-rose-200 rounded-xl p-3 text-xs flex items-center justify-center gap-1.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}
          </div>

          {/* Result / Transcript Feedback */}
          {spokenTranscript && (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-3 animate-in fade-in">
              <div className="text-xs font-bold uppercase text-slate-400">What we heard:</div>
              <div className="text-lg font-bold text-slate-900">&quot;{spokenTranscript}&quot;</div>

              {accuracyScore !== null && (
                <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-bold text-slate-700">Characters recognised:</span>
                  </div>
                  <span
                    className={`text-base font-bold px-3 py-0.5 rounded-full ${
                      accuracyScore >= 70
                        ? 'bg-emerald-100 text-emerald-800'
                        : accuracyScore >= 40
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {accuracyScore}%
                  </span>
                </div>
              )}
              <p className="text-[11px] text-slate-500">
                This compares the characters your browser&apos;s speech recogniser heard with the target. It
                cannot judge your tones yet.
              </p>
            </div>
          )}

          {/* Fallback / Manual Pass & Next */}
          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            {!speechSupported && (
              <button
                onClick={handleManualPass}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl font-bold text-xs transition"
              >
                Speech check unavailable: I said it (✓)
              </button>
            )}

            {(accuracyScore !== null || !speechSupported) && (
              <button
                onClick={handleNext}
                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-xs transition"
              >
                {questionIdx + 1 < TOTAL_QUESTIONS ? 'Next Speaking Word →' : 'View Results'}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Results Screen */
        <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 shadow-lg max-w-lg mx-auto space-y-6">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto border border-indigo-100 shadow-xs">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Speaking Session Completed!</h2>
            <p className="text-sm text-slate-500 mt-1">
              You mastered <strong className="text-slate-900">{score}</strong> / {TOTAL_QUESTIONS} spoken phrases.
            </p>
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
