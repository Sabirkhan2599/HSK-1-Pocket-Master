import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, X } from 'lucide-react';
import { HSKLevel } from '../../types';
import { HSK_LEVELS } from '../../data/hskRegistry';

interface LevelPickerProps {
  level: HSKLevel;
  onChange: (level: HSKLevel) => void;
}

/** Four-part switch for wide screens (sidebar). */
export const LevelSegments: React.FC<LevelPickerProps> = ({ level, onChange }) => (
  <div role="radiogroup" aria-label="HSK level" className="grid grid-cols-4 gap-0.5 p-1 rounded-[14px] bg-[var(--muted)]">
    {HSK_LEVELS.map((l) => {
      const selected = l.level === level;
      return (
        <button
          key={l.level}
          type="button"
          role="radio"
          aria-checked={selected}
          title={`${l.name}: ${l.totalWords} words`}
          onClick={() => onChange(l.level)}
          className={`h-9 rounded-[11px] text-[14px] font-bold transition-colors ${
            selected ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          {l.level}
        </button>
      );
    })}
  </div>
);

/** Compact "HSK 1 ▾" button that opens a sheet with the four levels (phones). */
export const LevelButton: React.FC<LevelPickerProps> = ({ level, onChange }) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="flex items-center gap-1 whitespace-nowrap h-8 pl-3 pr-2 rounded-full border border-[var(--card-border)] bg-white shadow-xs text-[13px] font-bold text-slate-800"
      >
        HSK {level}
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </button>
      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center" role="dialog" aria-modal="true" aria-label="Choose your HSK level">
            <div className="absolute inset-0 bg-slate-900/30" onClick={() => setOpen(false)} />
            <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 pb-safe shadow-xl">
              <div className="flex items-center justify-between mb-1">
                <h2 className="text-base font-semibold text-slate-900">Your level</h2>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="w-9 h-9 -mr-2 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-slate-500 mb-4">Your progress in every level is kept when you switch.</p>
              <LevelList
                level={level}
                onChange={(l) => {
                  onChange(l);
                  setOpen(false);
                }}
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

/** Full list with word counts and a short description (sheet and onboarding). */
export const LevelList: React.FC<LevelPickerProps> = ({ level, onChange }) => (
  <div className="space-y-2" role="radiogroup" aria-label="HSK level">
    {HSK_LEVELS.map((l) => {
      const selected = l.level === level;
      return (
        <button
          key={l.level}
          type="button"
          role="radio"
          aria-checked={selected}
          onClick={() => onChange(l.level)}
          className={`w-full text-left flex items-start gap-3 p-3.5 rounded-2xl border transition-colors ${
            selected ? 'border-indigo-600 bg-indigo-50/60' : 'border-slate-200 hover:border-slate-300 bg-white'
          }`}
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-baseline gap-2">
              <span className="text-[15px] font-semibold text-slate-900">{l.name}</span>
              <span className="text-xs text-slate-500">{l.totalWords.toLocaleString()} new words · {l.cefr.replace('CEFR ', '')}</span>
            </div>
            <p className="text-[13px] text-slate-500 mt-0.5 leading-snug">{l.description}</p>
          </div>
          <span
            className={`mt-0.5 w-5 h-5 shrink-0 rounded-full border flex items-center justify-center ${
              selected ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-300'
            }`}
          >
            {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
          </span>
        </button>
      );
    })}
  </div>
);
