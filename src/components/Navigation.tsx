import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Layers, 
  Headphones, 
  BookMarked, 
  PenTool, 
  Mic, 
  MessageSquareQuote, 
  Gamepad2, 
  BarChart3,
  Sparkles,
  ChevronUp,
  X
} from 'lucide-react';
import { TabType } from '../types';
import { playSound } from '../utils/audio';

interface NavigationProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  reviewDueCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onChangeTab,
  reviewDueCount
}) => {
  const [showPracticeMenu, setShowPracticeMenu] = useState(false);

  const practiceSubTabs: Array<{ 
    id: TabType; 
    label: string; 
    cnLabel: string;
    icon: React.ComponentType<{ className?: string }>; 
    desc: string 
  }> = [
    { id: 'listening', label: 'Listening Lab', cnLabel: '听力训练', icon: Headphones, desc: 'Aural tone tests & sentence dictation' },
    { id: 'reading', label: 'Reading Passages', cnLabel: '阅读理解', icon: BookMarked, desc: 'Fill-in-blanks & comprehension quizzes' },
    { id: 'writing', label: 'Writing & Canvas', cnLabel: '汉字书写', icon: PenTool, desc: 'Interactive stroke tracing & pinyin typing' },
    { id: 'speaking', label: 'Speech Coach', cnLabel: '口语跟读', icon: Mic, desc: 'Real-time pronunciation accuracy grading' },
    { id: 'situations', label: 'Daily Scenarios', cnLabel: '情景对话', icon: MessageSquareQuote, desc: 'Practical dialogues with native audio' },
  ];

  const isPracticeActive = ['listening', 'reading', 'writing', 'speaking', 'situations'].includes(activeTab);

  const handleTabSelect = (tab: TabType) => {
    onChangeTab(tab);
    playSound('click');
    setShowPracticeMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Mobile Footer Bar Navigation Dock (Visible on Mobile < 640px) */}
      <nav 
        id="mobile-bottom-nav"
        aria-label="Mobile Navigation Dock"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-slate-200/90 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-2 py-1.5"
      >
        <div className="grid grid-cols-5 gap-1 items-center max-w-md mx-auto">
          {/* 1. Words */}
          <motion.button
            id="mobile-nav-words"
            whileTap={{ scale: 0.92 }}
            onClick={() => handleTabSelect('words')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition cursor-pointer ${
              activeTab === 'words' ? 'text-indigo-600 font-bold bg-indigo-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] leading-tight font-medium">Words</span>
          </motion.button>

          {/* 2. Flashcards */}
          <motion.button
            id="mobile-nav-flashcards"
            whileTap={{ scale: 0.92 }}
            onClick={() => handleTabSelect('flashcards')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition relative cursor-pointer ${
              activeTab === 'flashcards' ? 'text-indigo-600 font-bold bg-indigo-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="relative">
              <Layers className="w-5 h-5" />
              {reviewDueCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 bg-indigo-600 text-white text-[9px] px-1.5 py-0.2 rounded-full font-bold font-mono shadow-2xs">
                  {reviewDueCount}
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight font-medium">Cards</span>
          </motion.button>

          {/* 3. Practice Hub Button (Opens interactive sheet modal) */}
          <motion.button
            id="mobile-nav-practice"
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setShowPracticeMenu(!showPracticeMenu);
              playSound('click');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition relative cursor-pointer ${
              isPracticeActive ? 'text-indigo-600 font-bold bg-indigo-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="relative">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              {showPracticeMenu && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
              )}
            </div>
            <span className="text-[10px] leading-tight font-medium flex items-center gap-0.5">
              Practice
              <ChevronUp className={`w-3 h-3 transition-transform duration-200 ${showPracticeMenu ? 'rotate-180' : ''}`} />
            </span>
          </motion.button>

          {/* 4. Arcade Games */}
          <motion.button
            id="mobile-nav-games"
            whileTap={{ scale: 0.92 }}
            onClick={() => handleTabSelect('games')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition cursor-pointer ${
              activeTab === 'games' ? 'text-indigo-600 font-bold bg-indigo-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span className="text-[10px] leading-tight font-medium">Arcade</span>
          </motion.button>

          {/* 5. Progress Analytics */}
          <motion.button
            id="mobile-nav-progress"
            whileTap={{ scale: 0.92 }}
            onClick={() => handleTabSelect('progress')}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition cursor-pointer ${
              activeTab === 'progress' ? 'text-indigo-600 font-bold bg-indigo-50/80' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-[10px] leading-tight font-medium">Stats</span>
          </motion.button>
        </div>
      </nav>

      {/* Practice Mobile Drawer Sheet Modal */}
      <AnimatePresence>
        {showPracticeMenu && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowPracticeMenu(false)}
            className="sm:hidden fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex flex-col justify-end p-3"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xl space-y-3 mb-16"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span className="text-sm font-bold text-slate-900">Training Modules</span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPracticeMenu(false)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {practiceSubTabs.map((sub) => {
                  const SubIcon = sub.icon;
                  const isCurrent = activeTab === sub.id;
                  return (
                    <motion.button
                      key={sub.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleTabSelect(sub.id)}
                      className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition cursor-pointer ${
                        isCurrent
                          ? 'bg-[#4e38f5] border-[#4e38f5] text-white shadow-md'
                          : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isCurrent ? 'bg-white/20 text-white' : 'bg-white text-slate-700 border border-slate-200'
                      }`}>
                        <SubIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold">{sub.label}</span>
                          <span className={`text-[10px] ${isCurrent ? 'text-indigo-100' : 'text-slate-400'}`}>
                            {sub.cnLabel}
                          </span>
                        </div>
                        <div className={`text-[11px] truncate ${isCurrent ? 'text-indigo-100' : 'text-slate-500'}`}>
                          {sub.desc}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
