// Pinyin everywhere: one "Show pinyin" switch for the whole app, plus small
// building blocks that show pinyin under Chinese text, or a "Pinyin" hint
// button when the switch is off.
//
// Most content already has hand-checked pinyin (words, examples, dialogues,
// stories, grammar examples). For anything without it (quiz options, grammar
// mistakes) we generate it with pinyin-pro, which is loaded only when first
// needed so it doesn't slow down the first page load.

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface PinyinState {
  show: boolean;
  setShow: (show: boolean) => void;
}

const PinyinContext = createContext<PinyinState>({ show: true, setShow: () => undefined });

export const PinyinProvider: React.FC<{ show: boolean; onChange: (show: boolean) => void; children: React.ReactNode }> = ({
  show,
  onChange,
  children
}) => <PinyinContext.Provider value={{ show, setShow: onChange }}>{children}</PinyinContext.Provider>;

/** Whether pinyin is switched on across the app, and a setter. */
export function usePinyin(): PinyinState {
  return useContext(PinyinContext);
}

const CJK = /[㐀-鿿]/;
const CJK_RUNS = /[㐀-鿿]+/g;

export function hasChinese(text: string): boolean {
  return CJK.test(text);
}

type PinyinFn = (text: string, opts?: Record<string, unknown>) => string;
let lib: PinyinFn | null = null;
let loading: Promise<PinyinFn> | null = null;
const cache = new Map<string, string>();

function loadLib(): Promise<PinyinFn> {
  if (lib) return Promise.resolve(lib);
  if (!loading) {
    loading = import('pinyin-pro').then((m) => {
      lib = m.pinyin as unknown as PinyinFn;
      return lib;
    });
  }
  return loading;
}

/** Pinyin for the Chinese parts of a string. English and blanks are left out ("她___茶" gives "tā … chá"). */
function convert(fn: PinyinFn, text: string): string {
  const runs = text.match(CJK_RUNS);
  if (!runs) return '';
  return runs.map((r) => fn(r, { toneType: 'symbol' })).join(' … ');
}

/** Pinyin for any Chinese text. Uses `given` when the content already has checked pinyin. */
export function usePinyinOf(text: string, given?: string, enabled = true): string | null {
  const known = given ?? (lib ? cachedConvert(text) : cache.get(text));
  const [value, setValue] = useState<string | null>(known ?? null);

  useEffect(() => {
    if (given !== undefined) {
      setValue(given);
      return;
    }
    if (!enabled || !hasChinese(text)) {
      setValue(hasChinese(text) ? null : '');
      return;
    }
    const hit = cache.get(text);
    if (hit !== undefined) {
      setValue(hit);
      return;
    }
    let alive = true;
    loadLib()
      .then(() => alive && setValue(cachedConvert(text)))
      .catch(() => alive && setValue(null));
    return () => {
      alive = false;
    };
  }, [text, given, enabled]);

  return given ?? value;
}

function cachedConvert(text: string): string {
  let hit = cache.get(text);
  if (hit === undefined && lib) {
    hit = convert(lib, text);
    cache.set(text, hit);
  }
  return hit ?? '';
}

/**
 * Pinyin line for a piece of Chinese text.
 * - Switch on: the pinyin is shown.
 * - Switch off, `hint`: a small "Pinyin" button shows it for this item only.
 * - Switch off, no hint: nothing.
 * `force` shows it whatever the switch says (e.g. after a quiz answer).
 */
export const Pinyin: React.FC<{
  zh: string;
  py?: string;
  hint?: boolean;
  force?: boolean;
  className?: string;
  as?: 'div' | 'span';
}> = ({ zh, py, hint = false, force = false, className = '', as = 'div' }) => {
  const { show } = usePinyin();
  const [peek, setPeek] = useState(false);
  // A new piece of text starts hidden again.
  useEffect(() => setPeek(false), [zh]);
  const visible = show || force || peek;
  const text = usePinyinOf(zh, py, visible);
  const Tag = as;

  if (!visible) {
    if (!hint || !hasChinese(zh)) return null;
    return (
      <Tag className={className}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setPeek(true);
          }}
          className="inline-flex items-center gap-1 h-6 px-2 rounded-full text-[11.5px] font-semibold text-slate-500 bg-slate-100 hover:text-indigo-700 hover:bg-[var(--soft-red)] transition-colors"
        >
          <Eye className="w-3 h-3" /> Pinyin
        </button>
      </Tag>
    );
  }
  if (!text) return null;
  return (
    <Tag className={`text-slate-500 ${className}`} lang="zh-Latn-pinyin">
      {text}
    </Tag>
  );
};

/** The switch shown at the top of each screen. */
export const PinyinToggle: React.FC<{ className?: string; compact?: boolean }> = ({ className = '', compact = false }) => {
  const { show, setShow } = usePinyin();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={show}
      onClick={() => setShow(!show)}
      title={show ? 'Hide pinyin' : 'Show pinyin'}
      className={`shrink-0 inline-flex items-center gap-1.5 h-9 rounded-full border text-[13px] font-semibold transition-colors ${
        compact ? 'px-2.5' : 'px-3.5'
      } ${
        show
          ? 'bg-[var(--soft-red)] border-indigo-600/30 text-indigo-700'
          : 'bg-[var(--surface-solid)] border-[var(--card-border)] text-slate-500 hover:text-slate-800'
      } ${className}`}
    >
      {show ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
      <span>Pinyin</span>
    </button>
  );
};

/**
 * Hide one word's pinyin inside a sentence's pinyin, for fill-in-the-blank
 * questions ("Huānyíng nǐ lái" with "lái" gives "Huānyíng nǐ ＿＿").
 * Returns null when the word can't be found, so the answer is never given away.
 */
export function maskPinyin(sentence: string, word: string): string | null {
  const syllables = word.trim().split(/[\s']+/).filter(Boolean);
  if (syllables.length === 0) return null;
  const esc = syllables.map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const re = new RegExp(`(^|[^\\p{L}])${esc.join("[\\s']*")}(?![\\p{L}])`, 'iu');
  if (!re.test(sentence)) return null;
  return sentence.replace(re, (_m, lead: string) => `${lead}＿＿`);
}
