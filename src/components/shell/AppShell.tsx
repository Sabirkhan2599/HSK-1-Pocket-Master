import React from 'react';
import { BookOpen, ChevronLeft, CircleUser, Flame, Sun, Target } from 'lucide-react';
import { HSKLevel, UserStats } from '../../types';
import { Screen, Section, sectionOf } from '../../utils/router';
import { LevelButton, LevelSegments } from './LevelPicker';
import { LogoMark, Wordmark } from './LogoMark';

const TABS: Array<{ id: Section; label: string; icon: React.ComponentType<{ className?: string; strokeWidth?: number }> }> = [
  { id: 'today', label: 'Today', icon: Sun },
  { id: 'learn', label: 'Learn', icon: BookOpen },
  { id: 'practice', label: 'Practice', icon: Target },
  { id: 'me', label: 'Me', icon: CircleUser }
];

interface AppShellProps {
  screen: Screen;
  onNavigate: (screen: Screen) => void;
  level: HSKLevel;
  onChangeLevel: (level: HSKLevel) => void;
  stats: UserStats;
  sessionLeft: number;
  /** Hide all navigation (used during a focused review session). */
  focus?: boolean;
  children: React.ReactNode;
}

/**
 * The frame around every screen.
 * Wide screens: a quiet sidebar on the left.
 * Phones and tablets: a small top bar and four tabs at the bottom.
 */
export const AppShell: React.FC<AppShellProps> = ({
  screen,
  onNavigate,
  level,
  onChangeLevel,
  stats,
  sessionLeft,
  focus = false,
  children
}) => {
  const active = sectionOf(screen);

  if (focus) {
    return <div className="min-h-dvh app-canvas text-slate-900">{children}</div>;
  }

  return (
    <div className="min-h-dvh app-canvas text-slate-900 lg:flex">
      {/* Sidebar (wide screens) */}
      <aside className="hidden lg:flex lg:flex-col w-60 shrink-0 h-dvh sticky top-0 border-r border-slate-200/80 px-4 py-6">
        <button type="button" onClick={() => onNavigate('today')} className="px-2 mb-8 text-left" aria-label="HSK Pocket, go to Today">
          <Wordmark />
        </button>

        <nav aria-label="Main" className="space-y-0.5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigate(t.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full flex items-center gap-3 h-10 px-3 rounded-xl text-[14px] font-medium transition-colors ${
                  isActive ? 'bg-white text-slate-900 shadow-sm border border-slate-200/80' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70 border border-transparent'
                }`}
              >
                <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} strokeWidth={2} />
                <span className="flex-1 text-left">{t.label}</span>
                {t.id === 'today' && sessionLeft > 0 && (
                  <span className="min-w-6 h-5 px-1.5 rounded-full bg-indigo-600 text-white text-[11px] font-semibold flex items-center justify-center font-mono">
                    {sessionLeft}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-8 px-1">
          <div className="text-xs font-medium text-slate-500 mb-2 px-1">HSK level</div>
          <LevelSegments level={level} onChange={onChangeLevel} />
        </div>

        <div className="mt-auto px-2 flex items-center gap-2 text-[13px] text-slate-500">
          <Flame className={`w-4 h-4 ${stats.streakDays > 0 ? 'text-indigo-600' : 'text-slate-300'}`} />
          <span>
            {stats.streakDays > 0 ? (
              <>
                <span className="font-semibold text-slate-800 font-mono">{stats.streakDays}</span> day streak
              </>
            ) : (
              'Start a streak today'
            )}
          </span>
        </div>
      </aside>

      {/* Phone / tablet top bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-[var(--paper)]/90 backdrop-blur-md border-b border-slate-200/70">
        <div className="max-w-3xl mx-auto h-14 px-4 flex items-center justify-between gap-3">
          <button type="button" onClick={() => onNavigate('today')} aria-label="HSK Pocket, go to Today" className="flex items-center gap-2">
            <LogoMark className="w-7 h-7" />
            <span className="text-[15px] font-semibold tracking-tight">HSK Pocket</span>
          </button>
          <div className="flex items-center gap-2">
            {stats.streakDays > 0 && (
              <span className="flex items-center gap-1 text-[13px] font-semibold text-slate-700" title={`${stats.streakDays} day streak`}>
                <Flame className="w-4 h-4 text-indigo-600" />
                <span className="font-mono">{stats.streakDays}</span>
              </span>
            )}
            <LevelButton level={level} onChange={onChangeLevel} />
          </div>
        </div>
      </header>

      <main className="flex-1 min-w-0 pb-28 lg:pb-12">{children}</main>

      {/* Phone / tablet bottom tabs */}
      <nav aria-label="Main" className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200/80 pb-safe">
        <div className="max-w-md mx-auto grid grid-cols-4">
          {TABS.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigate(t.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 h-14 text-[11px] font-medium ${
                  isActive ? 'text-slate-900' : 'text-slate-500'
                }`}
              >
                <span className="relative">
                  <Icon className={`w-[22px] h-[22px] ${isActive ? 'text-indigo-600' : ''}`} strokeWidth={isActive ? 2.2 : 1.8} />
                  {t.id === 'today' && sessionLeft > 0 && (
                    <span className="absolute -top-1 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-indigo-600 text-white text-[10px] font-semibold flex items-center justify-center font-mono">
                      {sessionLeft > 99 ? '99+' : sessionLeft}
                    </span>
                  )}
                </span>
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};

/** Page width wrapper with consistent padding. */
export const Page: React.FC<{ children: React.ReactNode; wide?: boolean }> = ({ children, wide }) => (
  <div className={`mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-8 ${wide ? 'max-w-6xl' : 'max-w-3xl'}`}>{children}</div>
);

/** Title row for a screen; sub-screens get a back link to their section. */
export const ScreenHeader: React.FC<{
  title: string;
  subtitle?: string;
  back?: { label: string; onClick: () => void };
  action?: React.ReactNode;
}> = ({ title, subtitle, back, action }) => (
  <div className="mb-6">
    {back && (
      <button
        type="button"
        onClick={back.onClick}
        className="-ml-1.5 mb-2 inline-flex items-center gap-0.5 h-8 pr-2 rounded-lg text-[13px] font-medium text-slate-500 hover:text-slate-900"
      >
        <ChevronLeft className="w-4 h-4" />
        {back.label}
      </button>
    )}
    <div className="flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h1 className="text-[26px] sm:text-[30px] leading-tight font-semibold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="text-[15px] text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  </div>
);
