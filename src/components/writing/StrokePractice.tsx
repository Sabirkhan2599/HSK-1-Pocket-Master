// Stroke-order practice: for each character of a word, the learner
//   1. watches the strokes appear in order,
//   2. traces over a faint outline (a hint appears after one miss),
//   3. writes it from memory on an empty grid.
// Every stroke is checked as it is drawn, so mistakes show at once.

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Footprints, Lightbulb, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { AppSettings, HSKLevel, HSKWord } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { haptic, playSound, speakChinese } from '../../utils/audio';
import {
  CharRecord,
  charactersOf,
  isMastered,
  loadWritingRecords,
  pickWritingWords,
  preloadStrokes,
  recordWriting,
  writableChars,
  WritingItem
} from '../../utils/strokes';
import { Button, ProgressBar } from '../ui';
import { StrokeWriter, StrokeWriterHandle, WriterMode } from './StrokeWriter';

const ROUND_SIZE = 5;

const STAGES: Array<{ id: WriterMode; label: string; help: string }> = [
  { id: 'watch', label: 'Watch', help: 'See the strokes in order.' },
  { id: 'trace', label: 'Trace', help: 'Draw over the grey shape, stroke by stroke.' },
  { id: 'write', label: 'Write', help: 'Now from memory, on an empty grid.' }
];

export interface WritingResult {
  char: string;
  mistakes: number;
}
type Result = WritingResult;

const toItems = (words: HSKWord[]): WritingItem[] => words.map((word) => ({ word, chars: writableChars(word.hanzi) }));

