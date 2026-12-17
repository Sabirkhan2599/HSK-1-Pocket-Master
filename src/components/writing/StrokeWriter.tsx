// One character on a practice grid (米字格), powered by Hanzi Writer.
// It can play the strokes in order, step through them one at a time, or
// check the learner's own strokes as they trace or write from memory.

import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import type { HSKLevel } from '../../types';
import { loadCharStrokes } from '../../utils/strokes';

export type WriterMode = 'watch' | 'trace' | 'write';

export interface StrokeWriterHandle {
  /** Play every stroke in order from a blank grid. */
  play(): void;
  /** Show the next stroke only (from a blank grid the first time). */
  step(): void;
  /** Flash the next expected stroke. */
  hint(): void;
}

interface Props {
  char: string;
  level: HSKLevel;
  mode: WriterMode;
  /** Called once the data is loaded, with the number of strokes. */
  onReady?: (strokeCount: number) => void;
  /** Called while watching (stroke just shown) and quizzing (stroke just accepted). */
  onStroke?: (doneCount: number) => void;
  onMistake?: () => void;
  onComplete?: (mistakes: number) => void;
  onLoadError?: () => void;
  className?: string;
}

function themeColors(mode: WriterMode) {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  const dark = document.documentElement.classList.contains('dark');
  return {
    strokeColor: v('--ink', '#1d1a17'),
    // The radical is shown in red while watching, so learners notice it.
    radicalColor: mode === 'watch' ? (dark ? '#e5785b' : '#a8452c') : null,
    outlineColor: dark ? '#3a322e' : '#e6ddd1',
    highlightColor: dark ? '#e5785b' : '#bd573b',
    drawingColor: dark ? '#f0b964' : '#1d1a17',
    highlightCompleteColor: dark ? '#6fca97' : '#2f8a5a'
  };
}

export const StrokeWriter = forwardRef<StrokeWriterHandle, Props>(function StrokeWriter(
  { char, level, mode, onReady, onStroke, onMistake, onComplete, onLoadError, className = '' },
  ref
) {
  const boxRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const strokeCount = useRef(0);
  const stepIndex = useRef(-1);
  const [size, setSize] = useState(0);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  // Keep the latest callbacks without re-creating the writer.
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const cb = useRef({ onReady, onStroke, onMistake, onComplete, onLoadError });
  cb.current = { onReady, onStroke, onMistake, onComplete, onLoadError };

  // Measure the square so the character fills it on any screen.
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setSize(Math.round(el.getBoundingClientRect().width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const padding = Math.max(10, Math.round(size * 0.06));

  const quizOptions = (m: WriterMode) => ({
    leniency: m === 'trace' ? 1.3 : 1.1,
    showHintAfterMisses: m === 'trace' ? 1 : 3,
    markStrokeCorrectAfterMisses: 6 as const,
    highlightOnComplete: true,
    onCorrectStroke: (d: { strokeNum: number }) => cb.current.onStroke?.(d.strokeNum + 1),
    onMistake: () => cb.current.onMistake?.(),
    onComplete: (s: { totalMistakes: number }) => cb.current.onComplete?.(s.totalMistakes)
  });

  // Create the writer for this character (and again if the size changes a lot).
  useEffect(() => {
    const target = targetRef.current;
    if (!target || size < 40) return;
    target.innerHTML = '';
    setStatus('loading');
    stepIndex.current = -1;
    const writer = HanziWriter.create(target, char, {
      width: size,
      height: size,
      padding,
      renderer: 'svg',
      showOutline: mode !== 'write',
      showCharacter: mode === 'watch',
      strokeAnimationSpeed: 1.1,
      delayBetweenStrokes: 260,
      strokeFadeDuration: 250,
      drawingWidth: Math.max(14, Math.round(size / 18)),
      drawingFadeDuration: 350,
      ...themeColors(mode),
      charDataLoader: (ch, onLoad, onError) => {
        loadCharStrokes(ch, level).then(onLoad, onError);
      },
      onLoadCharDataSuccess: (data) => {
        strokeCount.current = data.strokes.length;
        setStatus('ready');
        cb.current.onReady?.(data.strokes.length);
      },
      onLoadCharDataError: () => {
        setStatus('error');
        cb.current.onLoadError?.();
      }
    });
    writerRef.current = writer;
    if (mode === 'watch') {
      // A short pause, then show how it's written.
      const t = window.setTimeout(() => {
        void writer.animateCharacter();
      }, 350);
      return () => {
        window.clearTimeout(t);
        writer.cancelQuiz();
        writerRef.current = null;
        target.innerHTML = '';
      };
    }
    void writer.quiz(quizOptions(mode));
    return () => {
      writer.cancelQuiz();
      writerRef.current = null;
      target.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [char, level, mode, size > 0 ? Math.round(size / 24) : 0]);

  // Follow light / dark mode without starting over.
  useEffect(() => {
    const obs = new MutationObserver(() => {
      const w = writerRef.current;
      if (!w) return;
      const c = themeColors(modeRef.current);
      (Object.keys(c) as Array<keyof typeof c>).forEach((k) => void w.updateColor(k, c[k], { duration: 0 }));
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => obs.disconnect();
  }, []);

  useImperativeHandle(ref, () => ({
    play() {
      const w = writerRef.current;
      if (!w) return;
      stepIndex.current = -1;
      void w.animateCharacter();
    },
    async step() {
      const w = writerRef.current;
      if (!w) return;
      if (stepIndex.current < 0 || stepIndex.current >= strokeCount.current - 1) {
        await w.hideCharacter({ duration: 0 });
        stepIndex.current = -1;
      }
      stepIndex.current += 1;
      cb.current.onStroke?.(stepIndex.current + 1);
      void w.animateStroke(stepIndex.current);
    },
    hint() {
      const w = writerRef.current;
      // Hanzi Writer has no public "next stroke" while quizzing, so read its counter.
      const quiz = (w as unknown as { _quiz?: { _currentStrokeIndex?: number } } | null)?._quiz;
      if (w && quiz && typeof quiz._currentStrokeIndex === 'number') {
        void w.highlightStroke(quiz._currentStrokeIndex);
      }
    }
  }));

  return (
    <div ref={boxRef} className={`stroke-box relative aspect-square w-full select-none ${className}`}>
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" aria-hidden="true">
        <rect x="1" y="1" width="98" height="98" rx="5" className="stroke-grid-edge" />
        <line x1="50" y1="2" x2="50" y2="98" className="stroke-grid-line" />
        <line x1="2" y1="50" x2="98" y2="50" className="stroke-grid-line" />
        <line x1="3" y1="3" x2="97" y2="97" className="stroke-grid-line stroke-grid-diag" />
        <line x1="97" y1="3" x2="3" y2="97" className="stroke-grid-line stroke-grid-diag" />
      </svg>
      <div
        ref={targetRef}
        className="absolute inset-0 touch-none"
        role="img"
        aria-label={mode === 'watch' ? `Stroke order of ${char}` : `Write ${char} here`}
      />
      {status === 'loading' && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-hanzi text-slate-200 animate-pulse" style={{ fontSize: size * 0.55 }}>
            {char}
          </span>
        </div>
      )}
      {status === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center px-6">
          <span className="font-hanzi text-slate-300" style={{ fontSize: size * 0.4 }}>
            {char}
          </span>
          <span className="text-[12.5px] text-slate-500">Stroke data needs the internet the first time. Connect once and try again.</span>
        </div>
      )}
    </div>
  );
});

export default StrokeWriter;
