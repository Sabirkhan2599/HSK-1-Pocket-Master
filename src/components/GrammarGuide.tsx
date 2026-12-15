// Grammar guide: every official HSK 3.0 grammar point for HSK 1-4, grouped by
// topic, with an English-tense map for learners who think in tenses.
// Loaded lazily (see App.tsx) so the lessons don't add to the first download.

import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Lightbulb,
  Search,
  Volume2,
  X
} from 'lucide-react';
import { AppSettings, HSKLevel } from '../types';
import { getLevelStyle } from '../data/hskRegistry';
import { GRAMMAR_SYLLABUS } from '../data/grammarSyllabus';
import {
  GRAMMAR_CATEGORIES,
  GRAMMAR_POINTS,
  TENSE_MAP,
  findGrammar,
  grammarForTense,
  type GrammarPoint
} from '../data/grammar';
import { playSound, speakChinese } from '../utils/audio';
import { Pinyin, usePinyin } from '../utils/pinyin';

// ── Learned lessons (this device) ──────────────────────────────────

const LEARNED_KEY = 'hsk_grammar_learned_v1';

function loadLearned(): Set<string> {
  try {
    const raw = localStorage.getItem(LEARNED_KEY);
    return new Set(raw ? (JSON.parse(raw) as string[]) : []);
  } catch {
    return new Set();
  }
}

function saveLearned(ids: Set<string>) {
  try {
    localStorage.setItem(LEARNED_KEY, JSON.stringify([...ids]));
  } catch {
    // Storage full or blocked: the tick just won't be remembered.
  }
}

// ── Small helpers ──────────────────────────────────────────────────

const CJK = /[㐀-鿿]/;