export const StrokePractice: React.FC<{
  /** All words of the level (for the "characters learned" count and for picking rounds). */
  words: HSKWord[];
  level: HSKLevel;
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
  /** A fixed set to write (the daily session). Without it, rounds of 5 words are picked. */
  items?: WritingItem[];
  /** Called when a fixed set is finished, instead of showing the round summary. */
  onDone?: (results: WritingResult[]) => void;
}> = ({ words, level, settings, onRewardXP, items, onDone }) => {
  const [records, setRecords] = useState<Record<string, CharRecord>>(() => loadWritingRecords());
  const newRound = useCallback(
    () => items ?? toItems(pickWritingWords(words, loadWritingRecords(), ROUND_SIZE)),
    [items, words]
  );
  const [round, setRound] = useState<WritingItem[]>(newRound);
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [stage, setStage] = useState<WriterMode>('watch');
  const [strokes, setStrokes] = useState(0);
  const [done, setDone] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState<number | null>(null);
  const [shaking, setShaking] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [results, setResults] = useState<Result[]>([]);
  const [roundOver, setRoundOver] = useState(false);
  const writer = useRef<StrokeWriterHandle>(null);

  useEffect(() => preloadStrokes(level), [level]);

  // New level: new round.
  useEffect(() => {
    setRound(newRound());
    setWordIdx(0);
    setCharIdx(0);
    setStage('watch');
    setResults([]);
    setRoundOver(false);
  }, [newRound]);

  const word = round[wordIdx]?.word;
  const chars = round[wordIdx]?.chars ?? [];
  const wordChars = useMemo(() => (word ? writableChars(word.hanzi) : []), [word]);
  const char = chars[charIdx];

  const levelChars = useMemo(() => charactersOf(words), [words]);
  const masteredCount = levelChars.filter((c) => isMastered(records[c])).length;

  // Reset the per-stage counters whenever the character or stage changes.
  useEffect(() => {
    setDone(0);
    setMistakes(0);
    setFinished(null);
  }, [char, stage, wordIdx, attempt]);

  // Say the word when it first appears.
  useEffect(() => {
    if (word && charIdx === 0 && stage === 'watch') speakChinese(word.hanzi, settings.audioSpeed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word?.id]);

  const onMistake = useCallback(() => {
    setMistakes((m) => m + 1);
    setShaking(true);
    window.setTimeout(() => setShaking(false), 420);
    haptic('incorrect');
  }, []);

  const onStroke = useCallback(
    (n: number) => {
      setDone(n);
      if (stage !== 'watch') haptic('tap');
    },
    [stage]
  );

  const onComplete = useCallback(
    (total: number) => {
      setFinished(total);
      if (stage === 'trace') {
        playSound('click');
        // Straight on to writing from memory.
        window.setTimeout(() => setStage('write'), 900);
        return;
      }
      if (stage === 'write' && char) {
        playSound(total === 0 ? 'correct' : 'flip');
        setRecords(recordWriting(char, total));
        setResults((r) => [...r, { char, mistakes: total }]);
        onRewardXP(total === 0 ? 15 : 8);
      }
    },
    [stage, char, onRewardXP]
  );

  const nextCharacter = () => {
    if (charIdx + 1 < chars.length) {
      setCharIdx(charIdx + 1);
      setStage('watch');
      return;
    }
    if (wordIdx + 1 < round.length) {
      setWordIdx(wordIdx + 1);
      setCharIdx(0);
      setStage('watch');
      return;
    }
    playSound('win');
    if (onDone) onDone(results);
    else setRoundOver(true);
  };

  const startNewRound = () => {
    setRound(newRound());
    setWordIdx(0);
    setCharIdx(0);
    setStage('watch');
    setResults([]);
    setRoundOver(false);
  };

  if (!word || !char) {
    return <div className="surface p-8 text-center text-sm text-slate-500">No words to write at this level yet.</div>;
  }

  if (roundOver) {
    const perfect = results.filter((r) => r.mistakes === 0).length;
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="surface max-w-xl mx-auto p-6 sm:p-8 text-center"
      >
        <div className="text-[13px] font-semibold text-indigo-700">Round complete</div>
        <h2 className="text-2xl sm:text-[28px] font-bold text-slate-900 mt-1">
          {perfect === results.length ? 'Every character perfect' : `${perfect} of ${results.length} written perfectly`}
        </h2>
        <p className="text-sm text-slate-500 mt-1.5">Characters you write without a mistake count as learned.</p>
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
        <div className="mt-6 text-[13px] text-slate-500">
          <strong className="text-slate-900">{masteredCount}</strong> of {levelChars.length} {getLevelConfig(level).name} characters learned
        </div>
        <ProgressBar value={masteredCount} max={levelChars.length} className="mt-2 max-w-xs mx-auto" />
        <Button size="lg" className="mt-7 w-full sm:w-auto" onClick={startNewRound}>
          Next 5 words <ArrowRight className="w-4 h-4" />
        </Button>
      </motion.div>
    );
  }

  const stageIndex = STAGES.findIndex((s) => s.id === stage);
  const totalChars = round.reduce((n, it) => n + it.chars.length, 0);
  const charsBefore = round.slice(0, wordIdx).reduce((n, it) => n + it.chars.length, 0) + charIdx;
  const hideAnswer = stage === 'write' && finished === null;

  let status: React.ReactNode;
  if (stage === 'watch') {
    status = strokes ? (
      <>
        <strong className="text-slate-900">{strokes}</strong> strokes{done > 0 ? ` · showing ${done} of ${strokes}` : ''}
      </>
    ) : (
      'Loading strokes…'
    );
  } else if (finished !== null) {
    status =
      stage === 'trace' ? (
        <span className="text-emerald-700 font-semibold">Well traced. Now from memory…</span>
      ) : finished === 0 ? (
        <span className="text-emerald-700 font-semibold">Perfect, no mistakes</span>
      ) : (
        <span className="text-slate-700 font-semibold">
          Done with {finished} mistake{finished === 1 ? '' : 's'}. Try it once more to make it stick.
        </span>
      );
  } else {
    status = (
      <>
        Stroke <strong className="text-slate-900">{Math.min(done + 1, strokes || 1)}</strong> of {strokes || '…'}
        {mistakes > 0 && <span className="text-rose-700"> · {mistakes} miss{mistakes === 1 ? '' : 'es'}</span>}
      </>
    );
  }

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-4 lg:gap-6 items-start">
      {/* The word being written */}
      <section className="surface p-4 sm:p-6 relative overflow-hidden">
        <div className="flex items-center justify-between gap-3 text-[12.5px] font-semibold text-slate-500">
          <span>
            Character {charsBefore + 1} of {totalChars}
          </span>
          <span>
            {masteredCount} / {levelChars.length} characters learned
          </span>
        </div>
        <ProgressBar value={charsBefore} max={totalChars} className="mt-2" />

        <div className="mt-4 lg:mt-6 flex items-center lg:items-end gap-3">
          <div className="flex gap-1.5" aria-label={hideAnswer ? 'Hidden until you write it' : word.hanzi}>
            {wordChars.map((c, i) => {
              const active = c === char;
              const pos = chars.indexOf(c);
              const done = pos >= 0 && pos < charIdx;
              const hidden = active && hideAnswer;
              return (
                <span
                  key={`${c}-${i}`}
                  className={`font-hanzi w-[52px] h-[52px] lg:w-[72px] lg:h-[72px] rounded-2xl flex items-center justify-center text-[34px] lg:text-[48px] leading-none transition-colors ${
                    active
                      ? 'bg-[var(--soft-red)] text-indigo-700 ring-1 ring-indigo-200'
                      : done
                        ? 'text-slate-900'
                        : 'text-slate-400'
                  }`}
                >
                  {hidden ? <span className="text-[22px] font-sans font-bold text-indigo-300">?</span> : c}
                </span>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => speakChinese(word.hanzi, settings.audioSpeed)}
            className="ml-auto w-11 h-11 shrink-0 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-[0_6px_16px_-8px_rgb(168_69_44/0.7)] active:scale-95 transition-transform"
            aria-label="Hear the word"
          >
            <Volume2 className="w-5 h-5" />
          </button>
        </div>
        <div className="mt-2 lg:mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="text-[16px] lg:text-[17px] font-semibold text-indigo-700">{word.pinyin}</span>
          <span className="text-[14.5px] lg:text-[15px] text-slate-700">{word.english}</span>
        </div>

        <div className="hidden lg:block mt-6 pt-5 border-t border-slate-200/70">
          <div className="text-[12px] font-semibold text-slate-500 mb-2">How it works</div>
          <ol className="space-y-2">
            {STAGES.map((s, i) => (
              <li key={s.id} className={`flex gap-3 text-[13.5px] ${i === stageIndex ? 'text-slate-900' : 'text-slate-500'}`}>
                <span
                  className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[12px] font-bold ${
                    i < stageIndex ? 'bg-emerald-500 text-white' : i === stageIndex ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {i < stageIndex ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </span>
                <span>
                  <strong className="font-semibold">{s.label}.</strong> {s.help}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* The practice grid */}
      <section className="surface p-4 sm:p-6">
        <div role="tablist" aria-label="Step" className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-slate-100/80">
          {STAGES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={stage === s.id}
              onClick={() => setStage(s.id)}
              className={`relative h-10 rounded-xl text-[13.5px] font-semibold transition-colors ${
                stage === s.id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {stage === s.id && (
                <motion.span
                  layoutId="stroke-stage-pill"
                  className="absolute inset-0 rounded-xl bg-white shadow-sm"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative inline-flex items-center gap-1.5">
                {i < stageIndex ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <span className="text-slate-400">{i + 1}</span>}
                {s.label}
              </span>
            </button>
          ))}
        </div>

        <p className="lg:hidden text-center text-[13px] text-slate-500 mt-3">{STAGES[stageIndex].help}</p>

        <div className="mx-auto mt-4 w-full max-w-[min(100%,360px)] lg:max-w-[400px]">
          <StrokeWriter
            key={`${wordIdx}-${charIdx}-${stage}-${attempt}`}
            ref={writer}
            char={char}
            level={level}
            mode={stage}
            onReady={setStrokes}
            onStroke={onStroke}
            onMistake={onMistake}
            onComplete={onComplete}
            className={shaking ? 'answer-wrong' : ''}
          />
        </div>

        <div className="min-h-[24px] mt-4 text-center text-[13.5px] text-slate-500" aria-live="polite">
          {status}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          {stage === 'watch' && (
            <>
              <Button variant="secondary" onClick={() => writer.current?.play()}>
                <Play className="w-4 h-4" /> Replay
              </Button>
              <Button variant="secondary" onClick={() => writer.current?.step()}>
                <Footprints className="w-4 h-4" /> One stroke
              </Button>
              <Button onClick={() => setStage('trace')}>
                Trace it <ArrowRight className="w-4 h-4" />
              </Button>
            </>
          )}
          {stage !== 'watch' && finished === null && (
            <>
              <Button
                variant="secondary"
                onClick={() => {
                  writer.current?.hint();
                  if (stage === 'write') setMistakes((m) => m + 1);
                }}
              >
                <Lightbulb className="w-4 h-4" /> Hint
              </Button>
              <Button variant="ghost" onClick={() => setStage('watch')}>
                <Play className="w-4 h-4" /> Watch again
              </Button>
              {stage === 'trace' && (
                <Button variant="ghost" onClick={() => setStage('write')}>
                  Skip to writing
                </Button>
              )}
            </>
          )}
        </div>

        <AnimatePresence>
          {stage === 'write' && finished !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`mt-5 rounded-2xl border p-4 flex flex-col items-center gap-3 text-center ${
                finished === 0 ? 'border-emerald-200 bg-emerald-50 answer-right' : 'border-slate-200 bg-slate-50'
              }`}
            >
              <div>
                <div className={`text-[15px] font-bold ${finished === 0 ? 'text-emerald-800' : 'text-slate-900'}`}>
                  {finished === 0 ? `You can write ${char}` : `Almost: ${finished} mistake${finished === 1 ? '' : 's'}`}
                </div>
                <div className="text-[12.5px] text-slate-500">
                  {finished === 0 ? 'Saved to your writing progress.' : 'Write it once without mistakes to count it as learned.'}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setAttempt((a) => a + 1);
                    setFinished(null);
                    setDone(0);
                    setMistakes(0);
                  }}
                >
                  <RotateCcw className="w-4 h-4" /> Again
                </Button>
                <Button onClick={nextCharacter}>
                  {charIdx + 1 < chars.length ? 'Next character' : wordIdx + 1 < round.length ? 'Next word' : 'Finish'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
};

export default StrokePractice;
