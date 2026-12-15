// Graded reading: short and long stories for each HSK level.
// Every story only uses words up to its level (see tools/stories/ and
// src/data/__tests__/stories.test.ts). This screen is loaded only when it is
// opened, so the story texts do not slow down the rest of the app.

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpenText,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Languages,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2
} from 'lucide-react';
import { AppSettings, HSKLevel, HSKWord } from '../types';
import { STORIES } from '../data/stories';
import type { Story, StorySentence, StoryToken } from '../data/storyTypes';
import { getLevelConfig } from '../data/hskRegistry';
import { speakChinese, playSound } from '../utils/audio';
import { Button, TONES, Tone } from './ui';
import { usePinyin } from '../utils/pinyin';

const LEVELS: HSKLevel[] = [1, 2, 3, 4];
const COVER_TONES: Tone[] = ['red', 'blue', 'green', 'plum', 'amber', 'teal'];

// ---------------------------------------------------------------------------
// Saved on this device: which stories are finished, the quiz score, and the
// reader's text size. Kept here so the stories feature stays self-contained.

const READ_KEY = 'hsk_stories_v1';
const SIZE_KEY = 'hsk_story_text_size';
const SIZES = [20, 23, 26, 30];

type ReadMap = Record<string, { score: number; total: number; at: string }>;

function loadRead(): ReadMap {
  try {
    const raw = localStorage.getItem(READ_KEY);
    return raw ? (JSON.parse(raw) as ReadMap) : {};
  } catch {
    return {};
  }
}

function saveRead(map: ReadMap) {
  try {
    localStorage.setItem(READ_KEY, JSON.stringify(map));
  } catch {
    // storage full or blocked: the story still works, it just isn't remembered
  }
}

function loadSize(): number {
  const n = Number(localStorage.getItem(SIZE_KEY));
  return SIZES.includes(n) ? n : SIZES[1];
}

/** Rough reading time for a learner at this level, in minutes. */
function minutesToRead(story: Story): number {
  const perMinute = { 1: 60, 2: 75, 3: 90, 4: 110 }[story.level];
  return Math.max(1, Math.round(story.chars / perMinute));
}

const isPunct = (tok: StoryToken) => tok.length === 1;
const OPENING = /^[“‘（《]+$/;

/**
 * Keeps punctuation on the same line as its word: a comma never starts a
 * line, and an opening quote never ends one.
 */
function groupTokens(tokens: StoryToken[]): StoryToken[][] {
  const groups: StoryToken[][] = [];
  let pendingOpen: StoryToken[] = [];
  tokens.forEach((tok) => {
    if (isPunct(tok) && OPENING.test(tok[0])) {
      pendingOpen.push(tok);
    } else if (isPunct(tok) && groups.length > 0 && pendingOpen.length === 0) {
      groups[groups.length - 1].push(tok);
    } else {
      groups.push([...pendingOpen, tok]);
      pendingOpen = [];
    }
  });
  if (pendingOpen.length) groups.push(pendingOpen);
  return groups;
}

// ---------------------------------------------------------------------------

interface StoriesScreenProps {
  words: HSKWord[];
  settings: AppSettings;
  onSelectWord: (word: HSKWord) => void;
}

