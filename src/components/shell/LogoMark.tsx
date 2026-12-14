import React, { useId } from 'react';

/**
 * The HSK Pocket mark: 中 (Chinese) inside a seal border, like a name chop.
 * The box of 中 is drawn as a pocket. Drawn with shapes, not a font, so it
 * looks the same on every device.
 */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#cf5a3b" />
          <stop offset="1" stopColor="#982f1f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#lg${id})`} />
      <rect x="7.5" y="7.5" width="49" height="49" rx="10" fill="none" stroke="#fff" strokeOpacity="0.9" strokeWidth="2.2" />
      <path d="M17 25h30v6c0 6.6-5.4 12-12 12h-6c-6.6 0-12-5.4-12-12z" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinejoin="round" />
      <rect x="29.7" y="14" width="4.6" height="38" rx="2.3" fill="#fff" />
    </svg>
  );
};

export const Wordmark: React.FC = () => (
  <div className="flex items-center gap-2.5 select-none">
    <LogoMark className="w-9 h-9 shrink-0 drop-shadow-[0_4px_8px_rgb(150_50_25/0.25)]" />
    <span className="leading-tight">
      <span className="block text-[16px] font-extrabold tracking-tight text-slate-900">HSK Pocket</span>
      <span className="block text-[11px] font-medium text-slate-500">Chinese, every day</span>
    </span>
  </div>
);