/** Colours the Chinese parts of a pattern like "Subject + 把 + Thing". */
function PatternText({ text }: { text: string }) {
  const parts = text.split(/([㐀-鿿…／/]+)/);
  return (
    <>
      {parts.map((p, i) =>
        CJK.test(p) ? (
          <span key={i} className="font-hanzi font-bold text-indigo-700">
            {p}
          </span>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

/** Highlights the lesson's key characters inside an example sentence. */
function Highlighted({ zh, keyForm }: { zh: string; keyForm: string }) {
  const marks = new Set([...keyForm].filter((c) => CJK.test(c)));
  if (marks.size === 0 || marks.size > 4) return <>{zh}</>;
  return (
    <>
      {[...zh].map((c, i) =>
        marks.has(c) ? (
          <span key={i} className="text-indigo-700 underline decoration-indigo-300 decoration-2 underline-offset-[6px]">
            {c}
          </span>
        ) : (
          <React.Fragment key={i}>{c}</React.Fragment>
        )
      )}
    </>
  );
}

/** A stable shuffle so quiz options don't jump around on every render. */
function stableOrder(seed: string, n: number): number[] {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const LEVELS: HSKLevel[] = [1, 2, 3, 4];

/** Smaller type for longer key forms so the card tile never wraps. */
function keySize(key: string): string {
  const n = [...key].length;
  if (n <= 2) return 'text-[22px]';
  if (n <= 3) return 'text-[19px]';
  if (n <= 4) return 'text-[16px]';
  return 'text-[14px]';
}

// ── Screen ─────────────────────────────────────────────────────────

interface GrammarGuideProps {
  level: HSKLevel;
  settings: AppSettings;
}

type View = 'topics' | 'tenses';

export const GrammarGuide: React.FC<GrammarGuideProps> = ({ level, settings }) => {
  const [view, setView] = useState<View>('topics');
  const [levelFilter, setLevelFilter] = useState<HSKLevel | 'all'>(level);
  const [query, setQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [learned, setLearned] = useState<Set<string>>(() => loadLearned());

  const toggleLearned = (id: string, value?: boolean) => {
    setLearned((prev) => {
      const next = new Set(prev);
      const on = value ?? !next.has(id);
      if (on) next.add(id);
      else next.delete(id);
      saveLearned(next);
      return next;
    });
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GRAMMAR_POINTS.filter((g) => {
      if (levelFilter !== 'all' && g.level !== levelFilter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.key.includes(query.trim()) ||
        g.summary.toLowerCase().includes(q) ||
        g.patterns.some((p) => p.toLowerCase().includes(q)) ||
        g.examples.some((e) => e.zh.includes(query.trim()))
      );
    });
  }, [levelFilter, query]);

  const open = openId ? findGrammar(openId) : undefined;

  if (open) {
    // Prev / next follow the list the learner came from
    const list = visible.some((g) => g.id === open.id) ? visible : GRAMMAR_POINTS.filter((g) => g.level === open.level);
    const index = list.findIndex((g) => g.id === open.id);
    return (
      <GrammarDetail
        key={open.id}
        point={open}
        settings={settings}
        learned={learned.has(open.id)}
        onToggleLearned={(v) => toggleLearned(open.id, v)}
        onBack={() => setOpenId(null)}
        onOpen={setOpenId}
        prev={index > 0 ? list[index - 1] : undefined}
        next={index >= 0 && index < list.length - 1 ? list[index + 1] : undefined}
        position={index >= 0 ? `${index + 1} / ${list.length}` : ''}
      />
    );
  }

  const levelPoints = levelFilter === 'all' ? GRAMMAR_POINTS : GRAMMAR_POINTS.filter((g) => g.level === levelFilter);
  const levelLearned = levelPoints.filter((g) => learned.has(g.id)).length;
  const syllabusCount = GRAMMAR_SYLLABUS.filter((s) => levelFilter === 'all' || s.level === levelFilter).length;

  return (
    <div className="space-y-6">
      {/* Hero */}
      <section className="hero-card relative overflow-hidden rounded-[28px] p-5 sm:p-7">
        <span
          aria-hidden="true"
          className="font-hanzi pointer-events-none select-none absolute -right-3 -top-6 text-[150px] sm:text-[180px] leading-none font-bold text-[rgb(255_255_255/0.09)]"
        >
          语法
        </span>
        <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-md">
            <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[rgb(255_255_255/0.78)]">HSK 3.0 grammar</p>
            <h2 className="text-[24px] sm:text-[28px] font-extrabold leading-tight mt-1">Every grammar point, explained simply</h2>
            <p className="text-[14px] text-[rgb(255_255_255/0.88)] mt-2 leading-snug">
              {levelPoints.length} lessons covering all {syllabusCount} official points
              {levelFilter === 'all' ? ' for HSK 1-4' : ` for HSK ${levelFilter}`}. Patterns, examples, common mistakes and a quick check.
            </p>
          </div>
          <div className="glass-chip rounded-2xl px-4 py-3 min-w-[170px]">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[12px] font-semibold text-[rgb(255_255_255/0.82)]">Learned</span>
              <span className="text-[20px] font-extrabold tabular-nums">
                {levelLearned}
                <span className="text-[13px] font-semibold text-[rgb(255_255_255/0.7)]"> / {levelPoints.length}</span>
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[rgb(255_255_255/0.22)] mt-2 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#fff] transition-[width] duration-500"
                style={{ width: `${levelPoints.length ? Math.round((levelLearned / levelPoints.length) * 100) : 0}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3">
        <div role="tablist" aria-label="Grammar view" className="surface !rounded-full p-1 flex shrink-0 self-start">
          {(
            [
              ['topics', 'By topic'],
              ['tenses', 'Time & tense']
            ] as Array<[View, string]>
          ).map(([v, label]) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={`h-9 px-4 rounded-full text-[13px] font-semibold transition-colors ${
                view === v ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {view === 'topics' && (
          <>
            <div className="flex flex-wrap gap-1.5">
              {(['all', ...LEVELS] as Array<HSKLevel | 'all'>).map((l) => {
                const selected = levelFilter === l;
                return (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLevelFilter(l)}
                    aria-pressed={selected}
                    className={`h-9 px-3.5 rounded-full text-[13px] font-semibold border whitespace-nowrap transition-colors ${
                      selected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-slate-700 border-[var(--card-border)] hover:border-slate-300'
                    }`}
                  >
                    {l === 'all' ? 'All levels' : `HSK ${l}`}
                  </button>
                );
              })}
            </div>
            <label className="relative flex-1 min-w-0 lg:max-w-xs lg:ml-auto">
              <span className="sr-only">Search grammar</span>
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: 了, 比, because…"
                className="w-full h-10 pl-10 pr-3 rounded-full bg-white border border-[var(--card-border)] text-[14px] text-slate-900 placeholder:text-slate-400 outline-none focus:border-indigo-300 focus:ring-4 focus:ring-indigo-100"
              />
            </label>
          </>
        )}
      </div>

      {view === 'topics' ? (
        <TopicList points={visible} learned={learned} showLevel={levelFilter === 'all'} onOpen={setOpenId} />
      ) : (
        <TenseMap settings={settings} learned={learned} onOpen={setOpenId} />
      )}

      <p className="text-[12px] text-slate-400 leading-relaxed pb-4">
        Grammar points follow the official HSK 3.0 syllabus (国际中文教育中文水平等级标准, GF0025-2021). All explanations and
        examples are written for HSK Pocket and use words from your level and below.
      </p>
    </div>
  );
};

// ── Topic list ─────────────────────────────────────────────────────

const TopicList: React.FC<{
  points: GrammarPoint[];
  learned: Set<string>;
  showLevel: boolean;
  onOpen: (id: string) => void;
}> = ({ points, learned, showLevel, onOpen }) => {
  if (points.length === 0) {
    return (
      <div className="surface p-8 text-center">
        <p className="text-[15px] font-semibold text-slate-800">No grammar points match.</p>
        <p className="text-[13px] text-slate-500 mt-1">Try a Chinese character like 了 or an English word like "compare".</p>
      </div>
    );
  }
  return (
    <div className="space-y-8">
      {GRAMMAR_CATEGORIES.map((cat) => {
        const items = points.filter((p) => p.category === cat.id);
        if (items.length === 0) return null;
        const done = items.filter((p) => learned.has(p.id)).length;
        return (
          <section key={cat.id}>
            <div className="flex items-center gap-3 mb-3">
              <span className="seal seal-on !animate-none w-9 h-9 text-[16px] rounded-[10px]">{cat.hanzi}</span>
              <div className="min-w-0 flex-1">
                <h3 className="text-[17px] font-bold tracking-tight text-slate-900 leading-tight">{cat.name}</h3>
                <p className="text-[12.5px] text-slate-500">{cat.blurb}</p>
              </div>
              <span className="text-[12px] font-semibold text-slate-400 tabular-nums shrink-0">
                {done}/{items.length}
              </span>
            </div>
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
              {items.map((p) => (
                <PointCard key={p.id} point={p} learned={learned.has(p.id)} showLevel={showLevel} onOpen={onOpen} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
};

const PointCard: React.FC<{ point: GrammarPoint; learned: boolean; showLevel: boolean; onOpen: (id: string) => void }> = ({
  point,
  learned,
  showLevel,
  onOpen
}) => {
  const style = getLevelStyle(point.level);
  return (
    <button
      type="button"
      onClick={() => {
        playSound('click');
        onOpen(point.id);
      }}
      className="surface lift group text-left p-4 flex items-start gap-3.5 min-w-0"
    >
      <span className="min-w-[56px] h-14 px-2.5 shrink-0 rounded-2xl bg-[var(--soft-red)] flex items-center justify-center">
        <span className={`font-hanzi font-bold text-indigo-700 leading-none whitespace-nowrap ${keySize(point.key)}`}>{point.key}</span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start gap-2">
          <span className="text-[14.5px] font-bold text-slate-900 leading-snug flex-1">{point.title}</span>
          {learned && (
            <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5" aria-label="Learned">
              <Check className="w-3 h-3" strokeWidth={3} />
            </span>
          )}
        </span>
        <span className="block text-[12.5px] text-slate-500 mt-1 leading-snug line-clamp-2">{point.summary}</span>
        {showLevel && (
          <span className={`inline-block mt-2 px-2 py-px rounded-full border text-[11px] font-semibold ${style.badge}`}>HSK {point.level}</span>
        )}
      </span>
    </button>
  );
};

// ── Time & tense map ───────────────────────────────────────────────

const TenseMap: React.FC<{ settings: AppSettings; learned: Set<string>; onOpen: (id: string) => void }> = ({ settings, learned, onOpen }) => {
  const groups: Array<{ label: string; hint: string; keys: string[] }> = [
    { label: 'Past', hint: 'What happened', keys: ['past', 'pastNegative', 'emphasisPast'] },
    { label: 'Up to now', hint: 'Experience, already, just, how long', keys: ['experience', 'already', 'justNow', 'duration', 'change'] },
    { label: 'Now', hint: 'Habits, actions in progress, states', keys: ['present', 'progressive', 'state'] },
    { label: 'Future', hint: 'Plans, about to, keep going', keys: ['future', 'nearFuture', 'continue'] }
  ];
  return (
    <div className="space-y-6">
      <div className="surface p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="w-10 h-10 rounded-2xl bg-[var(--soft-amber)] text-amber-700 flex items-center justify-center shrink-0">
            <Lightbulb className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-[16px] font-bold text-slate-900">Chinese has no tenses, and that makes it easier</h3>
            <p className="text-[13.5px] text-slate-600 mt-1 leading-relaxed">
              A Chinese verb never changes: 去 is "go", "went", "going" and "gone". Instead, Chinese shows time with
              <b className="text-slate-800"> time words</b> (昨天, 明天, 已经) and a few small
              <b className="text-slate-800"> markers</b> (了, 过, 着, 在). Start from the English tense you know and see how Chinese says it.
            </p>
          </div>
        </div>
        {/* Timeline */}
        <div className="mt-5 relative px-1" aria-hidden="true">
          <div className="h-1 rounded-full bg-gradient-to-r from-slate-200 via-indigo-300 to-slate-200" />
          <div className="grid grid-cols-3 gap-2 mt-2 text-[11.5px] font-semibold text-slate-500 leading-snug">
            <span>
              Past
              <span className="block font-hanzi font-normal">昨天 · 了 · 过</span>
            </span>
            <span className="text-center text-indigo-700">
              Now
              <span className="block font-hanzi font-normal">现在 · 在 · 着</span>
            </span>
            <span className="text-right">
              Future
              <span className="block font-hanzi font-normal">明天 · 要 · 会</span>
            </span>
          </div>
        </div>
      </div>

      {groups.map((g) => (
        <section key={g.label}>
          <div className="flex items-baseline gap-2 mb-3">
            <h3 className="text-[17px] font-bold tracking-tight text-slate-900">{g.label}</h3>
            <span className="text-[12.5px] text-slate-500">{g.hint}</span>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {TENSE_MAP.filter((t) => g.keys.includes(t.key)).map((t) => {
              const lessons = grammarForTense(t.key);
              return (
                <div key={t.key} className="surface p-4 sm:p-5 flex flex-col gap-3">
                  <div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-slate-400">English</p>
                    <p className="text-[15px] font-bold text-slate-900 leading-tight">{t.english}</p>
                    <p className="text-[13px] text-slate-500 italic mt-0.5">{t.englishExample}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 border border-[var(--card-border)] p-3">
                    <p className="text-[11.5px] font-semibold uppercase tracking-wider text-slate-400">Chinese</p>
                    <p className="text-[14.5px] text-slate-800 mt-0.5">
                      <PatternText text={t.formula} />
                    </p>
                    <button
                      type="button"
                      onClick={() => speakChinese(t.zh, settings.audioSpeed)}
                      className="mt-1.5 inline-flex items-center gap-1.5 font-hanzi text-[17px] font-semibold text-slate-900 hover:text-indigo-700"
                    >
                      {t.zh}
                      <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                    <Pinyin zh={t.zh} hint className="text-[12.5px] mt-0.5" />
                    {t.en && <p className="text-[12.5px] text-slate-500 mt-1">{t.en}</p>}
                  </div>
                  {lessons.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {lessons.map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => onOpen(l.id)}
                          className="inline-flex items-center gap-1 h-8 pl-2.5 pr-2 rounded-full bg-white border border-[var(--card-border)] text-[12px] font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                        >
                          <span className="text-slate-400 font-medium">HSK {l.level}</span>
                          <span className="font-hanzi">{l.key}</span>
                          {learned.has(l.id) ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <ChevronRight className="w-3.5 h-3.5 text-slate-300" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

// ── Lesson detail ──────────────────────────────────────────────────

const GrammarDetail: React.FC<{
  point: GrammarPoint;
  settings: AppSettings;
  learned: boolean;
  onToggleLearned: (value?: boolean) => void;
  onBack: () => void;
  onOpen: (id: string) => void;
  prev?: GrammarPoint;
  next?: GrammarPoint;
  position: string;
}> = ({ point, settings, learned, onToggleLearned, onBack, onOpen, prev, next, position }) => {
  const { show: showPinyin, setShow: setShowPinyin } = usePinyin();
  const style = getLevelStyle(point.level);
  const category = GRAMMAR_CATEGORIES.find((c) => c.id === point.category);
  const syllabus = point.covers.map((id) => GRAMMAR_SYLLABUS.find((s) => s.id === id)).filter(Boolean);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [point.id]);

  return (
    <div className="space-y-4 page-enter">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 h-10 pl-3 pr-4 rounded-full surface text-[13px] font-semibold text-slate-700 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> All grammar
        </button>
        <div className="flex items-center gap-2">
          {position && <span className="text-[12px] font-mono text-slate-500 mr-1">{position}</span>}
          <button
            type="button"
            aria-label="Previous lesson"
            disabled={!prev}
            onClick={() => prev && onOpen(prev.id)}
            className="w-10 h-10 rounded-full surface flex items-center justify-center text-slate-600 disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next lesson"
            disabled={!next}
            onClick={() => next && onOpen(next.id)}
            className="w-10 h-10 rounded-full surface flex items-center justify-center text-slate-600 disabled:opacity-40"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Title card */}
      <section className="surface p-5 sm:p-7 relative overflow-hidden">
        <span
          aria-hidden="true"
          className="font-hanzi pointer-events-none select-none absolute right-4 -top-2 text-[96px] sm:text-[120px] leading-none font-bold text-slate-900/[0.05] whitespace-nowrap"
        >
          {point.key}
        </span>
        <div className="relative">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`px-2.5 py-0.5 rounded-full border text-xs font-semibold ${style.badge}`}>HSK {point.level}</span>
            {category && <span className="text-xs font-medium text-slate-500">{category.name}</span>}
          </div>
          <div className="font-hanzi text-[34px] sm:text-[40px] font-bold text-indigo-700 leading-tight mt-3">{point.key}</div>
          <Pinyin zh={point.key} hint className="text-[14px] mt-1" />
          <h2 className="text-[21px] sm:text-[24px] font-extrabold tracking-tight text-slate-900 leading-tight mt-1">{point.title}</h2>
          <p className="text-[15px] text-slate-600 mt-2 leading-relaxed max-w-2xl">{point.summary}</p>
        </div>
      </section>

      <div className="grid lg:grid-cols-[1.1fr_1fr] gap-4 items-start">
        <div className="space-y-4 min-w-0">
          {/* Explanation and patterns */}
          <section className="surface p-5 sm:p-6">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-slate-400">How it works</h3>
            <p className="text-[15px] text-slate-700 leading-relaxed mt-2">{point.explanation}</p>
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 mt-5">Pattern</h3>
            <ul className="mt-2 space-y-2">
              {point.patterns.map((p) => (
                <li key={p} className="rounded-2xl bg-slate-50 border border-[var(--card-border)] px-3.5 py-2.5 text-[14.5px] text-slate-800 leading-snug">
                  <PatternText text={p} />
                </li>
              ))}
            </ul>
            {point.tip && (
              <div className="mt-4 flex gap-2.5 rounded-2xl bg-[var(--soft-amber)] px-3.5 py-3">
                <Lightbulb className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <p className="text-[13.5px] text-slate-700 leading-snug">{point.tip}</p>
              </div>
            )}
          </section>

          {/* Examples */}
          <section className="surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[13px] font-bold uppercase tracking-wider text-slate-400">Examples</h3>
              <button
                type="button"
                onClick={() => setShowPinyin(!showPinyin)}
                className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[var(--card-border)] text-[12px] font-semibold text-slate-600 hover:text-slate-900"
                aria-pressed={showPinyin}
              >
                {showPinyin ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />} Pinyin
              </button>
            </div>
            <ul className="mt-3 divide-y divide-[var(--card-border)]">
              {point.examples.map((e) => (
                <li key={e.zh}>
                  <button
                    type="button"
                    onClick={() => speakChinese(e.zh, settings.audioSpeed)}
                    className="group w-full text-left py-3 flex items-start gap-3"
                  >
                    <span className="w-8 h-8 rounded-full bg-[var(--soft-red)] text-indigo-700 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <Volume2 className="w-4 h-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-hanzi text-[19px] leading-relaxed text-slate-900">
                        <Highlighted zh={e.zh} keyForm={point.key} />
                      </span>
                      {showPinyin && <span className="block text-[13px] text-slate-500 mt-0.5">{e.py}</span>}
                      <span className="block text-[13.5px] text-slate-600 mt-0.5">{e.en}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="space-y-4 min-w-0">
          {/* Mistakes */}
          {point.mistakes.length > 0 && (
            <section className="surface p-5 sm:p-6">
              <h3 className="text-[13px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700" /> Common mistakes
              </h3>
              <ul className="mt-3 space-y-3">
                {point.mistakes.map((m) => (
                  <li key={m.wrong} className="rounded-2xl border border-[var(--card-border)] overflow-hidden">
                    <div className="flex items-start gap-2.5 px-3.5 py-2.5 bg-rose-50">
                      <X className="w-4 h-4 text-rose-700 shrink-0 mt-1" strokeWidth={3} />
                      <span className="min-w-0">
                        <span className="block font-hanzi text-[16px] text-slate-500 line-through decoration-rose-400/70">{m.wrong}</span>
                        <Pinyin as="span" zh={m.wrong} className="block text-[12.5px] mt-0.5" />
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 px-3.5 py-2.5 bg-emerald-50">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-1" strokeWidth={3} />
                      <span className="min-w-0">
                        <span className="block font-hanzi text-[16px] font-semibold text-slate-900">{m.right}</span>
                        <Pinyin as="span" zh={m.right} hint className="block text-[12.5px] mt-0.5" />
                      </span>
                    </div>
                    <p className="px-3.5 py-2 text-[13px] text-slate-600">{m.why}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Quiz */}
          <GrammarQuiz key={point.id} point={point} onAllCorrect={() => onToggleLearned(true)} />

          <button
            type="button"
            onClick={() => {
              if (!learned) playSound('correct');
              onToggleLearned();
            }}
            className={`w-full h-12 rounded-2xl font-semibold text-[15px] inline-flex items-center justify-center gap-2 transition-colors ${
              learned
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-[0_6px_16px_-8px_rgb(168_69_44/0.7)]'
            }`}
          >
            <Check className="w-4 h-4" strokeWidth={3} />
            {learned ? 'Learned (tap to undo)' : 'Mark as learned'}
          </button>
        </div>
      </div>

      {/* Syllabus reference */}
      {syllabus.length > 0 && (
        <p className="text-[12px] text-slate-400 leading-relaxed pt-1">
          Official syllabus point{syllabus.length > 1 ? 's' : ''}:{' '}
          {syllabus.map((s, i) => (
            <span key={s!.id}>
              {i > 0 && ' · '}
              <span className="font-hanzi">{s!.name}</span>
            </span>
          ))}
        </p>
      )}

      {/* Next lesson */}
      {next && (
        <button
          type="button"
          onClick={() => onOpen(next.id)}
          className="surface lift group w-full text-left p-4 flex items-center gap-3"
        >
          <span className="text-[12px] font-semibold uppercase tracking-wider text-slate-400 shrink-0">Next</span>
          <span className="font-hanzi text-[17px] font-bold text-indigo-700 shrink-0">{next.key}</span>
          <span className="text-[14px] font-semibold text-slate-800 truncate flex-1">{next.title}</span>
          <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 shrink-0" />
        </button>
      )}
    </div>
  );
};

// ── Quick check ────────────────────────────────────────────────────

const GrammarQuiz: React.FC<{ point: GrammarPoint; onAllCorrect: () => void }> = ({ point, onAllCorrect }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const orders = useMemo(() => point.quiz.map((q, i) => stableOrder(`${point.id}-${i}`, q.options.length)), [point]);

  const answeredAll = Object.keys(answers).length === point.quiz.length;
  const correct = point.quiz.filter((_, i) => answers[i] === 0).length;

  useEffect(() => {
    if (answeredAll && correct === point.quiz.length) onAllCorrect();
    // Only when the last answer comes in
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [answeredAll]);

  return (
    <section className="surface p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[13px] font-bold uppercase tracking-wider text-slate-400">Quick check</h3>
        {answeredAll && (
          <span className={`text-[12.5px] font-bold ${correct === point.quiz.length ? 'text-emerald-700' : 'text-slate-600'}`}>
            {correct} / {point.quiz.length} correct
          </span>
        )}
      </div>
      <ol className="mt-3 space-y-5">
        {point.quiz.map((q, qi) => {
          const chosen = answers[qi];
          const done = chosen !== undefined;
          return (
            <li key={qi}>
              <p className="text-[14.5px] font-semibold text-slate-900 leading-snug">
                <span className="text-slate-400 mr-1.5">{qi + 1}.</span>
                <span className={CJK.test(q.question) ? 'font-hanzi' : ''}>{q.question}</span>
              </p>
              <Pinyin zh={q.question} hint className="text-[12.5px] mt-1 ml-5" />
              <div className="mt-2 grid gap-2">
                {orders[qi].map((oi) => {
                  const isRight = oi === 0;
                  const isChosen = chosen === oi;
                  let cls = 'bg-white border-[var(--card-border)] text-slate-800 hover:border-indigo-300';
                  if (done && isRight) cls = 'bg-emerald-50 border-emerald-200 text-emerald-800';
                  else if (done && isChosen) cls = 'bg-rose-50 border-rose-200 text-rose-800';
                  else if (done) cls = 'bg-white border-[var(--card-border)] text-slate-400';
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        playSound(isRight ? 'correct' : 'incorrect');
                        setAnswers((a) => ({ ...a, [qi]: oi }));
                      }}
                      className={`min-h-11 px-3.5 py-2 rounded-xl border text-left text-[15px] flex items-center gap-2 transition-colors ${cls}`}
                    >
                      <span className="flex-1">
                        <span className={CJK.test(q.options[oi]) ? 'font-hanzi' : ''}>{q.options[oi]}</span>
                        <Pinyin as="span" zh={q.options[oi]} force={done} className="block text-[12px] mt-0.5" />
                      </span>
                      {done && isRight && <Check className="w-4 h-4 shrink-0" strokeWidth={3} />}
                      {done && isChosen && !isRight && <X className="w-4 h-4 shrink-0" strokeWidth={3} />}
                    </button>
                  );
                })}
              </div>
              {done && <p className="mt-2 text-[13px] text-slate-600 leading-snug">{q.why}</p>}
            </li>
          );
        })}
      </ol>
      {answeredAll && (
        <button
          type="button"
          onClick={() => setAnswers({})}
          className="mt-4 h-9 px-4 rounded-full border border-[var(--card-border)] text-[13px] font-semibold text-slate-600 hover:text-slate-900"
        >
          Try again
        </button>
      )}
    </section>
  );
};

export default GrammarGuide;
