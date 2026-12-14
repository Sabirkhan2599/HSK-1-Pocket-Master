// Small shared building blocks so every screen looks and behaves the same.

import React from 'react';
import { ChevronRight } from 'lucide-react';

export const Card: React.FC<{ className?: string; children: React.ReactNode; as?: 'div' | 'section' }> = ({
  className = '',
  children,
  as = 'div'
}) => {
  const Tag = as;
  return <Tag className={`bg-white border border-slate-200/90 rounded-[20px] ${className}`}>{children}</Tag>;
};

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: 'bg-slate-900 text-white hover:bg-slate-800 disabled:bg-slate-300',
  secondary: 'bg-white text-slate-800 border border-slate-200 hover:border-slate-300 hover:bg-slate-50',
  ghost: 'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
  danger: 'bg-white text-rose-700 border border-rose-200 hover:bg-rose-50'
};

export const Button: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: 'md' | 'lg' }
> = ({ variant = 'primary', size = 'md', className = '', children, ...rest }) => (
  <button
    type="button"
    {...rest}
    className={`inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-colors disabled:cursor-not-allowed ${
      size === 'lg' ? 'h-12 px-6 text-[15px]' : 'h-10 px-4 text-sm'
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
              selected ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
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
      className={`h-1.5 rounded-full bg-slate-100 overflow-hidden ${className}`}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <div className={`h-full rounded-full transition-[width] duration-500 ${color}`} style={{ width: `${pct}%` }} />
    </div>
  );
};

/** A tappable row that leads to another screen. */
export const NavRow: React.FC<{
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  meta?: string;
  onClick: () => void;
}> = ({ icon: Icon, title, description, meta, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group w-full text-left flex items-center gap-4 p-4 sm:p-5 bg-white border border-slate-200/90 rounded-[20px] hover:border-slate-300 transition-colors"
  >
    <span className="w-11 h-11 shrink-0 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-700 transition-colors">
      <Icon className="w-5 h-5" />
    </span>
    <span className="flex-1 min-w-0">
      <span className="flex items-baseline gap-2">
        <span className="text-[15px] font-semibold text-slate-900">{title}</span>
        {meta && <span className="text-xs text-slate-500">{meta}</span>}
      </span>
      <span className="block text-[13px] text-slate-500 mt-0.5 leading-snug">{description}</span>
    </span>
    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 shrink-0" />
  </button>
);

export const SectionTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <h2 className={`text-[13px] font-semibold text-slate-500 mb-3 ${className}`}>{children}</h2>
);
