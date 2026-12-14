import React, { useState, useEffect } from 'react';
import { 
  MessageSquareQuote, 
  Volume2, 
  Play, 
  Pause, 
  Sparkles, 
  BookOpen, 
  Eye, 
  EyeOff, 
  Languages 
} from 'lucide-react';
import { SituationDialogue, HSKWord, AppSettings } from '../types';
import { SITUATIONAL_PACKS } from '../data/situations';
import { getLevelStyle } from '../data/hskRegistry';
import { speakChinese, playSound } from '../utils/audio';
import { ScrollableRow } from './ScrollableRow';

interface SituationalPackProps {
  words: HSKWord[];
  settings: AppSettings;
  onSelectWord: (word: HSKWord) => void;
  onRewardXP: (xp: number) => void;
  /** Dialogue to open first (e.g. the one suggested on the Today screen). */
  initialDialogueId?: string;
}

export const SituationalPack: React.FC<SituationalPackProps> = ({
  words,
  settings,
  onSelectWord,
  onRewardXP,
  initialDialogueId
}) => {
  const currentLevel = settings.currentLevel || 1;

  // Filter or prioritize dialogues by current level
  const relevantDialogues = SITUATIONAL_PACKS.filter((s) => {
    if (!s.level) return currentLevel === 1;
    return s.level === currentLevel;
  });

  const displayPacks = relevantDialogues.length > 0 ? relevantDialogues : SITUATIONAL_PACKS;

  const [selectedSituationId, setSelectedSituationId] = useState<string>(
    initialDialogueId && displayPacks.some((p) => p.id === initialDialogueId) ? initialDialogueId : displayPacks[0].id
  );
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  const [showPinyin, setShowPinyin] = useState(true);
  const [showEnglish, setShowEnglish] = useState(true);

  // When level changes, reset selected situation to match the current level
  useEffect(() => {
    if (displayPacks.length > 0 && !displayPacks.some((p) => p.id === selectedSituationId)) {
      setSelectedSituationId(displayPacks[0].id);
    }
  }, [currentLevel, displayPacks, selectedSituationId]);

  const currentDialogue = SITUATIONAL_PACKS.find((s) => s.id === selectedSituationId) || displayPacks[0];
  // Dialogues without a level are HSK 1 dialogues.
  const dialogueLevel = currentDialogue.level || 1;
  const levelStyle = getLevelStyle(dialogueLevel);
  // There are no HSK 3 or HSK 4 dialogues yet, so those levels review the HSK 1-2 ones.
  const showingReviewDialogues = relevantDialogues.length === 0;

  const handlePlayLine = async (lineIdx: number, text: string) => {
    setActiveLineIndex(lineIdx);
    await speakChinese(text, settings.audioSpeed);
    setActiveLineIndex(null);
  };

  const handlePlayFullDialogue = async () => {
    if (isPlayingFull) {
      setIsPlayingFull(false);
      window.speechSynthesis?.cancel();
      return;
    }

    setIsPlayingFull(true);
    for (let i = 0; i < currentDialogue.lines.length; i++) {
      setActiveLineIndex(i);
      await speakChinese(currentDialogue.lines[i].hanzi, settings.audioSpeed);
      await new Promise((r) => setTimeout(r, 600));
    }
    setActiveLineIndex(null);
    setIsPlayingFull(false);
    onRewardXP(25);
  };

  const handleWordChipClick = (wordId: number) => {
    const found = words.find((w) => w.id === wordId);
    if (found) {
      onSelectWord(found);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Category Horizontal Scroll Cards */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs space-y-2">
        <div className="flex items-center justify-between">
          <div className="text-xs font-semibold text-slate-400">
            {showingReviewDialogues
              ? `HSK ${currentLevel} dialogues are coming soon. Review these HSK 1-2 dialogues:`
              : `Choose a dialogue`}
          </div>
          <span className="text-[12px] text-slate-500">
            {displayPacks.length} at HSK {currentLevel}
          </span>
        </div>
        <ScrollableRow idPrefix="scenarios-list" ariaLabel="Situational Dialogues" contentClassName="gap-2 py-0.5">
          {displayPacks.map((sit) => {
            const isSelected = sit.id === currentDialogue.id;
            return (
              <button
                key={sit.id}
                onClick={() => {
                  setSelectedSituationId(sit.id);
                  setActiveLineIndex(null);
                  setIsPlayingFull(false);
                  playSound('click');
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition shrink-0 cursor-pointer select-none ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{sit.title}</span>
                <span className="text-[12px] opacity-80">({sit.titleEn})</span>
              </button>
            );
          })}
        </ScrollableRow>
      </div>

      {/* Main Dialogue Box */}
      <div className="bg-white rounded-[20px] p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        {/* Dialogue Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className={`px-2.5 py-0.5 rounded-full border text-xs font-semibold ${levelStyle.badge}`}>
                HSK {dialogueLevel} Scenario
              </span>
              <span className="text-xs font-medium text-slate-500">{currentDialogue.category}</span>
            </div>
            <h2 className="text-2xl font-semibold text-slate-900 mt-1">
              {currentDialogue.title} · {currentDialogue.titleEn}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{currentDialogue.description}</p>
          </div>

          {/* Action Bar */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePlayFullDialogue}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shadow-xs transition cursor-pointer select-none ${
                isPlayingFull
                  ? `${levelStyle.solid} animate-pulse`
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {isPlayingFull ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
              <span>{isPlayingFull ? 'Pause Dialogue' : 'Play Full Audio'}</span>
            </button>

            <button
              onClick={() => setShowPinyin(!showPinyin)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                showPinyin ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}
              title="Toggle Pinyin"
            >
              {showPinyin ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setShowEnglish(!showEnglish)}
              className={`p-2 rounded-xl border transition cursor-pointer ${
                showEnglish ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-slate-50 text-slate-400 border-slate-200'
              }`}
              title="Toggle English Translation"
            >
              <Languages className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dialogue Chat Messages */}
        <div className="space-y-4">
          {currentDialogue.lines.map((line, idx) => {
            const isSpeakerA = idx % 2 === 0;
            const isActive = activeLineIndex === idx;

            return (
              <div
                key={idx}
                className={`flex items-start gap-3 transition-all ${
                  isSpeakerA ? 'flex-row' : 'flex-row-reverse'
                }`}
              >
                {/* Speaker Avatar */}
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-xs shadow-xs flex-shrink-0 ${
                    isSpeakerA
                      ? levelStyle.avatar
                      : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}
                >
                  {line.speaker.slice(0, 1)}
                </div>

                {/* Message Bubble */}
                <div
                  onClick={() => handlePlayLine(idx, line.hanzi)}
                  className={`max-w-lg p-4 rounded-2xl border transition cursor-pointer relative group ${
                    isActive
                      ? levelStyle.bubbleActive
                      : isSpeakerA
                      ? 'bg-slate-50 border-slate-200 hover:border-indigo-200 hover:bg-slate-100/80'
                      : levelStyle.bubble
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="text-[12px] font-semibold text-slate-400 uppercase">
                      {line.speaker}
                    </span>
                    <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600 transition" />
                  </div>

                  <div className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed">
                    {line.hanzi}
                  </div>

                  {showPinyin && (
                    <div className="text-xs sm:text-sm font-medium text-slate-400 font-mono mt-1">
                      {line.pinyin}
                    </div>
                  )}

                  {showEnglish && (
                    <div className="text-xs text-slate-600 mt-1">
                      {line.english}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Target Vocabulary in Dialogue */}
        <div className="pt-4 border-t border-slate-200 space-y-2">
          <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Target HSK {dialogueLevel} Vocabulary in this Scenario:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentDialogue.keyVocabIds.map((wordId) => {
              const wObj = words.find((w) => w.id === wordId);
              if (!wObj) return null;
              return (
                <button
                  key={wordId}
                  onClick={() => handleWordChipClick(wordId)}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-300 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800 transition flex items-center gap-1 shadow-2xs cursor-pointer select-none"
                >
                  <span>{wObj.hanzi}</span>
                  <span className="text-[12px] text-slate-400 font-mono">({wObj.pinyin})</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

