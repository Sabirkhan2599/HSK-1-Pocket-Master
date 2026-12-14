import React, { useState, useMemo } from 'react';
import { Search, Volume2, Star, LayoutGrid, List, X } from 'lucide-react';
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

  const STATUS: Record<LearningStatus, { label: string; dot: string }> = {
    mastered: { label: 'Known well', dot: 'bg-emerald-500' },
    learning: { label: 'Learning', dot: 'bg-indigo-300' },
    difficult: { label: 'Hard', dot: 'bg-rose-400' },
    new: { label: 'Not started', dot: 'bg-slate-200' }
  };

  const statusDot = (status: LearningStatus) => (
    <span title={STATUS[status].label} className={`inline-block w-2 h-2 rounded-full ${STATUS[status].dot}`} />
  );

  const selectClass =
    'h-9 pl-3 pr-8 bg-white border border-slate-200 rounded-full text-[13px] font-medium text-slate-700 hover:border-slate-300 min-w-0';

  const hasFilters = selectedCategory !== 'all' || selectedStatus !== 'all' || selectedTone !== 'all' || searchQuery !== '';

  return (
    <div>
      {/* Search and filters */}
      <div className="mb-5 space-y-3">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-[18px] h-[18px] text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              id="input-vocab-search"
              type="search"
              placeholder="Search in characters, pinyin or English"
              aria-label={`Search ${words.length} HSK ${currentLevel} words`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-10 bg-white border border-slate-200 rounded-2xl text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <div className="flex items-center h-11 p-1 bg-slate-100 rounded-2xl shrink-0" role="radiogroup" aria-label="View">
            {(
              [
                ['grid', LayoutGrid, 'Tiles'],
                ['table', List, 'List']
              ] as const
            ).map(([id, Icon, label]) => (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={viewMode === id}
                aria-label={label}
                onClick={() => setViewMode(id)}
                className={`w-10 h-9 rounded-xl flex items-center justify-center ${
                  viewMode === id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          <select aria-label="Topic" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className={selectClass}>
            <option value="all">All topics</option>
            {availableCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <select aria-label="Progress" value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)} className={selectClass}>
            <option value="all">Any progress</option>
            <option value="favorites">Favourites</option>
            <option value="mastered">Known well</option>
            <option value="learning">Learning</option>
            <option value="difficult">Hard</option>
            <option value="new">Not started</option>
          </select>
          <select aria-label="Tone" value={selectedTone} onChange={(e) => setSelectedTone(e.target.value)} className={selectClass}>
            <option value="all">Any tone</option>
            <option value="1">1st tone (ā)</option>
            <option value="2">2nd tone (á)</option>
            <option value="3">3rd tone (ǎ)</option>
            <option value="4">4th tone (à)</option>
          </select>
          <select
            aria-label="Sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'id' | 'pinyin' | 'strokes' | 'status')}
            className={selectClass}
          >
            <option value="id">Syllabus order</option>
            <option value="pinyin">Pinyin A to Z</option>
            <option value="strokes">Fewest strokes</option>
            <option value="status">Hardest first</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-[13px] text-slate-500 px-0.5">
          <span>
            <span className="font-mono text-slate-800">{filteredWords.length}</span> of {words.length} words
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedStatus('all');
                setSelectedTone('all');
              }}
              className="font-medium text-slate-600 hover:text-slate-900"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5 sm:gap-3">
          {filteredWords.map((word) => {
            const prog = progressMap[word.id];
            const status = prog?.status || 'new';
            const isFav = prog?.isFavorite || false;
            return (
              <div
                key={word.id}
                id={`word-card-${word.id}`}
                role="button"
                tabIndex={0}
                onClick={() => onSelectWord(word)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelectWord(word))}
                className="group relative bg-white border border-slate-200/90 rounded-[18px] p-3.5 pt-3 hover:border-slate-300 transition-colors cursor-pointer select-none"
              >
                <div className="flex items-center justify-between h-7">
                  {statusDot(status)}
                  <div className="flex items-center -mr-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(word.id);
                      }}
                      aria-label={isFav ? `Remove ${word.hanzi} from favourites` : `Add ${word.hanzi} to favourites`}
                      aria-pressed={isFav}
                      className={`w-7 h-7 rounded-full flex items-center justify-center ${
                        isFav ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => handlePlayAudio(e, word.hanzi)}
                      aria-label={`Play ${word.hanzi}`}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="text-center pt-1 pb-2">
                  <div className="text-[30px] sm:text-[34px] leading-tight font-medium text-slate-900 font-hanzi">{word.hanzi}</div>
                  <div className="text-[14px] text-indigo-700 mt-1">{word.pinyin}</div>
                  <div className="text-[13px] text-slate-500 mt-0.5 line-clamp-1" title={word.english}>
                    {word.english}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[20px] border border-slate-200/90 overflow-hidden divide-y divide-slate-100">
          {filteredWords.map((word) => {
            const prog = progressMap[word.id];
            const status = prog?.status || 'new';
            const isFav = prog?.isFavorite || false;
            return (
              <div
                key={word.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectWord(word)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onSelectWord(word))}
                className="flex items-center gap-3 sm:gap-4 px-4 py-3 hover:bg-slate-50 cursor-pointer"
              >
                {statusDot(status)}
                <span className="w-16 sm:w-24 shrink-0 text-[20px] font-medium text-slate-900 font-hanzi whitespace-nowrap">{word.hanzi}</span>
                <span className="w-20 sm:w-28 shrink-0 text-[14px] text-indigo-700 truncate">{word.pinyin}</span>
                <span className="flex-1 min-w-0 text-[14px] text-slate-600 truncate" title={word.english}>
                  {word.english}
                </span>
                <span className="hidden md:block w-40 text-[13px] text-slate-400 truncate">{word.category}</span>
                <button
                  type="button"
                  onClick={(e) => handlePlayAudio(e, word.hanzi)}
                  aria-label={`Play ${word.hanzi}`}
                  className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-800 hover:bg-slate-100"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(word.id);
                  }}
                  aria-label={isFav ? `Remove ${word.hanzi} from favourites` : `Add ${word.hanzi} to favourites`}
                  aria-pressed={isFav}
                  className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center ${
                    isFav ? 'text-amber-500' : 'text-slate-300 hover:text-slate-500'
                  }`}
                >
                  <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {filteredWords.length === 0 && (
        <div className="bg-white rounded-[20px] p-10 text-center border border-slate-200/90">
          <h3 className="text-[17px] font-semibold text-slate-900">No words match</h3>
          <p className="text-[14px] text-slate-500 mt-1">Try a different search, or clear the filters.</p>
        </div>
      )}
    </div>
  );
};
