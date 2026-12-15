// Small shared building blocks so every screen looks and behaves the same.

import React, { useEffect, useRef, useState } from 'react';
import { ChevronRight } from 'lucide-react';

export const Card: React.FC<{ className?: string; children: React.ReactNode; as?: 'div' | 'section' }> = ({
  className = '',
  children,
  as = 'div'
}) => {
  const Tag = as;
  return <Tag className={`surface ${className}`}>{children}</Tag>;
};

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-[0_6px_16px_-8px_rgb(168_69_44/0.7)] disabled:bg-slate-300 disabled:shadow-none',
  secondary: 'bg-white text-slate-800 border border-[var(--card-border)] shadow-xs hover:border-slate-300 hover:bg-slate-50',
  ghost: 'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
  danger: 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: 'md' | 'lg' }
> = ({ variant = 'primary', size = 'md', className = '', children, ...rest }) => (
  <button
    type="button"
    {...rest}
    className={`inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition-[color,background-color,transform] active:scale-[0.98] disabled:cursor-not-allowed ${
      size === 'lg' ? 'h-[52px] px-7 text-[15px]' : 'h-10 px-4 text-sm'
    } ${BUTTON_STYLES[variant]} ${className}`}
  >
    {children}
  </button>
);

/** A row of mutually exclusive choices, e.g. "5 / 10 / 15 / 20". */
export function Choices<T extends string | number>({
  value,
  options,
  onChange,
  label
}: {
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const selected = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(o.value)}
            className={`h-9 px-3.5 rounded-full text-[13px] font-medium border transition-colors ${
              selected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export const ProgressBar: React.FC<{ value: number; max: number; className?: string; tone?: 'accent' | 'ink' | 'green' }> = ({
  value,
  max,
  className = '',
  tone = 'accent'
}) => {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const color = tone === 'ink' ? 'bg-slate-900' : tone === 'green' ? 'bg-emerald-500' : 'bg-indigo-600';
  return (
    <div
      className={`h-2 rounded-full bg-slate-100 overflow-hidden ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <div className={`h-full rounded-full transition-[width] duration-500 ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
};

/**
 * Colour families for skills and topics. Each has a soft background and a
 * solid icon chip, so cards are easy to tell apart at a glance.
 */
export type Tone = 'blue' | 'green' | 'amber' | 'plum' | 'red' | 'teal';

export const TONES: Record<Tone, { soft: string; chip: string; ring: string }> = {
  blue: { soft: 'bg-[var(--soft-blue)]', chip: 'bg-[#3d74c4] text-white', ring: 'hover:ring-[#3d74c4]/30' },
  green: { soft: 'bg-[var(--soft-green)]', chip: 'bg-[#2f8a5a] text-white', ring: 'hover:ring-[#2f8a5a]/30' },
  amber: { soft: 'bg-[var(--soft-amber)]', chip: 'bg-[#d98a1c] text-white', ring: 'hover:ring-[#d98a1c]/30' },
  plum: { soft: 'bg-[var(--soft-plum)]', chip: 'bg-[#8a4ea3] text-white', ring: 'hover:ring-[#8a4ea3]/30' },
  red: { soft: 'bg-[var(--soft-red)]', chip: 'bg-[#b84a30] text-white', ring: 'hover:ring-[#b84a30]/30' },
  teal: { soft: 'bg-[var(--soft-teal)]', chip: 'bg-[#2a8582] text-white', ring: 'hover:ring-[#2a8582]/30' }
};

/** A tappable row that leads to another screen. */
export const NavRow: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  meta?: string;
  tone?: Tone;
  onClick: () => void;
}> = ({ icon: Icon, title, description, meta, tone, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="surface group w-full text-left flex items-center gap-4 p-4 sm:p-5 hover:-translate-y-0.5 transition-transform"
  >
    <span
      className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center ${
        tone ? TONES[tone].chip : 'bg-slate-100 text-slate-700'
      }`}
    >
      <Icon className="w-[22px] h-[22px]" />
    </span>
    <span className="flex-1 min-w-0">
      <span className="flex items-baseline gap-2 flex-wrap">
        <span className="text-[15px] font-bold text-slate-900">{title}</span>
        {meta && <span className="text-xs font-medium text-slate-500">{meta}</span>}
      </span>
      <span className="block text-[13px] text-slate-500 mt-0.5 leading-snug">{description}</span>
    </span>
    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 group-hover:translate-x-0.5 transition-transform shrink-0" />
  </button>
);

/** A colourful square card for a skill, e.g. Listening. */
export const SkillTile: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  tone: Tone;
  badge?: string;
  /** A large, faint Chinese character in the corner, e.g. 听 for Listening */
  hanzi?: string;
  onClick: () => void;
}> = ({ icon: Icon, title, description, tone, badge, hanzi, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`group relative overflow-hidden text-left rounded-[22px] p-4 sm:p-5 min-h-[132px] flex flex-col justify-between gap-4 ring-2 ring-transparent transition-[box-shadow,transform] hover:-translate-y-0.5 ${TONES[tone].soft} ${TONES[tone].ring}`}
  >
    {hanzi && (
      <span
        aria-hidden="true"
        className="font-hanzi absolute right-3 top-2 text-[64px] leading-none font-bold text-slate-900/[0.07] select-none pointer-events-none group-hover:scale-105 transition-transform"
      >
        {hanzi}
      </span>
    )}
    <span className="relative flex items-start justify-between">
      <span className={`w-11 h-11 rounded-[14px] flex items-center justify-center shadow-sm ${TONES[tone].chip}`}>
        <Icon className="w-[22px] h-[22px]" />
      </span>
    </span>
    <span className="relative">
      <span className="flex items-center gap-1.5 text-[15px] font-bold text-slate-900">
        {title}
        {badge && <span className="text-[10.5px] font-semibold text-slate-600 bg-white/80 rounded-full px-1.5 py-px">{badge}</span>}
      </span>
      <span className="block text-[12.5px] text-slate-600 mt-0.5 leading-snug">{description}</span>
    </span>
  </button>
);

export const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`text-[17px] font-bold tracking-tight text-slate-900 mb-3 ${className}`}>{children}</h2>
);

/**
 * A red seal stamp (印章), the mark Chinese artists press on finished work.
 * Used for the streak: every day you study gets a stamp.
 */
export const Seal: React.FC<{
  children: React.ReactNode;
  state?: 'on' | 'off' | 'today';
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}> = ({ children, state = 'on', size = 32, className = '', style }) => (
  <span
    className={`seal seal-${state} ${className}`}
    style={{ width: size, height: size, fontSize: Math.round(size * 0.45), borderRadius: Math.max(5, size * 0.22), ...style }}
  >
    {children}
  </span>
);

/** Animate a number from its last value (0 at first) to `value`. */
export function useCountUp(value: number, duration = 900): number {
  const [shown, setShown] = useState(0);
  const from = useRef(0);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const start = from.current;
    if (reduce || start === value) {
      from.current = value;
      setShown(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(start + (value - start) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = value;
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      from.current = value;
    };
  }, [value, duration]);
  return shown;
}

/** A whole number that counts up when it first appears or changes. */
export const CountUp: React.FC<{ value: number; className?: string; duration?: number }> = ({ value, className = '', duration }) => {
  const n = useCountUp(value, duration);
  return <span className={`count-up ${className}`}>{n.toLocaleString()}</span>;
};
