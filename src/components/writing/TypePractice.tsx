// "Type it": see the meaning, hear the word, type the pinyin or the characters.

import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Eye, Volume2, XCircle } from 'lucide-react';
import type { AppSettings, HSKWord } from '../../types';
import { playSound, speakChinese } from '../../utils/audio';
import { Button, ProgressBar } from '../ui';

const TOTAL = 10;
const TONE_KEYS = ['ā', 'á', 'ǎ', 'à', 'ē', 'é', 'ě', 'è', 'ī', 'í', 'ǐ', 'ì', 'ō', 'ó', 'ǒ', 'ò', 'ū', 'ú', 'ǔ', 'ù', 'ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ'];
const clean = (s: string) => s.toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùüǖǘǚǜ]/g, '');

export const TypePractice: React.FC<{
  words: HSKWord[];
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
}> = ({ words, settings, onRewardXP }) => {
  const [idx, setIdx] = useState(0);
  const [word, setWord] = useState<HSKWord | null>(null);
  const [input, setInput] = useState('');
  const [answered, setAnswered] = useState<null | boolean>(null);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const next = () => {
    if (!words.length) return;
    setWord(words[Math.floor(Math.random() * words.length)]);
    setInput('');
    setAnswered(null);
    setHint(false);
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setFinished(false);
    next();
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(restart, [words]);

  if (!word) return null;

  const check = () => {
    if (answered !== null || !input.trim()) return;
    const ok = input.trim() === word.hanzi || clean(input) === clean(word.pinyin);
    setAnswered(ok);
    if (ok) {
      setScore((s) => s + 1);
      playSound('correct');
      onRewardXP(20);
    } else {
      playSound('incorrect');
    }
  };

  const advance = () => {
    if (idx + 1 < TOTAL) {
      setIdx(idx + 1);
      next();
    } else {
      setFinished(true);
      if (score >= 7) playSound('win');
    }
  };

  if (finished) {
    return (
      <div className="surface max-w-lg mx-auto p-6 sm:p-8 text-center">
        <div className="text-[13px] font-semibold text-indigo-700">Round complete</div>
        <h2 className="text-[28px] font-bold text-slate-900 mt-1">
          {score} / {TOTAL}
        </h2>
        <p className="text-sm text-slate-500 mt-1">{score >= 8 ? 'Great typing.' : 'Keep going, it gets easier.'}</p>
        <Button size="lg" className="mt-6 w-full sm:w-auto" onClick={restart}>
          Practice again
        </Button>
      </div>
    );
  }

  return (
    <div className="surface max-w-2xl mx-auto p-5 sm:p-7 space-y-5">
      <div className="flex items-center justify-between text-[12.5px] font-semibold text-slate-500">
        <span>
          Word {idx + 1} of {TOTAL}
        </span>
        <span>
          Score <strong className="text-emerald-700">{score}</strong>
        </span>
      </div>
      <ProgressBar value={idx + 1} max={TOTAL} />

      <div className="text-center py-3">
        <div className="text-[12.5px] font-semibold text-slate-500">Type the Chinese for</div>
        <div className="text-2xl sm:text-[28px] font-bold text-slate-900 mt-1">{word.english}</div>
        <div className="mt-3 flex justify-center gap-2">
          <Button variant="secondary" onClick={() => speakChinese(word.hanzi, settings.audioSpeed)}>
            <Volume2 className="w-4 h-4" /> Hear it
          </Button>
          {!hint && answered === null && (
            <Button variant="ghost" onClick={() => setHint(true)}>
              <Eye className="w-4 h-4" /> Hint
            </Button>
          )}
        </div>
        {hint && answered === null && <div className="mt-3 text-[15px] font-semibold text-indigo-700">{word.pinyin}</div>}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          aria-label="Your answer"
          placeholder="Pinyin with tones, or characters"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (answered === null ? check() : advance())}
          disabled={answered !== null}
          autoComplete="off"
          autoCapitalize="off"
          className="flex-1 min-w-0 h-12 px-4 rounded-2xl bg-white border border-slate-200 text-base focus:outline-none focus:border-indigo-400"
        />
        {answered === null && (
          <Button className="h-12" onClick={check} disabled={!input.trim()}>
            Check
          </Button>
        )}
      </div>

      {answered === null && (
        <div className="flex flex-wrap gap-1.5 justify-center">
          {TONE_KEYS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setInput((v) => v + t)}
              className="w-9 h-9 rounded-xl bg-white border border-slate-200 text-slate-800 text-[15px] font-semibold hover:border-indigo-300 hover:bg-indigo-50 transition-colors"
            >
              {t}
            </button>
          ))}
        </div>
      )}

      {answered !== null && (
        <div
          className={`rounded-2xl border p-4 ${answered ? 'border-emerald-200 bg-emerald-50 answer-right' : 'border-rose-200 bg-rose-50 answer-wrong'}`}
        >
          <div className="flex items-center gap-2 font-bold text-[15px]">
            {answered ? <CheckCircle2 className="w-5 h-5 text-emerald-600" /> : <XCircle className="w-5 h-5 text-rose-600" />}
            <span className={answered ? 'text-emerald-800' : 'text-rose-800'}>{answered ? 'Correct' : 'The answer'}</span>
          </div>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-hanzi text-[32px] text-slate-900">{word.hanzi}</span>
            <span className="text-[16px] font-semibold text-indigo-700">{word.pinyin}</span>
          </div>
          <Button className="w-full mt-3" onClick={advance}>
            {idx + 1 < TOTAL ? 'Next word' : 'See results'} <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      )}
    </div>
  );
};

export default TypePractice;
