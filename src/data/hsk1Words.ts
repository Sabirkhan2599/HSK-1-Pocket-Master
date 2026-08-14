import { HSKWord, WordCategory } from '../types';
import { wordsPart1 } from './wordsPart1';
import { wordsPart2 } from './wordsPart2';
import { wordsPart3 } from './wordsPart3';
import { wordsPart4 } from './wordsPart4';

export const ALL_HSK1_WORDS: HSKWord[] = [
  ...wordsPart1,
  ...wordsPart2,
  ...wordsPart3,
  ...wordsPart4
];

export const CATEGORIES: WordCategory[] = [
  'Greetings & Polite',
  'Self & People',
  'Family & Friends',
  'School & Learning',
  'Numbers & Shopping',
  'Food & Dining',
  'Time & Dates',
  'Home & Living',
  'Places & Transport',
  'Hospital & Health',
  'Feelings & Actions',
  'Grammar & Core Words'
];

export function getWordById(id: number): HSKWord | undefined {
  return ALL_HSK1_WORDS.find(w => w.id === id);
}

export function searchWords(query: string, categoryFilter?: string): HSKWord[] {
  const q = query.trim().toLowerCase();
  return ALL_HSK1_WORDS.filter(word => {
    const matchesCategory = !categoryFilter || categoryFilter === 'all' || word.category === categoryFilter;
    if (!matchesCategory) return false;
    if (!q) return true;
    return (
      word.hanzi.includes(q) ||
      word.pinyin.toLowerCase().includes(q) ||
      word.english.toLowerCase().includes(q) ||
      word.partOfSpeech.toLowerCase().includes(q)
    );
  });
}
