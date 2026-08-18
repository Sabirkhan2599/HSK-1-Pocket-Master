import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ScrollableRowProps {
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
  scrollAmount?: number;
  idPrefix?: string;
  ariaLabel?: string;
}

export const ScrollableRow: React.FC<ScrollableRowProps> = ({
  children,
  className = '',
  contentClassName = '',
  scrollAmount = 180,
  idPrefix = 'scroll-row',
  ariaLabel = 'Scrollable content'
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    // Allow 2px tolerance for fractional zoom
    setCanScrollLeft(scrollLeft > 2);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 2);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    checkScroll();

    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        checkScroll();
      });
      resizeObserver.observe(el);
      if (el.firstElementChild) {
        resizeObserver.observe(el.firstElementChild);
      }
    }

    // Check again after a brief layout render delay
    const timeout = setTimeout(checkScroll, 100);

    return () => {
      clearTimeout(timeout);
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [checkScroll]);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = containerRef.current;
    if (!el) return;
    const offset = direction === 'left' ? -scrollAmount : scrollAmount;
    el.scrollBy({ left: offset, behavior: 'smooth' });
    setTimeout(checkScroll, 250);
  };

  return (
    <div className={`relative flex items-center w-full min-w-0 ${className}`}>
      {/* Small Left Scroll Arrow */}
      <div className="relative shrink-0 z-10 flex items-center">
        <button
          type="button"
          id={`${idPrefix}-left`}
          onClick={() => handleScroll('left')}
          title="Scroll left"
          aria-label={`Scroll ${ariaLabel} left`}
          disabled={!canScrollLeft}
          className={`p-1 sm:p-1.5 rounded-lg border transition-all duration-150 flex items-center justify-center cursor-pointer touch-manipulation min-h-[26px] min-w-[26px] sm:min-h-[28px] sm:min-w-[28px] mr-1 select-none ${
            canScrollLeft
              ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs active:scale-95'
              : 'bg-slate-50/60 text-slate-300 border-slate-200/50 cursor-not-allowed opacity-35'
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {canScrollLeft && (
          <div className="absolute left-full top-0 bottom-0 w-3 sm:w-4 bg-linear-to-r from-white/90 to-transparent pointer-events-none" />
        )}
      </div>

      {/* Scrollable Container Track */}
      <div
        ref={containerRef}
        className={`flex-1 flex items-center overflow-x-auto no-scrollbar scroll-smooth min-w-0 ${contentClassName}`}
      >
        {children}
      </div>

      {/* Small Right Scroll Arrow */}
      <div className="relative shrink-0 z-10 flex items-center">
        {canScrollRight && (
          <div className="absolute right-full top-0 bottom-0 w-3 sm:w-4 bg-linear-to-l from-white/90 to-transparent pointer-events-none" />
        )}

        <button
          type="button"
          id={`${idPrefix}-right`}
          onClick={() => handleScroll('right')}
          title="Scroll right"
          aria-label={`Scroll ${ariaLabel} right`}
          disabled={!canScrollRight}
          className={`p-1 sm:p-1.5 rounded-lg border transition-all duration-150 flex items-center justify-center cursor-pointer touch-manipulation min-h-[26px] min-w-[26px] sm:min-h-[28px] sm:min-w-[28px] ml-1 select-none ${
            canScrollRight
              ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs active:scale-95'
              : 'bg-slate-50/60 text-slate-300 border-slate-200/50 cursor-not-allowed opacity-35'
          }`}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
