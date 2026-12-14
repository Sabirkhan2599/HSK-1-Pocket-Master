import React from 'react';

/**
 * The HSK Pocket mark: a seal-red square holding a 田字格, the practice grid
 * every Chinese learner writes characters in. Drawn with shapes, not a font,
 * so it looks the same on every device.
 */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect width="64" height="64" rx="16" fill="#a8452c" />
    <rect x="15" y="15" width="34" height="34" rx="3" fill="none" stroke="#fff" strokeWidth="3.5" />
    <path d="M32 17v30M17 32h30" stroke="#fff" strokeWidth="2" strokeDasharray="3 3" opacity="0.75" />
  </svg>
);

export const Wordmark: React.FC = () => (
  <div className="flex items-center gap-2.5 select-none">
    <LogoMark className="w-8 h-8 shrink-0" />
    <span className="text-[15px] font-semibold tracking-tight text-slate-900">HSK Pocket</span>
  </div>
);
