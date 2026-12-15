import React, { useId } from 'react';

/**
 * The HSK Pocket mark: 中 (Chinese) carved into a red seal. The seal border
 * is broken like an old stone chop, the box of 中 is a pocket, its middle
 * stroke a tapering brush stroke, and a gold dot is the pocket button.
 * Drawn with shapes, not a font, so it looks the same on every device.
 */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d0583a" />
          <stop offset="1" stopColor="#93301f" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill={`url(#lg${id})`} />
      {/* Seal border, broken in two places like a worn stone seal */}
      <path
        d="M40 7.6H48a8.4 8.4 0 0 1 8.4 8.4v12 M56.4 37v11a8.4 8.4 0 0 1-8.4 8.4H24 M16 56.4a8.4 8.4 0 0 1-8.4-8.4V16A8.4 8.4 0 0 1 16 7.6h15"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.92"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      {/* 中: the box is a pocket, the middle stroke a brush "hanging needle" */}
      <path d="M17 24.5h30v6.5c0 6.6-5.4 12-12 12h-6c-6.6 0-12-5.4-12-12z" fill="none" stroke="#fff" strokeWidth="4.6" strokeLinejoin="round" />
      <path d="M29.4 15.2c0-1.6 1.1-2.6 2.6-2.6s2.6 1 2.6 2.6L33.4 47c-.2 3.6-.6 5.6-1.4 6.6-.8-1-1.2-3-1.4-6.6z" fill="#fff" />
      <circle cx="50" cy="50" r="2.2" fill="#f6c46a" />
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
