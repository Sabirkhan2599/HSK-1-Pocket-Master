// The writing step of the daily session: a few characters from today's words,
// written with the same Watch, Trace, Write steps as Practice > Writing.

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import type { AppSettings, HSKLevel, HSKWord, WordProgress } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { charactersOf, charsWrittenToday, dailyWritingTarget, isMastered, loadWritingRecords, pickDailyWriting, WritingItem } from '../../utils/strokes';
import { Button, ProgressBar } from '../ui';
import { StrokePractice, WritingResult } from './StrokePractice';

export const DailyWriting: React.FC<{
  words: HSKWord[];
  level: HSKLevel;
  progressMap: Record<number, WordProgress>;
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
  onExit: () => void;
}> = ({ words, level, progressMap, settings, onRewardXP, onExit }) => {
  // Fixed when the step opens, so the list doesn't change while writing.
  const [items] = useState<WritingItem[]>(() => {
    const records = loadWritingRecords();
    const left = Math.max(0, dailyWritingTarget(settings) - charsWrittenToday(records).length);
    return pickDailyWriting(words, progressMap, records, left);
  });
  const [results, setResults] = useState<WritingResult[] | null>(items.length ? null : []);

  const done = results !== null;
  const records = done ? loadWritingRecords() : {};
  const levelChars = done ? charactersOf(words) : [];
  const learned = levelChars.filter((c) => isMastered(records[c])).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-10">
      <div className="flex items-center gap-3 h-14 sm:h-16">
        <button
          type="button"
          onClick={onExit}
          aria-label="Close writing"
          className="w-10 h-10 -ml-2 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="min-w-0">
          <div className="text-[15px] font-bold text-slate-900 leading-tight">Today&apos;s writing</div>
          <div className="text-[12.5px] text-slate-500">
            {done ? 'Finished' : `${items.reduce((n, it) => n + it.chars.length, 0)} characters from your words`}
          </div>
        </div>
      </div>

      {!done ? (
        <StrokePractice
          words={words}
          level={level}
          settings={settings}
          onRewardXP={onRewardXP}
          items={items}
          onDone={setResults}
        />
      ) : (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="surface max-w-xl mx-auto mt-4 p-6 sm:p-8 text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-4">
            <Check className="w-7 h-7" strokeWidth={2.5} />
          </div>
          <h2 className="text-[24px] font-bold tracking-tight text-slate-900">
            {results.length ? 'Today’s session is complete' : 'Writing is done for today'}
          </h2>
          <p className="text-[15px] text-slate-500 mt-2">
            {results.length
              ? `You wrote ${results.length} character${results.length === 1 ? '' : 's'} from memory. ${
                  results.every((r) => r.mistakes === 0) ? 'All of them perfectly.' : 'Ones with mistakes will come back.'
                }`
              : 'You have already written today’s characters. More practice is in Practice → Writing.'}
          </p>
          {results.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2.5 mt-6">
              {results.map((r, i) => (
                <div
                  key={`${r.char}-${i}`}
                  className={`w-[68px] rounded-2xl border py-2.5 ${
                    r.mistakes === 0 ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="font-hanzi text-[30px] leading-none text-slate-900">{r.char}</div>
                  <div className={`text-[11.5px] font-semibold mt-1.5 ${r.mistakes === 0 ? 'text-emerald-700' : 'text-slate-500'}`}>
                    {r.mistakes === 0 ? 'Perfect' : `${r.mistakes} miss${r.mistakes === 1 ? '' : 'es'}`}
                  </div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-6 text-[13px] text-slate-500">
            <strong className="text-slate-900">{learned}</strong> of {levelChars.length} {getLevelConfig(level).name} characters learned
          </div>
          <ProgressBar value={learned} max={levelChars.length} className="mt-2 max-w-xs mx-auto" />
          <Button size="lg" className="mt-7 w-full sm:w-auto" onClick={onExit}>
            Back to Today
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default DailyWriting;
