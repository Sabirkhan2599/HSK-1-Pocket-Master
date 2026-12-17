// Stroke order inside the word sheet: watch each character, then try writing it.

import React, { useRef, useState } from 'react';
import { PenLine, Play } from 'lucide-react';
import type { HSKLevel } from '../../types';
import { playSound } from '../../utils/audio';
import { recordWriting, writableChars } from '../../utils/strokes';
import { StrokeWriter, StrokeWriterHandle, WriterMode } from './StrokeWriter';

export const WordStrokes: React.FC<{ hanzi: string; level: HSKLevel }> = ({ hanzi, level }) => {
  const chars = writableChars(hanzi);
  const [idx, setIdx] = useState(0);
  const [mode, setMode] = useState<WriterMode>('watch');
  const [strokes, setStrokes] = useState(0);
  const [result, setResult] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);
  const writer = useRef<StrokeWriterHandle>(null);
  const char = chars[idx];
  if (!char) return null;

  const pick = (i: number) => {
    setIdx(i);
    setMode('watch');
    setResult(null);
  };

  return (
    <div className="flex flex-col items-center w-[168px] sm:w-[184px] shrink-0">
      {chars.length > 1 && (
        <div className="flex gap-1 mb-2">
          {chars.map((c, i) => (
            <button
              key={`${c}-${i}`}
              type="button"
              onClick={() => pick(i)}
              className={`font-hanzi w-8 h-8 rounded-lg text-[17px] transition-colors ${
                i === idx ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      )}
      <StrokeWriter
        key={`${char}-${idx}-${mode}-${attempt}`}
        ref={writer}
        char={char}
        level={level}
        mode={mode}
        onReady={setStrokes}
        onComplete={(m) => {
          setResult(m);
          recordWriting(char, m);
          playSound(m === 0 ? 'correct' : 'flip');
        }}
      />
      <div className="text-[11.5px] text-slate-500 mt-1.5 h-4">
        {result !== null ? (
          <span className={result === 0 ? 'text-emerald-700 font-semibold' : ''}>
            {result === 0 ? 'Perfect' : `${result} mistake${result === 1 ? '' : 's'}`}
          </span>
        ) : mode === 'write' ? (
          'Write it from memory'
        ) : strokes ? (
          `${strokes} strokes`
        ) : (
          ''
        )}
      </div>
      <div className="flex items-center gap-1.5 mt-1.5">
        <button
          type="button"
          onClick={() => {
            if (mode === 'watch') writer.current?.play();
            else {
              setMode('watch');
              setResult(null);
            }
          }}
          className="flex items-center gap-1 text-[12px] font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg transition"
        >
          <Play className="w-3 h-3" /> Watch
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('write');
            setResult(null);
            setAttempt((a) => a + 1);
          }}
          className="flex items-center gap-1 text-[12px] font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-2.5 py-1 rounded-lg transition"
        >
          <PenLine className="w-3 h-3" /> {mode === 'write' ? 'Again' : 'Write'}
        </button>
      </div>
    </div>
  );
};

export default WordStrokes;
