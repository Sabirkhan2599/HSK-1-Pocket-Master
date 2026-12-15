import React, { useId } from 'react';

/**
 * The streak flame: a warm gradient flame with a bright core.
 * `lit` false draws it in grey. `animate` makes it flicker gently.
 */
export const Flame: React.FC<{ size?: number; lit?: boolean; animate?: boolean; className?: string }> = ({
  size = 22,
  lit = true,
  animate = true,
  className = ''
}) => {
  const id = useId().replace(/:/g, '');
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`${lit && animate ? 'flame-flicker' : ''} ${className}`}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id={`fo${id}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor={lit ? '#ffb347' : '#cfc6bd'} />
          <stop offset="0.55" stopColor={lit ? '#f2672a' : '#b5aba1'} />
          <stop offset="1" stopColor={lit ? '#c2361b' : '#9d9389'} />
        </linearGradient>
        <linearGradient id={`fi${id}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor={lit ? '#fff6c9' : '#efeae4'} />
          <stop offset="1" stopColor={lit ? '#ffc94a' : '#d8d1c9'} />
        </linearGradient>
      </defs>
      <path
        fill={`url(#fo${id})`}
        d="M12.6 1.6c.4 2.6-.6 4.4-2 6-1.3 1.5-2.4 2.4-2.4 2.4s.1-1.6-.9-2.8C5.2 9.1 4 11.6 4 14.4 4 18.9 7.6 22.4 12 22.4s8-3.4 8-7.9c0-3.4-1.6-5.6-3.3-7.4-.1 1.4-.7 2.6-1.6 3.3.4-3.9-.9-7.1-2.5-8.8Z"
      />
      <path
        className={lit && animate ? 'flame-core' : ''}
        fill={`url(#fi${id})`}
        d="M12.2 11.2c.2 1.5-.4 2.4-1.2 3.2-.7.7-1.5 1.5-1.5 2.9 0 1.7 1.2 3 2.6 3 1.6 0 2.8-1.3 2.8-3.1 0-1.9-1.1-3.3-1.9-4.2-.2.6-.5 1-.9 1.3.3-1.2.4-2.2.1-3.1Z"
      />
    </svg>
  );
};
