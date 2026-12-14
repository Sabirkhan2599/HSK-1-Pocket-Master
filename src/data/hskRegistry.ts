import { HSKLevel, HSKWord } from '../types';
import { ALL_HSK1_WORDS } from './hsk1Words';
import { ALL_HSK2_WORDS } from './hsk2Words';

export interface HSKLevelConfig {
  level: HSKLevel;
  name: string;
  badge: string;
  cefr: string;
  totalWords: number;
  description: string;
  themeColor: {
    primary: string;
    light: string;
    border: string;
    text: string;
    gradient: string;
  };
}

export const HSK_LEVELS: HSKLevelConfig[] = [
  {
    level: 1,
    name: 'HSK 1',
    badge: 'Foundation A1',
    cefr: 'CEFR Pre-A1 to A1',
    totalWords: ALL_HSK1_WORDS.length,
    description: 'Basic daily survival Chinese, greetings, shopping, numbers, time, family & simple queries.',
    themeColor: {
      primary: 'bg-indigo-600 hover:bg-indigo-700',
      light: 'bg-indigo-50 text-indigo-700',
      border: 'border-indigo-200',
      text: 'text-indigo-600',
      gradient: 'from-indigo-600 to-purple-600'
    }
  },
  {
    level: 2,
    name: 'HSK 2',
    badge: 'Elementary A1',
    cefr: 'CEFR A1',
    totalWords: ALL_HSK2_WORDS.length,
    description: 'Elementary conversational Chinese, travel, directions, opinions, health, routines & grammar.',
    themeColor: {
      primary: 'bg-emerald-600 hover:bg-emerald-700',
      light: 'bg-emerald-50 text-emerald-700',
      border: 'border-emerald-200',
      text: 'text-emerald-600',
      gradient: 'from-emerald-600 to-teal-600'
    }
  }
];

// Ensure all HSK 1 words have level 1 set
const HSK1_WORDS_WITH_LEVEL: HSKWord[] = ALL_HSK1_WORDS.map((w) => ({
  ...w,
  level: 1
}));

export const ALL_COMBINED_WORDS: HSKWord[] = [
  ...HSK1_WORDS_WITH_LEVEL,
  ...ALL_HSK2_WORDS
];

export function getWordsByLevel(level: HSKLevel): HSKWord[] {
  if (level === 2) {
    return ALL_HSK2_WORDS;
  }
  return HSK1_WORDS_WITH_LEVEL;
}

export function getAllWords(): HSKWord[] {
  return ALL_COMBINED_WORDS;
}

export function getLevelConfig(level: HSKLevel): HSKLevelConfig {
  return HSK_LEVELS.find((l) => l.level === level) || HSK_LEVELS[0];
}
