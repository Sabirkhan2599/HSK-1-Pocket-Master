import { HSKLevel, HSKWord } from '../types';
import { ALL_HSK1_WORDS } from './hsk1Words';
import { ALL_HSK2_WORDS } from './hsk2Words';
import { ALL_HSK3_WORDS } from './hsk3Words';
import { ALL_HSK4_WORDS } from './hsk4Words';

/**
 * Tailwind classes for each level's accent colour. Written out in full so
 * Tailwind can find them when it builds the CSS.
 */
export interface LevelStyle {
  /** Icon or accent text, e.g. text-indigo-600 */
  icon: string;
  /** Dark text on a light, selected pill */
  strongText: string;
  /** Light badge: background, text and border */
  badge: string;
  /** Light badge without a border */
  softBadge: string;
  /** White pill with a coloured border (selected state) */
  selectedPill: string;
  /** Thin coloured border for a white pill */
  pillBorder: string;
  /** Solid coloured button (selected state) */
  solid: string;
  /** Solid coloured button with a darker border */
  solidStrong: string;
  /** Small coloured dot */
  dot: string;
  /** Speaker avatar */
  avatar: string;
  /** Highlighted chat bubble */
  bubbleActive: string;
  /** Second speaker's chat bubble */
  bubble: string;
}

export interface HSKLevelConfig {
  level: HSKLevel;
  name: string;
  badge: string;
  cefr: string;
  totalWords: number;
  description: string;
  style: LevelStyle;
}

const STYLES: Record<HSKLevel, LevelStyle> = {
  1: {
    icon: 'text-indigo-600',
    strongText: 'text-indigo-950',
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    softBadge: 'bg-indigo-50 text-indigo-700',
    selectedPill: 'bg-white text-indigo-900 shadow-xs border border-indigo-100/80',
    pillBorder: 'border-indigo-100',
    solid: 'bg-indigo-600 text-white border-indigo-600 shadow-sm',
    solidStrong: 'bg-indigo-600 text-white border-indigo-700 shadow-xs font-bold',
    dot: 'bg-indigo-500',
    avatar: 'bg-indigo-100 text-indigo-700 border border-indigo-200',
    bubbleActive: 'bg-indigo-50 border-indigo-400 shadow-sm ring-2 ring-indigo-400',
    bubble: 'bg-indigo-50/40 border-indigo-100 hover:border-indigo-300 hover:bg-indigo-50/70'
  },
  2: {
    icon: 'text-emerald-600',
    strongText: 'text-emerald-950',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    softBadge: 'bg-emerald-50 text-emerald-700',
    selectedPill: 'bg-white text-emerald-800 shadow-xs border border-emerald-100/80',
    pillBorder: 'border-emerald-100',
    solid: 'bg-emerald-600 text-white border-emerald-600 shadow-sm',
    solidStrong: 'bg-emerald-600 text-white border-emerald-700 shadow-xs font-bold',
    dot: 'bg-emerald-500',
    avatar: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    bubbleActive: 'bg-emerald-50 border-emerald-400 shadow-sm ring-2 ring-emerald-400',
    bubble: 'bg-emerald-50/40 border-emerald-100 hover:border-emerald-300 hover:bg-emerald-50/70'
  },
  3: {
    icon: 'text-amber-600',
    strongText: 'text-amber-950',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
    softBadge: 'bg-amber-50 text-amber-700',
    selectedPill: 'bg-white text-amber-900 shadow-xs border border-amber-100/80',
    pillBorder: 'border-amber-100',
    solid: 'bg-amber-600 text-white border-amber-600 shadow-sm',
    solidStrong: 'bg-amber-600 text-white border-amber-700 shadow-xs font-bold',
    dot: 'bg-amber-500',
    avatar: 'bg-amber-100 text-amber-700 border border-amber-200',
    bubbleActive: 'bg-amber-50 border-amber-400 shadow-sm ring-2 ring-amber-400',
    bubble: 'bg-amber-50/40 border-amber-100 hover:border-amber-300 hover:bg-amber-50/70'
  },
  4: {
    icon: 'text-rose-600',
    strongText: 'text-rose-950',
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    softBadge: 'bg-rose-50 text-rose-700',
    selectedPill: 'bg-white text-rose-900 shadow-xs border border-rose-100/80',
    pillBorder: 'border-rose-100',
    solid: 'bg-rose-600 text-white border-rose-600 shadow-sm',
    solidStrong: 'bg-rose-600 text-white border-rose-700 shadow-xs font-bold',
    dot: 'bg-rose-500',
    avatar: 'bg-rose-100 text-rose-700 border border-rose-200',
    bubbleActive: 'bg-rose-50 border-rose-400 shadow-sm ring-2 ring-rose-400',
    bubble: 'bg-rose-50/40 border-rose-100 hover:border-rose-300 hover:bg-rose-50/70'
  }
};

