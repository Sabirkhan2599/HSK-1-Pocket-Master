// Spaced repetition using FSRS (the scheduler Anki offers), via ts-fsrs.
// Every flashcard rating updates the word's schedule; the word comes back
// when the learner is likely to be close to forgetting it.

import {
  Card,
  createEmptyCard,
  fsrs,
  generatorParameters,
  Grade,
  Rating,
  State
} from 'ts-fsrs';
import { LearningStatus, SrsCardData, WordProgress } from '../types';
import { endOfLocalDay, localDateKey } from './date';

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

const RATING_TO_GRADE: Record<ReviewRating, Grade> = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy
};

/** A word counts as "mastered" once its memory is expected to last 3+ weeks. */
export const MASTERED_STABILITY_DAYS = 21;

const scheduler = fsrs(
  generatorParameters({
    request_retention: 0.9,
    maximum_interval: 365,
    enable_fuzz: true
  })
);

function toCard(data?: SrsCardData): Card {
  if (!data) return createEmptyCard(new Date());
  return {
    due: new Date(data.due),
    stability: data.stability,
    difficulty: data.difficulty,
    elapsed_days: 0,
    scheduled_days: data.scheduledDays,
    learning_steps: data.learningSteps,
    reps: data.reps,
    lapses: data.lapses,
    state: data.state as State,
    last_review: data.lastReview ? new Date(data.lastReview) : undefined
  };
}

function fromCard(card: Card): SrsCardData {
  return {
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    scheduledDays: card.scheduled_days,
    learningSteps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    lastReview: card.last_review ? card.last_review.toISOString() : undefined
  };
}

/** Learning label shown in the app, derived from the schedule. */
export function statusFromCard(data: SrsCardData, rating: ReviewRating): LearningStatus {
  if (rating === 'again') return 'difficult';
  if (data.state === State.Review && data.stability >= MASTERED_STABILITY_DAYS) return 'mastered';
  if (data.lapses >= 3) return 'difficult';
  return 'learning';
}

/** Apply a flashcard rating and return the updated progress (does not save). */
export function applyReview(
  progress: WordProgress,
  rating: ReviewRating,
  now: Date = new Date()
): WordProgress {
  const { card } = scheduler.next(toCard(progress.srs), now, RATING_TO_GRADE[rating]);
  const srs = fromCard(card);
  const isCorrect = rating !== 'again';
  return {
    ...progress,
    srs,
    status: statusFromCard(srs, rating),
    nextReviewDate: srs.due,
    lastStudied: now.toISOString(),
    firstStudied: progress.firstStudied || localDateKey(now),
    reviewCount: (progress.reviewCount || 0) + 1,
    correctCount: (progress.correctCount || 0) + (isCorrect ? 1 : 0),
    incorrectCount: (progress.incorrectCount || 0) + (isCorrect ? 0 : 1)
  };
}

/** Short labels like "1m", "10m", "3d", "2mo" for each rating button. */
export function previewIntervals(
  progress: WordProgress | undefined,
  now: Date = new Date()
): Record<ReviewRating, string> {
  const preview = scheduler.repeat(toCard(progress?.srs), now);
  const label = (rating: ReviewRating) =>
    formatInterval(preview[RATING_TO_GRADE[rating]].card.due.getTime() - now.getTime());
  return { again: label('again'), hard: label('hard'), good: label('good'), easy: label('easy') };
}

export function formatInterval(ms: number): string {
  const minutes = Math.max(1, Math.round(ms / 60_000));
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo`;
  return `${Math.round(days / 365)}y`;
}

/** True if the word has never been reviewed with the scheduler. */
export function isNewWord(progress: WordProgress | undefined): boolean {
  return !progress?.srs && (!progress || progress.status === 'new');
}

/**
 * True if the word should be reviewed today.
 * Words marked Learning/Difficult/Mastered before the scheduler existed have
 * no schedule yet, so they are due once to place them on the schedule.
 */
export function isDue(progress: WordProgress | undefined, now: Date = new Date()): boolean {
  if (!progress) return false;
  if (progress.srs) return new Date(progress.srs.due).getTime() <= endOfLocalDay(now).getTime();
  return progress.status !== 'new';
}

/** True if the word is still in short "learning" steps (minutes, not days). */
export function isInLearningSteps(progress: WordProgress | undefined): boolean {
  const state = progress?.srs?.state;
  return state === State.Learning || state === State.Relearning;
}

export interface DailyQueue {
  due: number[];
  fresh: number[];
}

/**
 * Today's review: every due word (earliest first) plus a few new words in
 * syllabus order, limited by `newWordsPerDay` minus new words already started today.
 */
export function buildDailyQueue(
  wordIds: number[],
  progressMap: Record<number, WordProgress>,
  newWordsPerDay: number,
  now: Date = new Date()
): DailyQueue {
  const today = localDateKey(now);
  const dueTime = (id: number) => {
    const p = progressMap[id];
    return p?.srs ? new Date(p.srs.due).getTime() : 0;
  };
  const due = wordIds.filter((id) => isDue(progressMap[id], now)).sort((a, b) => dueTime(a) - dueTime(b));
  const startedToday = wordIds.filter((id) => progressMap[id]?.firstStudied === today).length;
  const allowance = Math.max(0, newWordsPerDay - startedToday);
  const fresh = wordIds.filter((id) => isNewWord(progressMap[id])).slice(0, allowance);
  return { due, fresh };
}
