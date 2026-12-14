import React from 'react';
import { BookOpen, ChevronLeft, CircleUser, Moon, Sun, Target } from 'lucide-react';
import { HSKLevel, UserStats } from '../../types';
import { Screen, Section, sectionOf } from '../../utils/router';
import { LevelButton, LevelSegments } from './LevelPicker';
import { LogoMark, Wordmark } from './LogoMark';
import { Seal } from '../ui';
import { useTheme } from '../../utils/theme';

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
  const [, setTheme, dark] = useTheme();
  const themeButton = (
    <button
      type="button"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="w-9 h-9 shrink-0 rounded-full surface flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
    >
      {dark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
    </button>
  );

  if (focus) {
    return <div className="min-h-dvh app-canvas text-slate-900">{children}</div>;
  }

  return (
    <div className="min-h-dvh app-canvas text-slate-900 lg:flex">
      {/* Sidebar (wide screens) */}
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 h-dvh sticky top-0 bg-[var(--sidebar)] backdrop-blur-xl border-r border-[var(--card-border)] px-4 py-6">
        <div className="flex items-center justify-between gap-2 pl-2 mb-8">
          <button type="button" onClick={() => onNavigate('today')} className="text-left" aria-label="HSK Pocket, go to Today">
            <Wordmark />
          </button>
          {themeButton}
        </div>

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
                className={`w-full flex items-center gap-3 h-11 px-3 rounded-[13px] text-[14.5px] font-semibold transition-colors ${
                  isActive ? 'surface !rounded-[13px] text-slate-900' : 'text-slate-600 hover:text-slate-900 hover:bg-[var(--surface)] border border-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} strokeWidth={2} />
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

        <div className="mt-auto surface !rounded-[20px] p-4 flex items-center gap-3">
          <Seal size={44} state={stats.streakDays > 0 ? 'on' : 'off'}>
            <span className="font-sans font-extrabold text-[18px]">{stats.streakDays}</span>
          </Seal>
          <div className="min-w-0">
            <div className="text-[15px] font-extrabold text-slate-900 leading-tight">
              {stats.streakDays === 0 ? "No streak yet" : stats.streakDays === 1 ? "1 day streak" : `${stats.streakDays} day streak`}
            </div>
            <div className="text-[12px] text-slate-500 mt-0.5">
              {stats.streakDays > 0 ? 'Study today to add a stamp' : 'Study today to start one'}
            </div>
          </div>
        </div>
      </aside>

      {/* Phone / tablet top bar */}
      <header className="lg:hidden sticky top-0 z-30 glass border-b border-[var(--card-border)]">
        <div className="max-w-3xl mx-auto h-14 px-4 flex items-center justify-between gap-3">
          <button type="button" onClick={() => onNavigate('today')} aria-label="HSK Pocket, go to Today" className="flex items-center gap-2">
            <LogoMark className="w-7 h-7" />
            <span className="text-[15px] font-semibold tracking-tight">HSK Pocket</span>
          </button>
          <div className="flex items-center gap-2">
            {stats.streakDays > 0 && (
              <span className="flex items-center gap-1.5 h-8 pl-1 pr-2.5 rounded-full surface text-[13px] font-bold text-slate-800" title={`${stats.streakDays} day streak`}>
                <Seal size={24} state="on" className="!animate-none">
                  印
                </Seal>
                <span className="font-mono">{stats.streakDays}</span>
              </span>
            )}
            {themeButton}
            <LevelButton level={level} onChange={onChangeLevel} />
          </div>
        </div>
      </header>

      <main className="flex-1 min-w-0 pb-28 lg:pb-12">{children}</main>

      {/* Phone / tablet bottom tabs */}
      <nav aria-label="Main" className="lg:hidden fixed bottom-0 inset-x-0 z-30 glass border-t border-[var(--card-border)] pb-safe">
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
                className={`relative flex flex-col items-center justify-center gap-0.5 h-16 text-[11px] font-semibold ${
                  isActive ? 'text-indigo-700' : 'text-slate-500'
                }`}
              >
                <span className={`relative flex items-center justify-center w-14 h-8 rounded-full transition-colors ${isActive ? 'bg-indigo-50' : ''}`}>
                  <Icon className={`w-[22px] h-[22px] ${isActive ? 'text-indigo-600' : ''}`} strokeWidth={isActive ? 2.2 : 1.8} />
                  {t.id === 'today' && sessionLeft > 0 && (
                    <span className="absolute -top-0.5 right-1 min-w-4 h-4 px-1 rounded-full bg-indigo-600 text-white text-[10px] font-semibold flex items-center justify-center font-mono">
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
  <div className={`page-enter mx-auto px-4 sm:px-6 lg:px-10 pt-5 sm:pt-8 lg:pt-10 ${wide ? 'max-w-[1180px]' : 'max-w-4xl'}`}>{children}</div>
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
        <h1 className="text-[27px] sm:text-[32px] leading-tight font-extrabold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="text-[15px] text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  </div>
);
