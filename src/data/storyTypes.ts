import type { HSKLevel } from '../types';

/**
 * One word (or punctuation mark) in a story sentence:
 * [text] for punctuation, [text, pinyin] for a name, [text, pinyin, wordId] for an HSK word.
 */
export type StoryToken = [string] | [string, string] | [string, string, number];

export interface StorySentence {
  /** The sentence in Chinese characters */
  zh: string;
  /** English translation */
  en: string;
  /** The sentence split into words, each linked to the HSK word list */
  t: StoryToken[];
  /**
   * Optional recorded audio for this sentence (a URL). Not used yet: until
   * recordings exist, the app reads the sentence aloud with speakChinese(),
   * which also plays a recording when the audio catalogue has one.
   */
  audio?: string;
}

export interface StoryQuestion {
  q: string;
  options: string[];
  /** Index of the right option */
  answer: number;
}

export interface Story {
  id: string;
  level: HSKLevel;
  kind: 'short' | 'long';
  title: string;
  titleEn: string;
  summary: string;
  /** One character shown on the story's cover */
  cover: string;
  /** Number of Chinese characters in the story */
  chars: number;
  /** Words from this story's own level that appear most often */
  keyVocabIds: number[];
  paragraphs: StorySentence[][];
  questions: StoryQuestion[];
  /** Optional recording of the whole story (a URL), for later. */
  audio?: string;
}
