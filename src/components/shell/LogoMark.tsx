import React, { useId } from 'react';

/**
 * The HSK Pocket mark: a stitched pocket carrying 中 (Chinese), with a
 * pencil tucked in, on seal red. "Chinese you carry in your pocket."
 * Drawn with shapes, not a font, so it looks the same on every device.
 */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d4613f" />
          <stop offset="1" stopColor="#9a3a24" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="17" fill={`url(#lg${id})`} />
      <g transform="rotate(14 41 18)">
        <rect x="38" y="8" width="6" height="20" rx="1.5" fill="#f6c46a" />
        <rect x="38" y="8" width="6" height="4" rx="1.5" fill="#fbe3b4" />
      </g>
      <path d="M14 22h36v13c0 10.5-8 17.5-18 17.5S14 45.5 14 35z" fill="#fff" />
      <path d="M18 26h28v9c0 8-6.2 13.5-14 13.5S18 43 18 35z" fill="none" stroke="#f0c9bc" strokeWidth="1.2" strokeDasharray="2 2" />
      <rect x="22" y="29" width="20" height="11" rx="3" fill="none" stroke="#b5462d" strokeWidth="3.4" />
      <rect x="30.3" y="24" width="3.4" height="22" rx="1.7" fill="#b5462d" />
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
