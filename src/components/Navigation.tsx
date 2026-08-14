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

export type TabType = 
  | 'words'
  | 'flashcards'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'speaking'
  | 'situations'
  | 'games'
  | 'progress';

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

  const tabs: Array<{ id: TabType; label: string; cnLabel: string; icon: React.ComponentType<{ className?: string }>; badge?: number }> = [
    { id: 'words', label: 'Words', cnLabel: '词汇', icon: BookOpen },
    { id: 'flashcards', label: 'Flashcards', cnLabel: '卡片', icon: Layers, badge: reviewDueCount > 0 ? reviewDueCount : undefined },
    { id: 'listening', label: 'Listening', cnLabel: '听力', icon: Headphones },
    { id: 'reading', label: 'Reading', cnLabel: '阅读', icon: BookMarked },
    { id: 'writing', label: 'Writing', cnLabel: '书写', icon: PenTool },
    { id: 'speaking', label: 'Speaking', cnLabel: '口语', icon: Mic },
    { id: 'situations', label: 'Daily Life', cnLabel: '场景', icon: MessageSquareQuote },
    { id: 'games', label: 'Games', cnLabel: '游戏', icon: Gamepad2 },
    { id: 'progress', label: 'Progress', cnLabel: '统计', icon: BarChart3 },
  ];

  const practiceSubTabs: Array<{ id: TabType; label: string; icon: React.ComponentType<{ className?: string }>; desc: string }> = [
    { id: 'listening', label: 'Listening Lab', icon: Headphones, desc: 'Audio tone & meaning training' },
    { id: 'reading', label: 'Reading Passages', icon: BookMarked, desc: 'Sentence comprehension & speed' },
    { id: 'writing', label: 'Writing & Tracing', icon: PenTool, desc: 'Pinyin tone keyboard & character canvas' },
    { id: 'speaking', label: 'Speaking & Mic', icon: Mic, desc: 'Pronunciation accuracy coach' },
    { id: 'situations', label: 'Daily Life Scenarios', icon: MessageSquareQuote, desc: 'Real-world practical dialogues' },
  ];

  const isPracticeActive = ['listening', 'reading', 'writing', 'speaking', 'situations'].includes(activeTab);

  return (
    <>
      {/* Top Navigation Bar with Even Spacing & Animated Tabs */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-[51px] sm:top-[57px] z-20 shadow-2xs">
        <div className="max-w-7xl mx-auto px-3 sm:px-6">
          <div className="flex items-center overflow-x-auto no-scrollbar gap-2 sm:gap-2.5 py-2.5 px-0.5 scroll-smooth">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => onChangeTab(tab.id)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  className={`group relative flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-200 shrink-0 border touch-manipulation min-h-[38px] cursor-pointer select-none ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs shadow-indigo-600/20 font-bold'
                      : 'bg-slate-50 hover:bg-white text-slate-700 hover:text-indigo-900 border-slate-200/80 hover:border-indigo-300 shadow-2xs'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-lg flex items-center justify-center transition-colors ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-slate-600 group-hover:text-indigo-600 border border-slate-200/80 shadow-2xs'
                  }`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  
                  <span>{tab.label}</span>
                  
                  <span className={`text-[10px] font-medium hidden md:inline px-1 py-0.2 rounded ${
                    isActive ? 'bg-indigo-700/60 text-indigo-100' : 'text-slate-400 group-hover:text-slate-600'
                  }`}>
                    {tab.cnLabel}
                  </span>

                  {tab.badge && tab.badge > 0 && (
                    <motion.span 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ml-0.5 ${
                        isActive ? 'bg-white text-indigo-700' : 'bg-indigo-600 text-white shadow-2xs'
                      }`}
                    >
                      {tab.badge}
                    </motion.span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-lg px-2 py-1.5">
        <div className="grid grid-cols-5 gap-1 items-center">
          {/* 1. Words */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setShowPracticeMenu(false);
              onChangeTab('words');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition ${
              activeTab === 'words' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] leading-tight font-medium">Words</span>
          </motion.button>

          {/* 2. Flashcards */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setShowPracticeMenu(false);
              onChangeTab('flashcards');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition relative ${
              activeTab === 'flashcards' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="relative">
              <Layers className="w-5 h-5" />
              {reviewDueCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-indigo-600 text-white text-[9px] px-1 py-0.2 rounded-full font-bold">
                  {reviewDueCount}
                </span>
              )}
            </div>
            <span className="text-[10px] leading-tight font-medium">Cards</span>
          </motion.button>

          {/* 3. Practice Hub Button */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setShowPracticeMenu(!showPracticeMenu)}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition relative ${
              isPracticeActive ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <div className="relative">
              <Sparkles className="w-5 h-5" />
              {showPracticeMenu && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-indigo-600 rounded-full animate-ping" />
              )}
            </div>
            <span className="text-[10px] leading-tight font-medium flex items-center gap-0.5">
              Practice
              <ChevronUp className={`w-3 h-3 transition-transform ${showPracticeMenu ? 'rotate-180' : ''}`} />
            </span>
          </motion.button>

          {/* 4. Games */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setShowPracticeMenu(false);
              onChangeTab('games');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition ${
              activeTab === 'games' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span className="text-[10px] leading-tight font-medium">Games</span>
          </motion.button>

          {/* 5. Progress Stats */}
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              setShowPracticeMenu(false);
              onChangeTab('progress');
            }}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 px-1 rounded-xl transition ${
              activeTab === 'progress' ? 'text-indigo-600 font-bold bg-indigo-50/70' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <BarChart3 className="w-5 h-5" />
            <span className="text-[10px] leading-tight font-medium">Stats</span>
          </motion.button>
        </div>
      </div>

      {/* Practice Mobile Drawer Sheet */}
      <AnimatePresence>
        {showPracticeMenu && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="sm:hidden fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex flex-col justify-end p-3"
          >
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xl space-y-3 mb-16"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span className="text-sm font-bold text-slate-900">Select Practice Mode</span>
                </div>
                <button
                  onClick={() => setShowPracticeMenu(false)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200"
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
                      onClick={() => {
                        onChangeTab(sub.id);
                        setShowPracticeMenu(false);
                      }}
                      className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition ${
                        isCurrent
                          ? 'bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs'
                          : 'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isCurrent ? 'bg-indigo-600 text-white' : 'bg-white text-slate-700 border border-slate-200'
                      }`}>
                        <SubIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold">{sub.label}</div>
                        <div className="text-[11px] text-slate-500 truncate">{sub.desc}</div>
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