// Ensure all HSK 1 words have level 1 set
const HSK1_WORDS_WITH_LEVEL: HSKWord[] = ALL_HSK1_WORDS.map((w) => ({
  ...w,
  level: 1
}));

const WORDS_BY_LEVEL: Record<HSKLevel, HSKWord[]> = {
  1: HSK1_WORDS_WITH_LEVEL,
  2: ALL_HSK2_WORDS,
  3: ALL_HSK3_WORDS,
  4: ALL_HSK4_WORDS
};

export const HSK_LEVELS: HSKLevelConfig[] = [
  {
    level: 1,
    name: 'HSK 1',
    badge: 'Foundation A1',
    cefr: 'CEFR Pre-A1 to A1',
    totalWords: WORDS_BY_LEVEL[1].length,
    description: 'Basic daily survival Chinese, greetings, shopping, numbers, time, family & simple queries.',
    style: STYLES[1]
  },
  {
    level: 2,
    name: 'HSK 2',
    badge: 'Elementary A1',
    cefr: 'CEFR A1',
    totalWords: WORDS_BY_LEVEL[2].length,
    description: 'Elementary conversational Chinese, travel, directions, opinions, health, routines & grammar.',
    style: STYLES[2]
  },
  {
    level: 3,
    name: 'HSK 3',
    badge: 'Pre-Intermediate A2',
    cefr: 'CEFR A2',
    totalWords: WORDS_BY_LEVEL[3].length,
    description: 'Everyday life in more detail: school, work, weather, health, feelings and plans.',
    style: STYLES[3]
  },
  {
    level: 4,
    name: 'HSK 4',
    badge: 'Intermediate B1',
    cefr: 'CEFR A2+ to B1',
    totalWords: WORDS_BY_LEVEL[4].length,
    description: 'Independent Chinese: opinions, society, travel, study and work, with longer sentences.',
    style: STYLES[4]
  }
];

export const ALL_COMBINED_WORDS: HSKWord[] = [
  ...WORDS_BY_LEVEL[1],
  ...WORDS_BY_LEVEL[2],
  ...WORDS_BY_LEVEL[3],
  ...WORDS_BY_LEVEL[4]
];

const LEVEL_BY_ID = new Map<number, HSKLevel>(
  ALL_COMBINED_WORDS.map((w) => [w.id, (w.level || 1) as HSKLevel])
);

export function getWordsByLevel(level: HSKLevel): HSKWord[] {
  return WORDS_BY_LEVEL[level] || WORDS_BY_LEVEL[1];
}

export function getAllWords(): HSKWord[] {
  return ALL_COMBINED_WORDS;
}

export function getLevelConfig(level: HSKLevel): HSKLevelConfig {
  return HSK_LEVELS.find((l) => l.level === level) || HSK_LEVELS[0];
}

/** Accent classes for a level (falls back to HSK 1). */
export function getLevelStyle(level: HSKLevel | undefined): LevelStyle {
  return STYLES[level || 1] || STYLES[1];
}

/** The HSK level a word belongs to. */
export function getWordLevel(word: HSKWord): HSKLevel {
  return word.level || LEVEL_BY_ID.get(word.id) || 1;
}

/** Turns any saved value into a valid level (older saves may hold anything). */
export function normalizeLevel(value: unknown): HSKLevel {
  return value === 2 || value === 3 || value === 4 ? value : 1;
}