export const StoriesScreen: React.FC<StoriesScreenProps> = ({ words, settings, onSelectWord }) => {
  const [level, setLevel] = useState<HSKLevel>(settings.currentLevel || 1);
  const [kind, setKind] = useState<'short' | 'long'>('short');
  const [openId, setOpenId] = useState<string | null>(null);
  const [read, setRead] = useState<ReadMap>(() => loadRead());

  const wordById = useMemo(() => new Map(words.map((w) => [w.id, w])), [words]);
  const levelStories = useMemo(() => STORIES.filter((s) => s.level === level), [level]);
  const shown = levelStories.filter((s) => s.kind === kind);
  const doneCount = levelStories.filter((s) => read[s.id]).length;

  useEffect(() => {
    setLevel(settings.currentLevel || 1);
  }, [settings.currentLevel]);

  const open = (id: string | null) => {
    window.speechSynthesis?.cancel();
    setOpenId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const story = openId ? STORIES.find((s) => s.id === openId) : undefined;
  if (story) {
    const list = STORIES.filter((s) => s.level === story.level && s.kind === story.kind);
    const i = list.findIndex((s) => s.id === story.id);
    return (
      <StoryReader
        key={story.id}
        story={story}
        position={`${i + 1} / ${list.length}`}
        prev={list[i - 1]}
        next={list[i + 1]}
        settings={settings}
        wordById={wordById}
        result={read[story.id]}
        onSelectWord={onSelectWord}
        onOpen={open}
        onFinish={(score, total) => {
          const updated = { ...read, [story.id]: { score, total, at: new Date().toISOString() } };
          setRead(updated);
          saveRead(updated);
        }}
      />
    );
  }

  return (
    <div className="w-full">
      {/* Level and length */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div role="tablist" aria-label="Story length" className="inline-flex p-1 rounded-2xl bg-slate-100 border border-slate-200/70 self-start">
          {(['short', 'long'] as const).map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={kind === k}
              onClick={() => setKind(k)}
              className={`h-9 px-4 rounded-xl text-[13px] font-semibold transition-colors ${
                kind === k ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {k === 'short' ? 'Short stories' : 'Long stories'}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="HSK level" className="flex items-center gap-1.5">
          {LEVELS.map((l) => (
            <button
              key={l}
              type="button"
              role="radio"
              aria-checked={level === l}
              onClick={() => setLevel(l)}
              className={`h-9 px-3.5 rounded-full text-[13px] font-semibold border transition-colors ${
                level === l ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
              }`}
            >
              HSK {l}
            </button>
          ))}
        </div>
      </div>

      <p className="text-[13px] text-slate-500 mb-4">
        Written only with {getLevelConfig(level).name} words{level > 1 ? ` and below` : ''}.{' '}
        <span className="font-semibold text-slate-700">
          {doneCount} of {levelStories.length} finished
        </span>
      </p>

      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3 stagger">
        {shown.map((s, i) => {
          const tone = TONES[COVER_TONES[(i + (kind === 'long' ? 3 : 0)) % COVER_TONES.length]];
          const result = read[s.id];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                playSound('click');
                open(s.id);
              }}
              className="surface lift group text-left p-4 sm:p-5 flex items-start gap-4"
            >
              <span
                aria-hidden="true"
                className={`relative w-16 h-20 shrink-0 rounded-2xl flex items-center justify-center overflow-hidden ${tone.soft}`}
              >
                <span className="font-hanzi text-[34px] font-bold text-slate-900/80 group-hover:scale-110 transition-transform">
                  {s.cover}
                </span>
                <span className={`absolute bottom-0 inset-x-0 h-1.5 ${tone.chip}`} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-2">
                  <span className="block font-hanzi text-[18px] font-semibold text-slate-900 leading-tight">{s.title}</span>
                  {result && (
                    <span
                      className="shrink-0 inline-flex items-center gap-1 h-6 px-2 rounded-full bg-emerald-50 text-emerald-700 text-[11.5px] font-semibold"
                      title="Finished"
                    >
                      <Check className="w-3.5 h-3.5" /> {result.score}/{result.total}
                    </span>
                  )}
                </span>
                <span className="block text-[14px] font-semibold text-slate-700 mt-0.5">{s.titleEn}</span>
                <span className="block text-[12.5px] text-slate-500 mt-1 leading-snug line-clamp-2">{s.summary}</span>
                <span className="flex items-center gap-3 mt-2 text-[11.5px] font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {minutesToRead(s)} min
                  </span>
                  <span>{s.chars} characters</span>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------

interface StoryReaderProps {
  story: Story;
  position: string;
  prev?: Story;
  next?: Story;
  settings: AppSettings;
  wordById: Map<number, HSKWord>;
  result?: { score: number; total: number };
  onSelectWord: (word: HSKWord) => void;
  onOpen: (id: string | null) => void;
  onFinish: (score: number, total: number) => void;
}

const StoryReader: React.FC<StoryReaderProps> = ({
  story,
  position,
  prev,
  next,
  settings,
  wordById,
  result,
  onSelectWord,
  onOpen,
  onFinish
}) => {
  const { show: showPinyin, setShow: setShowPinyin } = usePinyin();
  const [showEnglish, setShowEnglish] = useState(false);
  const [size, setSize] = useState(loadSize);
  // "p-s": paragraph and sentence being read aloud
  const [speaking, setSpeaking] = useState<string | null>(null);
  const [playingAll, setPlayingAll] = useState(false);
  const stopRef = useRef(false);

  useEffect(
    () => () => {
      stopRef.current = true;
      window.speechSynthesis?.cancel();
    },
    []
  );

  const changeSize = (dir: 1 | -1) => {
    const i = Math.min(SIZES.length - 1, Math.max(0, SIZES.indexOf(size) + dir));
    setSize(SIZES[i]);
    localStorage.setItem(SIZE_KEY, String(SIZES[i]));
  };

  const readSentences = async (list: Array<{ key: string; s: StorySentence }>) => {
    stopRef.current = false;
    for (const { key, s } of list) {
      if (stopRef.current) break;
      setSpeaking(key);
      await speakChinese(s.zh, settings.audioSpeed);
      if (stopRef.current) break;
      await new Promise((r) => setTimeout(r, 250));
    }
    setSpeaking(null);
  };

  const stop = () => {
    stopRef.current = true;
    window.speechSynthesis?.cancel();
    setSpeaking(null);
    setPlayingAll(false);
  };

  const playAll = async () => {
    if (playingAll) return stop();
    setPlayingAll(true);
    await readSentences(story.paragraphs.flatMap((p, pi) => p.map((s, si) => ({ key: `${pi}-${si}`, s }))));
    setPlayingAll(false);
  };

  const playParagraph = (pi: number) => {
    stop();
    setTimeout(() => readSentences(story.paragraphs[pi].map((s, si) => ({ key: `${pi}-${si}`, s }))), 0);
  };

  const levelName = getLevelConfig(story.level).name;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4 page-enter">
      {/* Back to the list, and previous / next */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpen(null)}
          className="inline-flex items-center gap-1.5 h-10 pl-3 pr-4 rounded-full surface text-[13px] font-semibold text-slate-700 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> All stories
        </button>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-mono text-slate-500 mr-1">{position}</span>
          <button
            type="button"
            disabled={!prev}
            onClick={() => prev && onOpen(prev.id)}
            aria-label="Previous story"
            className="w-10 h-10 rounded-full surface flex items-center justify-center text-slate-600 disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            disabled={!next}
            onClick={() => next && onOpen(next.id)}
            aria-label="Next story"
            className="w-10 h-10 rounded-full surface flex items-center justify-center text-slate-600 disabled:opacity-40"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <article className="surface">
        {/* Title */}
        <header className="relative overflow-hidden rounded-t-[inherit] px-5 sm:px-10 pt-7 sm:pt-10 pb-6 border-b border-slate-200">
          <span
            aria-hidden="true"
            className="font-hanzi absolute right-4 sm:right-8 top-2 text-[110px] sm:text-[140px] leading-none font-bold text-slate-900/[0.05] select-none pointer-events-none"
          >
            {story.cover}
          </span>
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">{levelName}</span>
              <span className="text-slate-500">{story.kind === 'short' ? 'Short story' : 'Long story'}</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500">
                {minutesToRead(story)} min · {story.chars} characters
              </span>
            </div>
            <h2 className="font-hanzi text-[30px] sm:text-[38px] font-bold text-slate-900 mt-3 leading-tight">{story.title}</h2>
            <p className="text-[16px] font-semibold text-slate-600 mt-1">{story.titleEn}</p>
            <p className="text-[13.5px] text-slate-500 mt-2 max-w-xl leading-relaxed">{story.summary}</p>
          </div>
        </header>

        {/* Tools: stays at the top while reading */}
        <div className="sticky top-[57px] lg:top-0 z-20 flex items-center gap-2 px-5 sm:px-10 py-3 border-b border-slate-200 bg-[var(--surface-solid)]">
          <button
            type="button"
            onClick={playAll}
            className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-[13px] font-semibold transition-colors ${
              playingAll ? 'bg-slate-900 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
          >
            {playingAll ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            <span>{playingAll ? 'Stop' : 'Listen'}</span>
          </button>
          <ToggleChip on={showPinyin} onClick={() => setShowPinyin(!showPinyin)} label="Pinyin">
            <span className="text-[12px] font-bold sm:hidden">pīn</span>
          </ToggleChip>
          <ToggleChip on={showEnglish} onClick={() => setShowEnglish(!showEnglish)} label="English">
            <Languages className="w-4 h-4" />
          </ToggleChip>
          <div className="ml-auto inline-flex items-center rounded-full border border-slate-200 bg-white">
            <button
              type="button"
              onClick={() => changeSize(-1)}
              disabled={size === SIZES[0]}
              aria-label="Smaller text"
              className="w-9 h-9 flex items-center justify-center text-slate-600 disabled:opacity-40"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-hanzi text-[13px] font-semibold text-slate-700 px-0.5">字</span>
            <button
              type="button"
              onClick={() => changeSize(1)}
              disabled={size === SIZES[SIZES.length - 1]}
              aria-label="Bigger text"
              className="w-9 h-9 flex items-center justify-center text-slate-600 disabled:opacity-40"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* The story */}
        <div className="px-5 sm:px-10 py-7 sm:py-9 space-y-7">
          {story.paragraphs.map((para, pi) => (
            <section key={pi} className="group/para relative">
              <button
                type="button"
                onClick={() => playParagraph(pi)}
                aria-label={`Listen to paragraph ${pi + 1}`}
                className="absolute -left-1 sm:-left-8 top-1 w-7 h-7 rounded-full flex items-center justify-center text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 transition-colors max-sm:hidden"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <p
                className="font-hanzi text-slate-900"
                style={{ fontSize: size, lineHeight: showPinyin ? 2.35 : 1.9, letterSpacing: '0.02em' }}
              >
                {para.map((s, si) => {
                  const key = `${pi}-${si}`;
                  return (
                    <span
                      key={si}
                      className={`rounded-md transition-colors ${speaking === key ? 'bg-[var(--soft-amber)]' : ''}`}
                    >
                      {groupTokens(s.t).map((group, gi) => (
                        <span key={gi} className="whitespace-nowrap">
                          {group.map((tok, ti) => (
                            <Token key={ti} tok={tok} showPinyin={showPinyin} word={tok[2] ? wordById.get(tok[2]) : undefined} onSelectWord={onSelectWord} />
                          ))}
                        </span>
                      ))}
                    </span>
                  );
                })}
              </p>
              <button
                type="button"
                onClick={() => playParagraph(pi)}
                className="sm:hidden mt-1 inline-flex items-center gap-1 text-[12px] font-semibold text-slate-400"
              >
                <Volume2 className="w-3.5 h-3.5" /> Listen
              </button>
              {showEnglish && (
                <p className="mt-2 text-[14px] leading-relaxed text-slate-600 border-l-2 border-indigo-200 pl-3">
                  {para.map((s) => s.en).join(' ')}
                </p>
              )}
            </section>
          ))}
          <p className="text-center text-slate-300 font-hanzi text-[18px] tracking-[0.6em] pt-2">完</p>
        </div>

        {/* Words from this level */}
        {story.keyVocabIds.length > 0 && (
          <div className="px-5 sm:px-10 py-5 border-t border-slate-200">
            <div className="text-[12px] font-semibold text-slate-500 flex items-center gap-1.5 mb-2.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> {levelName} words in this story
            </div>
            <div className="flex flex-wrap gap-2">
              {story.keyVocabIds.map((id) => {
                const w = wordById.get(id);
                if (!w) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onSelectWord(w)}
                    className="px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 hover:border-indigo-300 border border-slate-200 rounded-xl text-[13px] font-semibold text-slate-800 transition-colors"
                  >
                    <span className="font-hanzi">{w.hanzi}</span>
                    <span className="ml-1.5 text-[12px] text-slate-400 font-normal">{w.pinyin}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </article>

      <Quiz key={story.id} story={story} result={result} onFinish={onFinish} next={next} onOpen={onOpen} />
    </div>
  );
};

const ToggleChip: React.FC<{ on: boolean; onClick: () => void; label: string; children: React.ReactNode }> = ({
  on,
  onClick,
  label,
  children
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={on}
    className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full border text-[13px] font-semibold transition-colors ${
      on ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-white text-slate-500 border-slate-200 hover:text-slate-800'
    }`}
  >
    {children}
    <span className="max-sm:sr-only">{label}</span>
  </button>
);

/** One word of the story. HSK words can be tapped to open the word. */
const Token: React.FC<{ tok: StoryToken; showPinyin: boolean; word?: HSKWord; onSelectWord: (w: HSKWord) => void }> = ({
  tok,
  showPinyin,
  word,
  onSelectWord
}) => {
  if (isPunct(tok)) return <span>{tok[0]}</span>;
  const inner = showPinyin ? (
    <ruby>
      {tok[0]}
      <rt className="font-sans text-[0.46em] font-medium text-slate-500 tracking-normal">{tok[1]}</rt>
    </ruby>
  ) : (
    tok[0]
  );
  if (!word) return <span className="text-slate-700">{inner}</span>;
  return (
    <button
      type="button"
      onClick={() => onSelectWord(word)}
      title={`${word.pinyin} · ${word.english}`}
      className="inline rounded-md px-[1px] hover:bg-indigo-50 hover:text-indigo-800 focus-visible:bg-indigo-50 transition-colors cursor-pointer"
    >
      {inner}
    </button>
  );
};

// ---------------------------------------------------------------------------

const Quiz: React.FC<{
  story: Story;
  result?: { score: number; total: number };
  next?: Story;
  onFinish: (score: number, total: number) => void;
  onOpen: (id: string | null) => void;
}> = ({ story, result, next, onFinish, onOpen }) => {
  const [answers, setAnswers] = useState<Array<number | null>>(() => story.questions.map(() => null));
  const total = story.questions.length;
  const answered = answers.filter((a) => a !== null).length;
  const score = answers.filter((a, i) => a === story.questions[i].answer).length;
  const done = answered === total;

  useEffect(() => {
    if (done && total > 0) {
      onFinish(score, total);
      playSound(score === total ? 'win' : 'correct');
    }
    // only when the last question is answered
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);

  if (total === 0) return null;

  return (
    <section className="surface p-5 sm:p-8">
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <span className={`w-10 h-10 rounded-2xl flex items-center justify-center ${TONES.plum.chip}`}>
            <BookOpenText className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-[16px] font-bold text-slate-900">Did you understand?</h3>
            <p className="text-[12.5px] text-slate-500">
              {result && !done ? `Last time: ${result.score} of ${result.total} right.` : `${total} quick questions about the story.`}
            </p>
          </div>
        </div>
        {answered > 0 && (
          <button
            type="button"
            onClick={() => setAnswers(story.questions.map(() => null))}
            className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 text-[12.5px] font-semibold text-slate-500 hover:text-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Try again
          </button>
        )}
      </div>

      <ol className="space-y-5">
        {story.questions.map((q, qi) => {
          const chosen = answers[qi];
          return (
            <li key={qi}>
              <p className="text-[14.5px] font-semibold text-slate-800 mb-2">
                {qi + 1}. {q.q}
              </p>
              <div className="grid sm:grid-cols-3 gap-2">
                {q.options.map((opt, oi) => {
                  const isRight = oi === q.answer;
                  const state = chosen === null ? 'idle' : isRight ? 'right' : chosen === oi ? 'wrong' : 'other';
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={chosen !== null}
                      onClick={() => {
                        playSound(isRight ? 'correct' : 'incorrect');
                        setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)));
                      }}
                      className={`text-left min-h-11 px-3.5 py-2.5 rounded-xl border text-[13.5px] font-medium transition-colors ${
                        state === 'right'
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                          : state === 'wrong'
                          ? 'bg-rose-50 border-rose-300 text-rose-800'
                          : state === 'other'
                          ? 'bg-white border-slate-200 text-slate-400'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </li>
          );
        })}
      </ol>

      {done && (
        <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 page-enter">
          <p className="text-[15px] font-semibold text-slate-900">
            {score === total ? '全对！ All correct.' : `${score} of ${total} right.`}{' '}
            <span className="font-normal text-slate-500">Story finished.</span>
          </p>
          {next ? (
            <Button onClick={() => onOpen(next.id)}>
              Next story <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button variant="secondary" onClick={() => onOpen(null)}>
              All stories
            </Button>
          )}
        </div>
      )}
    </section>
  );
};

export default StoriesScreen;
