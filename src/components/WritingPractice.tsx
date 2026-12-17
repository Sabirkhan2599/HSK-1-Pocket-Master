// Writing practice: stroke order (watch, trace, write from memory) or typing.

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Brush, Keyboard } from 'lucide-react';
import type { AppSettings, HSKLevel, HSKWord } from '../types';
import { StrokePractice } from './writing/StrokePractice';
import { TypePractice } from './writing/TypePractice';

type Mode = 'strokes' | 'type';

const MODES: Array<{ id: Mode; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'strokes', label: 'Stroke order', icon: Brush },
  { id: 'type', label: 'Type it', icon: Keyboard }
];

export const WritingPractice: React.FC<{
  words: HSKWord[];
  level: HSKLevel;
  settings: AppSettings;
  onRewardXP: (xp: number) => void;
}> = ({ words, level, settings, onRewardXP }) => {
  const [mode, setMode] = useState<Mode>('strokes');

  return (
    <div className="space-y-4">
      <div role="tablist" aria-label="Writing mode" className="inline-flex gap-1 p-1 rounded-2xl bg-slate-100/80">
        {MODES.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={`relative h-10 px-4 rounded-xl text-[13.5px] font-semibold transition-colors ${
              mode === id ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {mode === id && (
              <motion.span
                layoutId="writing-mode-pill"
                className="absolute inset-0 rounded-xl bg-white shadow-sm"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative inline-flex items-center gap-1.5">
              <Icon className="w-4 h-4" />
              {label}
            </span>
          </button>
        ))}
      </div>

      {mode === 'strokes' ? (
        <StrokePractice words={words} level={level} settings={settings} onRewardXP={onRewardXP} />
      ) : (
        <TypePractice words={words} settings={settings} onRewardXP={onRewardXP} />
      )}
    </div>
  );
};

export default WritingPractice;
