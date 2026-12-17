import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquareQuote, 
  Volume2, 
  Play, 
  Pause, 
  Sparkles, 
  BookOpen, 
  Eye, 
  EyeOff, 
  Languages,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Users
} from 'lucide-react';
import { SituationDialogue, HSKWord, AppSettings } from '../types';
import { SITUATIONAL_PACKS } from '../data/situations';
import { getLevelStyle } from '../data/hskRegistry';
import { speakChinese, stopSpeaking, playSound } from '../utils/audio';
import { dialogueVoices } from '../utils/voices';
import { TONES, Tone } from './ui';
import { usePinyin } from '../utils/pinyin';
import { RolePlay } from './dialogue/RolePlay';

const CARD_TONES: Tone[] = ['red', 'blue', 'green', 'amber', 'plum', 'teal'];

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

  // null = show the list of dialogues; an id = show that dialogue
  const [selectedSituationId, setSelectedSituationId] = useState<string | null>(
    initialDialogueId && displayPacks.some((p) => p.id === initialDialogueId) ? initialDialogueId : null
  );
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);
  const [isPlayingFull, setIsPlayingFull] = useState(false);
  // Lets "Pause" stop the play-all loop between lines.
  const playingFullRef = useRef(false);
  const { show: showPinyin, setShow: setShowPinyin } = usePinyin();
  const [showEnglish, setShowEnglish] = useState(true);
  // Read the dialogue, or take a part in it.
  const [view, setView] = useState<'read' | 'roleplay'>('read');

  // When level changes, reset selected situation to match the current level
  useEffect(() => {
    if (selectedSituationId && !displayPacks.some((p) => p.id === selectedSituationId)) {
      setSelectedSituationId(null);
    }
  }, [currentLevel, displayPacks, selectedSituationId]);

  const currentIndex = displayPacks.findIndex((s) => s.id === selectedSituationId);
  const currentDialogue = displayPacks[currentIndex] || displayPacks[0];
  // Dialogues without a level are HSK 1 dialogues.
  const dialogueLevel = currentDialogue.level || 1;
  const levelStyle = getLevelStyle(dialogueLevel);
  // There are no HSK 3 or HSK 4 dialogues yet, so those levels review the HSK 1-2 ones.
  const showingReviewDialogues = relevantDialogues.length === 0;

  // Stop the voice when leaving the dialogues screen.
  useEffect(() => () => {
    playingFullRef.current = false;
    stopSpeaking();
  }, []);

  // Each speaker has their own recorded voice.
  const voices = dialogueVoices(currentDialogue);

  const handlePlayLine = async (lineIdx: number, text: string) => {
    setActiveLineIndex(lineIdx);
    await speakChinese(text, settings.audioSpeed, { voice: voices[currentDialogue.lines[lineIdx].speaker] });
    setActiveLineIndex(null);
  };

  const handlePlayFullDialogue = async () => {
    if (isPlayingFull) {
      playingFullRef.current = false;
      setIsPlayingFull(false);
      stopSpeaking();
      setActiveLineIndex(null);
      return;
    }

    playingFullRef.current = true;
    setIsPlayingFull(true);
    for (let i = 0; i < currentDialogue.lines.length; i++) {
      if (!playingFullRef.current) return;
      setActiveLineIndex(i);
      const line = currentDialogue.lines[i];
      await speakChinese(line.hanzi, settings.audioSpeed, { voice: voices[line.speaker] });
      await new Promise((r) => setTimeout(r, 600));
    }
    playingFullRef.current = false;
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

  const open = (id: string | null) => {
    playingFullRef.current = false;
    stopSpeaking();
    setSelectedSituationId(id);
    setView('read');
    setActiveLineIndex(null);
    setIsPlayingFull(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // The list: every dialogue at this level as a card
  if (!selectedSituationId) {
    return (
      <div className="w-full">
        <p className="text-[13px] text-slate-500 mb-4">
          {showingReviewDialogues
            ? `HSK ${currentLevel} dialogues are coming soon. Review these HSK 1-2 dialogues:`
            : `${displayPacks.length} dialogues at HSK ${currentLevel}. Pick one to start.`}
        </p>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 stagger">
          {displayPacks.map((sit, i) => {
            const tone = TONES[CARD_TONES[i % CARD_TONES.length]];
            return (
              <button
                key={sit.id}
                type="button"
                onClick={() => {
                  playSound('click');
                  open(sit.id);
                }}
                className="surface lift group text-left p-4 sm:p-5 flex items-start gap-4"
              >
                <span className={`w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center ${tone.chip}`}>
                  <MessageSquareQuote className="w-[22px] h-[22px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-hanzi text-[17px] font-semibold text-slate-900">{sit.title}</span>
                  <span className="block text-[14px] font-semibold text-slate-700 mt-0.5">{sit.titleEn}</span>
                  <span className="block text-[12.5px] text-slate-500 mt-1 leading-snug line-clamp-2">{sit.description}</span>
                  <span className="inline-block mt-2 text-[11.5px] font-semibold text-slate-500">{sit.lines.length} lines</span>
                </span>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 shrink-0 self-center" />
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const prev = currentIndex > 0 ? displayPacks[currentIndex - 1] : undefined;
  const next = currentIndex < displayPacks.length - 1 ? displayPacks[currentIndex + 1] : undefined;

  return (
    <div className="w-full space-y-4 page-enter">
      {/* Back to the list, and previous / next */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => open(null)}
          className="inline-flex items-center gap-1.5 h-10 pl-3 pr-4 rounded-full surface text-[13px] font-semibold text-slate-700 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> All dialogues
        </button>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-mono text-slate-500 mr-1">
            {currentIndex + 1} / {displayPacks.length}
          </span>
          <button
            type="button"
            disabled={!prev}
            onClick={() => prev && open(prev.id)}
            aria-label="Previous dialogue"
            className="w-10 h-10 rounded-full surface flex items-center justify-center text-slate-600 disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            disabled={!next}
            onClick={() => next && open(next.id)}
            aria-label="Next dialogue"
            className="w-10 h-10 rounded-full surface flex items-center justify-center text-slate-600 disabled:opacity-40"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Read it, or take a part */}
      <div role="tablist" aria-label="Dialogue mode" className="surface !rounded-full p-1 grid grid-cols-2 gap-1 max-w-sm">
        {(
          [
            { value: 'read' as const, label: 'Read & listen', icon: BookOpen },
            { value: 'roleplay' as const, label: 'Role-play', icon: Users }
          ]
        ).map((t) => {
          const selected = view === t.value;
          const Icon = t.icon;
          return (
            <button
              key={t.value}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                if (selected) return;
                playSound('tap');
                playingFullRef.current = false;
                stopSpeaking();
                setIsPlayingFull(false);
                setActiveLineIndex(null);
                setView(t.value);
              }}
              className={`h-10 rounded-full inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors ${
                selected ? 'bg-indigo-600 text-white shadow-[0_6px_16px_-8px_rgb(168_69_44/0.7)]' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {view === 'roleplay' ? (
        <RolePlay
          key={currentDialogue.id}
          dialogue={currentDialogue}
          settings={settings}
          onExit={() => setView('read')}
          onComplete={() => onRewardXP(30)}
        />
      ) : (
      /* Main Dialogue Box */
      <div className="surface p-5 sm:p-8 space-y-6">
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
      )}
    </div>
  );
};

