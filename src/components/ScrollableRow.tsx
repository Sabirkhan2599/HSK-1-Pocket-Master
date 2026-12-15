import React from 'react';

interface ScrollableRowProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  idPrefix?: string;
  ariaLabel?: string;
}

/**
 * A row of mode chips. It wraps onto a second line on narrow screens
 * instead of scrolling sideways, so every choice is always visible.
 */
export const ScrollableRow: React.FC<ScrollableRowProps> = ({
  children,
  className = '',
  contentClassName = '',
  idPrefix = 'chip-row',
  ariaLabel = 'Choices'
}) => (
  <div id={`${idPrefix}-row`} role="group" aria-label={ariaLabel} className={`flex flex-wrap items-center gap-1.5 min-w-0 flex-1 ${contentClassName} ${className}`}>
    {children}
  </div>
);
