export type LearningStatus = 'new' | 'learning' | 'mastered' | 'difficult';

export type HSKLevel = 1 | 2 | 3 | 4;

export type WordCategory =
  | 'Greetings & Polite'
  | 'Self & People'
  | 'Family & Friends'
  | 'School & Learning'
  | 'Numbers & Shopping'
  | 'Food & Dining'
  | 'Time & Dates'
  | 'Home & Living'
  | 'Places & Transport'
  | 'Hospital & Health'
  | 'Feelings & Actions'
  | 'Grammar & Core Words'
  | 'Work & Society'
  | 'Nature & Weather';

export interface ExampleSentence {
  hanzi: string;
  pinyin: string;
  english: string;
}

export interface HSKWord {
  id: number;
  level?: HSKLevel;
  hanzi: string;
  pinyin: string;
  english: string;
  partOfSpeech: string;
  category: WordCategory;
  tones: number[];
  radical?: string;
  strokes?: number;
  example: ExampleSentence;
  usageTip?: string;
}

/**
 * Spaced-repetition schedule for one word, saved in localStorage.
 * Mirrors the FSRS `Card` from ts-fsrs, with dates stored as ISO strings.
 */
export interface SrsCardData {
  due: string;
  stability: number;
  difficulty: number;
  scheduledDays: number;
  learningSteps: number;
  reps: number;
  lapses: number;
  /** 0 New, 1 Learning, 2 Review, 3 Relearning (ts-fsrs State) */
  state: number;
  lastReview?: string;
}

export interface WordProgress {
  wordId: number;
  status: LearningStatus;
  reviewCount: number;
  correctCount: number;
  incorrectCount: number;
  lastStudied?: string;
  /** When the word is next due for review (ISO date-time). Same as srs.due. */
  nextReviewDate?: string;
  /** Local day (YYYY-MM-DD) the word was first reviewed in flashcards. */
  firstStudied?: string;
  /** FSRS schedule. Missing until the word is first reviewed. */
  srs?: SrsCardData;
  isFavorite: boolean;
  notes?: string;
  /** When the learner last changed this word on any device (ISO). Used to merge progress between devices. */
  updatedAt?: string;
}

export interface UserStats {
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  dailyGoal: number; // words to review per day (e.g. 20)
  todayReviewedCount: number;
  totalQuizzesTaken: number;
  totalGamesPlayed: number;
  highScores: {
    speedChallenge: number;
    memoryMatch: number;
    wordQuiz: number;
    listening: number;
  };
  /** Longest streak ever reached. Missing in older saves (then the current streak counts). */
  bestStreak?: number;
  /** Titles and frames the learner has earned: award id -> local day (YYYY-MM-DD) it was earned. Kept even if a word is later forgotten. */
  awards?: Record<string, string>;
}

export interface AppSettings {
  showPinyin: boolean;
  showEnglish: boolean;
  audioSpeed: number; // 0.75, 1.0, 1.25
  autoPlayAudio: boolean;
  dailyGoalWords: number;
  /** How many never-seen words the daily review adds. */
  newWordsPerDay: number;
  targetCategory: string;
  currentLevel: HSKLevel;
  /** First name, used in the greeting. Optional. */
  userName?: string;
  /** The earned title shown under the learner's name (award id). Empty: show the level. */
  profileTitle?: string;
  /** The avatar frame the learner picked (frame id). */
  profileFrame?: string;
  /** When the profile photo last changed (ISO), and whether it was removed. Tells other devices to fetch the new photo. */
  avatar?: { updatedAt: string; removed?: boolean };
  /** Characters to write from memory in the daily session. 0 turns it off; missing means 3. */
  dailyWriting?: number;
  /** When the learner last changed a setting (ISO). Used to merge settings between devices. */
  updatedAt?: string;
}

export interface DialogueLine {
  speaker: string;
  hanzi: string;
  pinyin: string;
  english: string;
  relatedWordIds?: number[];
}

export interface SituationDialogue {
  id: string;
  level?: HSKLevel;
  title: string;
  titleEn: string;
  category: string;
  description: string;
  icon: string;
  lines: DialogueLine[];
  keyVocabIds: number[];
}

