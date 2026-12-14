import { HSKWord, WordCategory } from '../types';
import { wordsPart1 } from './wordsPart1';
import { wordsPart2 } from './wordsPart2';
import { wordsPart3 } from './wordsPart3';

export const ALL_HSK1_WORDS: HSKWord[] = [
  ...wordsPart1,
  ...wordsPart2,
  ...wordsPart3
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
