export type LearningStatus = 'new' | 'learning' | 'mastered' | 'difficult';

export type TabType = 
  | 'words'
  | 'flashcards'
  | 'listening'
  | 'reading'
  | 'writing'
  | 'speaking'
  | 'situations'
  | 'games'
  | 'progress';

export type HSKLevel = 1 | 2;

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
  | 'Grammar & Core Words';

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

export interface WordProgress {
  wordId: number;
  status: LearningStatus;
  reviewCount: number;
  correctCount: number;
  incorrectCount: number;
  lastStudied?: string;
  nextReviewDate?: string;
  isFavorite: boolean;
  notes?: string;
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
}

export interface AppSettings {
  showPinyin: boolean;
  showEnglish: boolean;
  audioSpeed: number; // 0.75, 1.0, 1.25
  autoPlayAudio: boolean;
  dailyGoalWords: number;
  targetCategory: string;
  currentLevel: HSKLevel;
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

