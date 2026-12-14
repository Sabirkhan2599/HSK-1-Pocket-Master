// Types for the grammar guide. Lessons are written in a compact form
// (see lesson() below) so the data files stay readable.

import type { HSKLevel } from '../../types';

export type GrammarCategory =
  | 'basics'
  | 'questions'
  | 'time'
  | 'verbs'
  | 'complements'
  | 'adverbs'
  | 'prepositions'
  | 'particles'
  | 'numbers'
  | 'compare'
  | 'special'
  | 'linking'
  | 'patterns'
  | 'words';

/** English-tense style groups used by the "Time & tense" map. */
export type TenseKey =
  | 'present'
  | 'progressive'
  | 'state'
  | 'past'
  | 'pastNegative'
  | 'experience'
  | 'already'
  | 'emphasisPast'
  | 'change'
  | 'future'
  | 'nearFuture'
  | 'justNow'
  | 'duration'
  | 'continue';

export interface GrammarExample {
  zh: string;
  py: string;
  en: string;
}

export interface GrammarMistake {
  wrong: string;
  right: string;
  why: string;
}

export interface GrammarQuiz {
  question: string;
  /** The first option is the correct one; the screen shuffles them. */
  options: string[];
  why: string;
}

export interface GrammarPoint {
  id: string;
  level: HSKLevel;
  category: GrammarCategory;
  /** Short English title, e.g. "了 after a verb: finished actions". */
  title: string;
  /** The key Chinese form shown large on the card, e.g. "了". */
  key: string;
  /** One line that says what it is for. */
  summary: string;
  /** Plain-English explanation, a few sentences. */
  explanation: string;
  /** Structure formulas, e.g. "Subject + Verb + 了 + Object". */
  patterns: string[];
  examples: GrammarExample[];
  mistakes: GrammarMistake[];
  quiz: GrammarQuiz[];
  /** Official syllabus items this lesson teaches (ids from grammarSyllabus.ts). */
  covers: string[];
  /** Where it sits on the English-tense map, if it is about time. */
  tense?: TenseKey;
  /** A short tip, e.g. how it compares with English. */
  tip?: string;
}

type Ex = [zh: string, py: string, en: string];
type Mis = [wrong: string, right: string, why: string];
type Q = [question: string, options: string[], why: string];

export interface LessonInput {
  id: string;
  cat: GrammarCategory;
  title: string;
  key: string;
  sum: string;
  exp: string;
  pat: string[];
  ex: Ex[];
  mis?: Mis[];
  quiz: Q[];
  cov: string[];
  tense?: TenseKey;
  tip?: string;
}

/** Turns the compact form used in the data files into a GrammarPoint. */
export function lesson(level: HSKLevel) {
  return (l: LessonInput): GrammarPoint => ({
    id: l.id,
    level,
    category: l.cat,
    title: l.title,
    key: l.key,
    summary: l.sum,
    explanation: l.exp,
    patterns: l.pat,
    examples: l.ex.map(([zh, py, en]) => ({ zh, py, en })),
    mistakes: (l.mis ?? []).map(([wrong, right, why]) => ({ wrong, right, why })),
    quiz: l.quiz.map(([question, options, why]) => ({ question, options, why })),
    covers: l.cov,
    tense: l.tense,
    tip: l.tip
  });
}
