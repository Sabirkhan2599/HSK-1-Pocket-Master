import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Volume2, 
  Star, 
  Filter, 
  SlidersHorizontal, 
  LayoutGrid, 
  List, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  HelpCircle,
  Eye,
  EyeOff,
  Sparkles,
  X,
  Layers,
  ChevronDown
} from 'lucide-react';
import { HSKWord, WordProgress, LearningStatus, AppSettings } from '../types';
import { speakChinese, playSound } from '../utils/audio';

interface WordListProps {
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  settings: AppSettings;
  onSelectWord: (word: HSKWord) => void;
  onToggleFavorite: (wordId: number) => void;
  onUpdateStatus: (wordId: number, status: LearningStatus) => void;
}

export const WordList: React.FC<WordListProps> = ({
  words,
  progressMap,
  settings,
  onSelectWord,
  onToggleFavorite,
  onUpdateStatus
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedTone, setSelectedTone] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'id' | 'pinyin' | 'strokes' | 'status'>('id');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const currentLevel = settings.currentLevel || 1;

  // Dynamically extract categories present in current words
  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    words.forEach((w) => {
      if (w.category) set.add(w.category);
    });
    return Array.from(set);
  }, [words]);

  // Filtered & Sorted words
  const filteredWords = useMemo(() => {
    return words.filter((w) => {
      const prog = progressMap[w.id];
      const status = prog?.status || 'new';
      const isFav = prog?.isFavorite || false;

      // Category filter
      if (selectedCategory !== 'all' && w.category !== selectedCategory) {
        return false;
      }

      // Status filter
      if (selectedStatus === 'favorites' && !isFav) return false;
      if (selectedStatus !== 'all' && selectedStatus !== 'favorites' && status !== selectedStatus) {
        return false;
      }

      // Tone filter
      if (selectedTone !== 'all') {
        const targetTone = parseInt(selectedTone, 10);
        if (!w.tones.includes(targetTone)) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          w.hanzi.includes(q) ||
          w.pinyin.toLowerCase().includes(q) ||
          w.english.toLowerCase().includes(q) ||
          w.partOfSpeech.toLowerCase().includes(q) ||
          String(w.id) === q;
        if (!matches) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'id') return a.id - b.id;
      if (sortBy === 'pinyin') return a.pinyin.localeCompare(b.pinyin);
      if (sortBy === 'strokes') return (a.strokes || 0) - (b.strokes || 0);
      if (sortBy === 'status') {
        const statusOrder: Record<string, number> = { difficult: 0, learning: 1, new: 2, mastered: 3 };
        const statusA = progressMap[a.id]?.status || 'new';
        const statusB = progressMap[b.id]?.status || 'new';
        return statusOrder[statusA] - statusOrder[statusB];
      }
      return 0;
    });
  }, [words, progressMap, selectedCategory, selectedStatus, selectedTone, searchQuery, sortBy]);

  const handlePlayAudio = (e: React.MouseEvent, hanzi: string) => {
    e.stopPropagation();
    speakChinese(hanzi, settings.audioSpeed);
  };

  const getStatusBadge = (status: LearningStatus) => {
    switch (status) {
      case 'mastered':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200/80">
            <CheckCircle2 className="w-2.5 h-2.5" />
            Mastered
          </span>
        );
      case 'learning':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/80">
            <Clock className="w-2.5 h-2.5" />
            Learning
          </span>
        );
      case 'difficult':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200/80">
            <AlertCircle className="w-2.5 h-2.5" />
            Difficult
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/80">
            New
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* SaaS Command & Control Filter Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.03)] space-y-3.5">
        {/* Search Bar + Controls */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="input-vocab-search"
              type="text"
              placeholder={`Search ${words.length} HSK ${currentLevel} words (e.g. 你好, nǐ hǎo, hello)...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-12 py-2 bg-slate-50/80 hover:bg-slate-50 border border-slate-200/90 rounded-xl text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-slate-900 focus:bg-white text-slate-900 transition-all font-medium"
            />
            {searchQuery ? (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-700 bg-slate-200 rounded-full w-4 h-4 flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
            ) : (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center">
                <span className="kbd-shortcut text-[10px] py-0.5 px-1.5 font-mono text-slate-400 border-slate-200">/</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="text-xs font-semibold text-slate-500">
              Showing <span className="text-slate-900 font-mono font-bold">{filteredWords.length}</span> <span className="text-slate-400">/ {words.length}</span>
            </div>

            {/* View Mode Switcher */}
            <div className="flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
              <button
                id="btn-view-grid"
                onClick={() => setViewMode('grid')}
                title="Grid View"
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
              <button
                id="btn-view-table"
                onClick={() => setViewMode('table')}
                title="Table List View"
                className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                  viewMode === 'table' ? 'bg-white text-slate-900 shadow-sm font-bold' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <List className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5 pt-0.5">
          {/* Category Filter */}
          <div className="min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 truncate">
              Category
            </label>
            <select
              id="select-category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full py-1.5 px-2 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-slate-900 focus:outline-hidden cursor-pointer truncate"
            >
              <option value="all">All Categories ({words.length})</option>
              {availableCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 truncate">
              Status
            </label>
            <select
              id="select-status-filter"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full py-1.5 px-2 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-slate-900 focus:outline-hidden cursor-pointer truncate"
            >
              <option value="all">All Statuses</option>
              <option value="favorites">★ Favorites Only</option>
              <option value="mastered">✓ Mastered</option>
              <option value="learning">● In Learning</option>
              <option value="difficult">▲ Difficult / Due</option>
              <option value="new">○ New Words</option>
            </select>
          </div>

          {/* Tone Filter */}
          <div className="min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 truncate">
              Tone Filter
            </label>
            <select
              id="select-tone-filter"
              value={selectedTone}
              onChange={(e) => setSelectedTone(e.target.value)}
              className="w-full py-1.5 px-2 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-slate-900 focus:outline-hidden cursor-pointer truncate"
            >
              <option value="all">All 4 Tones</option>
              <option value="1">1st Tone (ā ē ī)</option>
              <option value="2">2nd Tone (á é í)</option>
              <option value="3">3rd Tone (ǎ ě ǐ)</option>
              <option value="4">4th Tone (à è ì)</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1 truncate">
              Sort Order
            </label>
            <select
              id="select-sort-by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'id' | 'pinyin' | 'strokes' | 'status')}
              className="w-full py-1.5 px-2 bg-slate-50 hover:bg-slate-100/70 border border-slate-200/90 rounded-xl text-xs font-medium text-slate-800 focus:ring-2 focus:ring-slate-900 focus:outline-hidden cursor-pointer truncate"
            >
              <option value="id">Index (#1 → #{words.length})</option>
              <option value="pinyin">Pinyin (A-Z)</option>
              <option value="strokes">Stroke Count</option>
              <option value="status">Status (difficult first)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
          {filteredWords.map((word) => {
            const prog = progressMap[word.id];
            const status = prog?.status || 'new';
            const isFav = prog?.isFavorite || false;

            return (
              <motion.div
                key={word.id}
                id={`word-card-${word.id}`}
                onClick={() => onSelectWord(word)}
                whileHover={{ y: -2, transition: { duration: 0.15 } }}
                whileTap={{ scale: 0.98 }}
                className="group saas-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative select-none touch-manipulation cursor-pointer"
              >
                {/* Card Top Row */}
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-mono tracking-tight">
                      #{word.id}
                    </span>
                    {getStatusBadge(status)}
                  </div>

                  <div className="flex items-center gap-1">
                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(word.id);
                        playSound('click');
                      }}
                      title={isFav ? 'Favorited' : 'Favorite'}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isFav ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => handlePlayAudio(e, word.hanzi)}
                      title="Play Pronunciation"
                      className="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 active:bg-indigo-100 transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </motion.button>
                  </div>
                </div>

                {/* Card Center: Characters & Pronunciation */}
                <div className="my-2.5 text-center py-1">
                  <div className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight font-hanzi group-hover:text-indigo-600 transition-colors">
                    {word.hanzi}
                  </div>

                  {settings.showPinyin ? (
                    <div className="text-xs sm:text-sm font-semibold text-indigo-600 mt-1">
                      {word.pinyin}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-300 mt-1 font-mono italic">
                      [Pinyin hidden]
                    </div>
                  )}

                  {settings.showEnglish ? (
                    <div className="text-xs font-medium text-slate-600 mt-1 line-clamp-1">
                      {word.english}
                    </div>
                  ) : (
                    <div className="text-xs text-slate-300 mt-1 italic">
                      [Meaning hidden]
                    </div>
                  )}
                </div>

                {/* Card Bottom: Category & Meta Info */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="truncate max-w-[130px] font-medium text-slate-600">
                    {word.category}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {word.strokes && (
                      <span className="text-[10px] font-mono text-slate-400">
                        {word.strokes}s
                      </span>
                    )}
                    <span className="text-slate-400 capitalize">
                      {word.partOfSpeech}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Table / List View */
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div className="w-full overflow-x-hidden">
            <table className="w-full table-fixed sm:table-auto text-left text-xs text-slate-700">
              <thead className="bg-slate-50/80 border-b border-slate-200/90 text-slate-400 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-2 sm:px-4 w-8 sm:w-12 text-center sm:text-left">#</th>
                  <th className="py-3 px-2 sm:px-4 w-14 sm:w-28 font-semibold">Hanzi</th>
                  <th className="py-3 px-1 sm:px-4 w-16 sm:w-28 font-semibold">Pinyin</th>
                  <th className="py-3 px-2 sm:px-4 font-semibold">Meaning</th>
                  <th className="py-3 px-4 hidden md:table-cell w-28 font-semibold">Category</th>
                  <th className="py-3 px-4 hidden lg:table-cell w-28 font-semibold">Status</th>
                  <th className="py-3 px-2 sm:px-4 w-16 sm:w-24 text-right font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredWords.map((word) => {
                  const prog = progressMap[word.id];
                  const status = prog?.status || 'new';
                  const isFav = prog?.isFavorite || false;

                  return (
                    <tr
                      key={word.id}
                      onClick={() => onSelectWord(word)}
                      className="hover:bg-slate-50/80 transition-colors cursor-pointer active:bg-slate-100"
                    >
                      <td className="py-2.5 px-2 sm:px-4 font-mono text-[11px] text-slate-400 text-center sm:text-left">
                        {word.id}
                      </td>
                      <td className="py-2.5 px-2 sm:px-4 font-bold text-slate-900 text-base sm:text-lg whitespace-nowrap font-hanzi">
                        {word.hanzi}
                      </td>
                      <td className="py-2.5 px-1 sm:px-4 font-semibold text-indigo-600 text-xs sm:text-sm whitespace-nowrap">
                        {settings.showPinyin ? word.pinyin : '••••'}
                      </td>
                      <td className="py-2.5 px-2 sm:px-4 font-medium text-slate-700 text-xs sm:text-sm truncate max-w-0">
                        <span className="truncate block" title={word.english}>
                          {settings.showEnglish ? word.english : '••••'}
                        </span>
                      </td>
                      <td className="py-2.5 px-4 text-slate-500 hidden md:table-cell text-xs font-medium">
                        {word.category}
                      </td>
                      <td className="py-2.5 px-4 hidden lg:table-cell">
                        {getStatusBadge(status)}
                      </td>
                      <td className="py-2.5 px-2 sm:px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={(e) => handlePlayAudio(e, word.hanzi)}
                            title="Play Audio"
                            className="p-1 sm:p-1.5 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleFavorite(word.id);
                              playSound('click');
                            }}
                            title={isFav ? 'Favorited' : 'Favorite'}
                            className={`p-1 sm:p-1.5 rounded-lg transition-colors cursor-pointer ${
                              isFav ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'
                            }`}
                          >
                            <Star className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty Search State */}
      {filteredWords.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border border-slate-200/90 shadow-sm space-y-3">
          <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No words match your filters</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try resetting your search query, tone selection, or category filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setSelectedStatus('all');
              setSelectedTone('all');
            }}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
};
