import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, 
  Eye, 
  EyeOff, 
  Languages, 
  Gauge,
  GraduationCap,
  Zap,
  Menu,
  X,
  BookOpen,
  Layers,
  Headphones,
  BookMarked,
  PenTool,
  Mic,
  MessageSquareQuote,
  Gamepad2,
  BarChart3,
  ChevronRight,
  ChevronLeft,
  CheckCircle2
} from 'lucide-react';
import { AppSettings, UserStats, HSKLevel, TabType } from '../types';
import { HSK_LEVELS, getLevelConfig } from '../data/hskRegistry';
import { playSound } from '../utils/audio';
import appLogo from '../assets/images/hsk_pocket_master_logo_1787082879394.jpg';

export interface HeaderProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
  stats: UserStats;
  onOpenStats: () => void;
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  reviewDueCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onUpdateSettings,
  stats,
  onOpenStats,
  activeTab,
  onChangeTab,
  reviewDueCount = 0
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const goalProgress = Math.min(100, Math.round((stats.todayReviewedCount / stats.dailyGoal) * 100));
  const currentConfig = getLevelConfig(settings.currentLevel || 1);
  const isHSK2 = settings.currentLevel === 2;

  useEffect(() => {
    setMounted(true);
  }, []);

  // Check scroll position to show/hide scroll arrows
  const checkScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 6);
  }, []);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    checkScroll();
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });

    // Re-check after tab switch or render
    const timer = setTimeout(checkScroll, 100);

    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
      clearTimeout(timer);
    };
  }, [checkScroll, activeTab]);

  const scrollNav = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = 260;
    el.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth'
    });
    playSound('click');
  };

  // Lock body scroll when mobile hamburger drawer is open and support Escape key
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  // Auto-scroll active nav item into view when activeTab changes
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const activeBtn = el.querySelector(`#header-nav-${activeTab}`) as HTMLElement | null;
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [activeTab]);

  const cycleAudioSpeed = () => {
    const speeds = [0.75, 1.0, 1.25];
    const nextIdx = (speeds.indexOf(settings.audioSpeed) + 1) % speeds.length;
    onUpdateSettings({ audioSpeed: speeds[nextIdx] });
    playSound('click');
  };

  const handleSelectLevel = (level: HSKLevel) => {
    if (settings.currentLevel !== level) {
      onUpdateSettings({ currentLevel: level });
      playSound('click');
    }
  };

  const handleNavClick = (tab: TabType) => {
    onChangeTab(tab);
    playSound('click');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems: Array<{
    id: TabType;
    label: string;
    cnLabel: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: 'words', label: 'Vocabulary', cnLabel: '词汇', desc: 'Full word dictionary & flash cards', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', cnLabel: '卡片', desc: 'Spaced repetition: words return before you forget', icon: Layers, badge: reviewDueCount > 0 ? reviewDueCount : undefined },
    { id: 'listening', label: 'Listening Lab', cnLabel: '听力', desc: 'Tone discrimination & audio quizzes', icon: Headphones },
    { id: 'reading', label: 'Reading Passages', cnLabel: '阅读', desc: 'Graded sentences & comprehension', icon: BookMarked },
    { id: 'writing', label: 'Writing & Canvas', cnLabel: '书写', desc: 'Pinyin typing & free drawing practice', icon: PenTool },
    { id: 'speaking', label: 'Speech Coach', cnLabel: '口语', desc: 'Say words aloud (browser speech check, beta)', icon: Mic },
    { id: 'situations', label: 'Scenarios', cnLabel: '场景', desc: 'Real-world practical dialogues', icon: MessageSquareQuote },
    { id: 'games', label: 'Arcade Games', cnLabel: '游戏', desc: 'Speed match & character challenges', icon: Gamepad2 },
    { id: 'progress', label: 'Analytics & Stats', cnLabel: '统计', desc: 'Review progress & achievements', icon: BarChart3 },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)] transition-all">
        {/* Top Main Navigation Bar */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Left: Brand & Product Logo (Shrink-safe, never collides) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0">
            <div 
              className="relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-xl overflow-hidden shadow-xs shrink-0 select-none border border-slate-200/80 bg-slate-900"
            >
              <img 
                src={appLogo} 
                alt="HSK Pocket Master Logo" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="min-w-0 flex items-center gap-1.5">
              <h1 className="text-sm sm:text-base font-bold tracking-tight text-slate-900 truncate">
                <span className="hidden xs:inline">HSK Pocket Master</span>
                <span className="xs:hidden">HSK Master</span>
              </h1>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200/60 shrink-0">
                Free
              </span>
            </div>
          </div>

          {/* Center: Desktop HSK Level Segmented Switcher (Visible on lg: >= 1024px to prevent tablet crowding) */}
          <div className="hidden lg:flex items-center p-1 bg-slate-100/90 rounded-xl border border-slate-200/80 shadow-inner shrink-0">
            {HSK_LEVELS.map((lvl) => {
              const isSelected = settings.currentLevel === lvl.level;
              return (
                <motion.button
                  key={lvl.level}
                  id={`btn-select-hsk-${lvl.level}`}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleSelectLevel(lvl.level)}
                  className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer select-none ${
                    isSelected
                      ? lvl.level === 2
                        ? 'bg-white text-emerald-800 shadow-xs border border-emerald-100/80'
                        : 'bg-white text-indigo-900 shadow-xs border border-indigo-100/80'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  <GraduationCap className={`w-3.5 h-3.5 ${
                    isSelected 
                      ? lvl.level === 2 ? 'text-emerald-600' : 'text-indigo-600'
                      : 'text-slate-400'
                  }`} />
                  <span>{lvl.name}</span>
                  <span className={`text-[10px] font-mono px-1 py-0.2 rounded font-medium ${
                    isSelected 
                      ? lvl.level === 2 ? 'bg-emerald-50 text-emerald-700' : 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-400'
                  }`}>
                    {lvl.totalWords}w
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Right: Quick Tools, Streak, XP & Mobile Hamburger Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            
            {/* Desktop Study Controls (Visible on xl: >= 1280px to keep tablet views clean) */}
            <div className="hidden xl:flex items-center gap-1.5">
              {/* Audio Speed Selector */}
              <motion.button
                id="btn-audio-speed"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={cycleAudioSpeed}
                title={`Voice Speed: ${settings.audioSpeed}x (Click to cycle)`}
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200/90 shadow-2xs transition-all touch-manipulation cursor-pointer min-h-[36px]"
              >
                <Gauge className="w-3.5 h-3.5 text-indigo-600" />
                <span className="font-mono text-[11px] font-bold">{settings.audioSpeed}x</span>
              </motion.button>

              {/* Pinyin Toggle */}
              <motion.button
                id="btn-toggle-pinyin"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onUpdateSettings({ showPinyin: !settings.showPinyin });
                  playSound('click');
                }}
                title={settings.showPinyin ? 'Hide Pinyin' : 'Show Pinyin'}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all touch-manipulation cursor-pointer min-h-[36px] ${
                  settings.showPinyin
                    ? 'bg-indigo-50/80 text-indigo-700 border-indigo-200 shadow-2xs font-bold'
                    : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {settings.showPinyin ? <Eye className="w-3.5 h-3.5 text-indigo-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                <span>Pinyin</span>
              </motion.button>

              {/* Meaning Toggle */}
              <motion.button
                id="btn-toggle-english"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  onUpdateSettings({ showEnglish: !settings.showEnglish });
                  playSound('click');
                }}
                title={settings.showEnglish ? 'Hide English Meaning' : 'Show English Meaning'}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all touch-manipulation cursor-pointer min-h-[36px] ${
                  settings.showEnglish
                    ? 'bg-indigo-50/80 text-indigo-700 border-indigo-200 shadow-2xs font-bold'
                    : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Languages className={`w-3.5 h-3.5 ${settings.showEnglish ? 'text-indigo-600' : 'text-slate-400'}`} />
                <span>Meaning</span>
              </motion.button>
            </div>

            {/* Streak Counter (Shown on screens >= 480px) */}
            <motion.div 
              whileHover={{ scale: 1.04 }}
              title={`${stats.streakDays} Day Study Streak`}
              className="hidden sm:flex items-center gap-1 px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg bg-linear-to-r from-amber-500/10 to-orange-500/10 text-amber-900 border border-amber-500/20 text-xs font-bold shadow-2xs shrink-0 min-h-[36px]"
            >
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  rotate: [0, -5, 5, 0]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
              >
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              </motion.div>
              <span className="font-mono text-[11px] sm:text-xs">{stats.streakDays}d</span>
            </motion.div>

            {/* XP & Daily Goal Pill (Shown on screens >= 640px) */}
            <motion.button
              id="btn-open-progress-header"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNavClick('progress')}
              title="View Analytics & Learning Stats"
              className="hidden sm:flex items-center gap-1.5 sm:gap-2 bg-slate-900 hover:bg-slate-800 text-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg shadow-xs transition-all group touch-manipulation cursor-pointer shrink-0 min-h-[36px]"
            >
              <div className="flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span className="text-[11px] sm:text-xs font-bold font-mono text-amber-300">{stats.xp}</span>
                <span className="text-[9px] sm:text-[10px] text-slate-400 hidden md:inline">XP</span>
              </div>
              
              <div className="w-8 sm:w-12 h-1.5 bg-slate-700 rounded-full overflow-hidden hidden md:block">
                <motion.div 
                  className="h-full bg-linear-to-r from-indigo-400 to-emerald-400 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, goalProgress)}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                />
              </div>
            </motion.button>

            {/* Mobile / Tablet Hamburger Menu Button (Visible on screens < 768px) */}
            <button
              id="btn-header-hamburger"
              type="button"
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                playSound('click');
              }}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
              className={`md:hidden flex items-center justify-center rounded-xl border transition-all duration-200 min-h-[44px] min-w-[44px] p-2.5 touch-manipulation cursor-pointer shrink-0 ${
                mobileMenuOpen
                  ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-2 ring-slate-900/20'
                  : 'bg-white text-slate-700 hover:text-slate-900 border-slate-200 shadow-xs hover:bg-slate-50 active:scale-95'
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

          </div>
        </div>

        {/* Horizontal Navigation Links Bar with Left and Right Small Scroll Arrows */}
        <div className="block border-t border-slate-200 bg-white/80 backdrop-blur-md relative select-none">
          <div className="max-w-7xl mx-auto px-1.5 sm:px-4 flex items-center relative py-0.5 sm:py-1">
            
            {/* Small Left Scroll Arrow Button */}
            <div className="relative shrink-0 z-10 flex items-center">
              <button
                type="button"
                id="btn-nav-scroll-left"
                onClick={() => scrollNav('left')}
                title="Scroll navigation left"
                aria-label="Scroll navigation options left"
                className={`p-1 sm:p-1.5 rounded-lg border transition-all duration-150 flex items-center justify-center cursor-pointer touch-manipulation min-h-[28px] min-w-[28px] sm:min-h-[32px] sm:min-w-[32px] mr-0.5 sm:mr-1 ${
                  canScrollLeft
                    ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs active:scale-95'
                    : 'bg-slate-50/50 text-slate-300 border-slate-200/50 cursor-not-allowed opacity-35'
                }`}
                disabled={!canScrollLeft}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              {/* Left Gradient Fade Hint */}
              {canScrollLeft && (
                <div className="absolute left-full top-0 bottom-0 w-4 sm:w-6 bg-linear-to-r from-white/90 to-transparent pointer-events-none" />
              )}
            </div>

            {/* Scrollable Navigation Items Track */}
            <div 
              ref={scrollContainerRef}
              className="flex-1 flex items-center overflow-x-auto no-scrollbar gap-1 sm:gap-1.5 py-1 px-1 scroll-smooth"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <motion.button
                    key={item.id}
                    id={`header-nav-${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 shrink-0 cursor-pointer select-none ${
                      isActive
                        ? 'bg-[#4e38f5] text-white shadow-xs font-bold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/90'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'
                    }`} />
                    
                    <span>{item.label}</span>
                    
                    <span className={`text-[10px] font-medium px-1 py-0.2 rounded hidden sm:inline ${
                      isActive ? 'bg-[#3b27db] text-indigo-100' : 'text-slate-400 group-hover:text-slate-500'
                    }`}>
                      {item.cnLabel}
                    </span>

                    {item.badge && item.badge > 0 && (
                      <motion.span 
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ml-0.5 ${
                          isActive ? 'bg-indigo-500 text-white' : 'bg-indigo-600 text-white shadow-2xs'
                        }`}
                      >
                        {item.badge}
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Small Right Scroll Arrow Button */}
            <div className="relative shrink-0 z-10 flex items-center">
              {/* Right Gradient Fade Hint */}
              {canScrollRight && (
                <div className="absolute right-full top-0 bottom-0 w-4 sm:w-6 bg-linear-to-l from-white/90 to-transparent pointer-events-none" />
              )}

              <button
                type="button"
                id="btn-nav-scroll-right"
                onClick={() => scrollNav('right')}
                title="Scroll navigation right"
                aria-label="Scroll navigation options right"
                className={`p-1 sm:p-1.5 rounded-lg border transition-all duration-150 flex items-center justify-center cursor-pointer touch-manipulation min-h-[28px] min-w-[28px] sm:min-h-[32px] sm:min-w-[32px] ml-0.5 sm:ml-1 ${
                  canScrollRight
                    ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-2xs active:scale-95'
                    : 'bg-slate-50/50 text-slate-300 border-slate-200/50 cursor-not-allowed opacity-35'
                }`}
                disabled={!canScrollRight}
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Hamburger Navigation Modal / Drawer using React Portal */}
      {mounted && createPortal(
        <AnimatePresence>
          {mobileMenuOpen && (
            <div className="md:hidden fixed inset-0 z-9999 flex flex-col justify-start">
              
              {/* Backdrop Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
              />

              {/* Slide-Down Mobile Navigation Sheet */}
              <motion.div
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -30, opacity: 0 }}
                transition={{ type: 'spring', damping: 26, stiffness: 300 }}
                className="relative z-10 bg-white w-full shadow-2xl border-b border-slate-200 max-h-[92vh] flex flex-col overflow-hidden"
              >
                {/* Mobile Drawer Top Header */}
                <div className="px-4 py-3 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/20 shrink-0 bg-slate-800">
                      <img 
                        src={appLogo} 
                        alt="HSK Pocket Master Logo" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm">HSK Pocket Master</span>
                        <span className="text-[10px] font-mono px-1.5 py-0.2 bg-white/20 rounded text-amber-300 font-bold">
                          {stats.xp} XP
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400">
                        {currentConfig.name} • {stats.streakDays}d Streak
                      </p>
                    </div>
                  </div>

                  {/* Prominent Touch-friendly Close Button (min 44px) */}
                  <button
                    id="btn-close-mobile-menu"
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      playSound('click');
                    }}
                    aria-label="Close menu"
                    className="min-h-[44px] min-w-[44px] p-2 flex items-center justify-center rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 cursor-pointer active:scale-95 transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Level Switcher Section (min 44px touch targets) */}
                <div className="p-3 bg-slate-50 border-b border-slate-200 shrink-0">
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />
                      Select Curriculum
                    </span>
                    <span className="text-[11px] font-mono text-slate-600 font-semibold">
                      {currentConfig.totalWords} Words
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {HSK_LEVELS.map((lvl) => {
                      const isSelected = settings.currentLevel === lvl.level;
                      return (
                        <button
                          key={lvl.level}
                          id={`btn-mobile-level-${lvl.level}`}
                          type="button"
                          onClick={() => handleSelectLevel(lvl.level)}
                          className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold transition-all border flex items-center justify-between cursor-pointer active:scale-98 ${
                            isSelected
                              ? lvl.level === 2
                                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                                : 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${
                              isSelected ? 'bg-white' : lvl.level === 2 ? 'bg-emerald-500' : 'bg-indigo-500'
                            }`} />
                            <span>{lvl.name}</span>
                          </div>
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {lvl.totalWords}w
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Vertical Navigation List (Each row min-h-[50px] >= 44px) */}
                <div className="p-3 space-y-1.5 overflow-y-auto max-h-[48vh] overscroll-contain flex-1">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Learning Modules
                  </div>

                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`mobile-nav-item-${item.id}`}
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full min-h-[50px] px-3.5 py-2.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 cursor-pointer touch-manipulation active:scale-[0.98] ${
                          isActive
                            ? 'bg-[#4e38f5] text-white border-[#4e38f5] shadow-md font-bold'
                            : 'bg-white hover:bg-slate-50 active:bg-slate-100 text-slate-800 border-slate-200 shadow-2xs'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                            isActive 
                              ? 'bg-white/20 text-white' 
                              : 'bg-slate-100 text-slate-700 border border-slate-200'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-bold tracking-tight truncate">
                                {item.label}
                              </span>
                              <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded ${
                                isActive ? 'bg-[#3b27db] text-indigo-100' : 'bg-slate-100 text-slate-500'
                              }`}>
                                {item.cnLabel}
                              </span>
                            </div>
                            <p className={`text-[11px] truncate font-normal ${
                              isActive ? 'text-indigo-100' : 'text-slate-500'
                            }`}>
                              {item.desc}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {item.badge && item.badge > 0 && (
                            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-bold ${
                              isActive ? 'bg-white text-[#4e38f5]' : 'bg-[#4e38f5] text-white'
                            }`}>
                              {item.badge}
                            </span>
                          )}
                          {isActive ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Quick Study Preferences (min 44px touch targets) */}
                <div className="p-3 bg-slate-50 border-t border-slate-200 shrink-0 space-y-2">
                  <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Quick Controls
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {/* Voice Speed */}
                    <button
                      type="button"
                      onClick={cycleAudioSpeed}
                      className="min-h-[44px] flex flex-col items-center justify-center p-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 shadow-2xs active:bg-slate-100 cursor-pointer"
                    >
                      <div className="flex items-center gap-1 text-xs font-bold">
                        <Gauge className="w-3.5 h-3.5 text-indigo-600" />
                        <span>{settings.audioSpeed}x</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">Speed</span>
                    </button>

                    {/* Pinyin */}
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSettings({ showPinyin: !settings.showPinyin });
                        playSound('click');
                      }}
                      className={`min-h-[44px] flex flex-col items-center justify-center p-1.5 rounded-xl border shadow-2xs transition active:scale-98 cursor-pointer ${
                        settings.showPinyin
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-bold'
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs">
                        {settings.showPinyin ? <Eye className="w-3.5 h-3.5 text-indigo-600" /> : <EyeOff className="w-3.5 h-3.5 text-slate-400" />}
                        <span>{settings.showPinyin ? 'On' : 'Off'}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">Pinyin</span>
                    </button>

                    {/* Meaning */}
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSettings({ showEnglish: !settings.showEnglish });
                        playSound('click');
                      }}
                      className={`min-h-[44px] flex flex-col items-center justify-center p-1.5 rounded-xl border shadow-2xs transition active:scale-98 cursor-pointer ${
                        settings.showEnglish
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-bold'
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-1 text-xs">
                        <Languages className={`w-3.5 h-3.5 ${settings.showEnglish ? 'text-indigo-600' : 'text-slate-400'}`} />
                        <span>{settings.showEnglish ? 'On' : 'Off'}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-medium">Meaning</span>
                    </button>
                  </div>

                  {/* Close Menu Button */}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      playSound('click');
                    }}
                    className="w-full min-h-[44px] py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5 active:scale-98"
                  >
                    <X className="w-4 h-4" />
                    <span>Close Menu</span>
                  </button>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};
