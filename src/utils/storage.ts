import { AppSettings, UserStats, WordProgress, LearningStatus } from '../types';
import { ALL_COMBINED_WORDS } from '../data/hskRegistry';

const PROGRESS_STORAGE_KEY = 'hsk_word_progress_v3';
const LEGACY_PROGRESS_STORAGE_KEY = 'hsk1_word_progress_v2';
const STATS_STORAGE_KEY = 'hsk_user_stats_v3';
const SETTINGS_STORAGE_KEY = 'hsk_settings_v3';

export const DEFAULT_SETTINGS: AppSettings = {
  showPinyin: true,
  showEnglish: true,
  audioSpeed: 0.9,
  autoPlayAudio: true,
  dailyGoalWords: 20,
  targetCategory: 'all',
  currentLevel: 1
};

export const DEFAULT_STATS: UserStats = {
  xp: 0,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  dailyGoal: 20,
  todayReviewedCount: 0,
  totalQuizzesTaken: 0,
  totalGamesPlayed: 0,
  highScores: {
    speedChallenge: 0,
    memoryMatch: 0,
    wordQuiz: 0,
    listening: 0
  }
};

export function loadWordProgressMap(): Record<number, WordProgress> {
  try {
    let raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) {
      // Check legacy key for migration
      raw = localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY);
    }
    if (raw) {
      const existingMap: Record<number, WordProgress> = JSON.parse(raw);
      // Ensure any newly added words (e.g. HSK 2) are initialized
      let hasMissing = false;
      ALL_COMBINED_WORDS.forEach((word) => {
        if (!existingMap[word.id]) {
          hasMissing = true;
          existingMap[word.id] = {
            wordId: word.id,
            status: 'new',
            reviewCount: 0,
            correctCount: 0,
            incorrectCount: 0,
            isFavorite: false
          };
        }
      });
      if (hasMissing) {
        saveWordProgressMap(existingMap);
      }
      return existingMap;
    }
  } catch (e) {
    console.error('Failed to load progress from localStorage', e);
  }

  // Initial progress: first 10 words of HSK 1 are 'learning', rest 'new'
  const initialMap: Record<number, WordProgress> = {};
  ALL_COMBINED_WORDS.forEach((word, idx) => {
    initialMap[word.id] = {
      wordId: word.id,
      status: idx < 10 ? 'learning' : 'new',
      reviewCount: 0,
      correctCount: 0,
      incorrectCount: 0,
      isFavorite: false
    };
  });
  saveWordProgressMap(initialMap);
  return initialMap;
}

export function saveWordProgressMap(map: Record<number, WordProgress>) {
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch (e) {
    console.error('Failed to save progress to localStorage', e);
  }
}

export function loadUserStats(): UserStats {
  try {
    const raw = localStorage.getItem(STATS_STORAGE_KEY);
    if (raw) {
      const parsed: UserStats = JSON.parse(raw);
      const today = new Date().toISOString().slice(0, 10);
      
      // Update streak and reset today's count if new day
      if (parsed.lastActiveDate !== today) {
        const lastDate = new Date(parsed.lastActiveDate);
        const currentDate = new Date(today);
        const diffDays = Math.round((currentDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));
        
        if (diffDays === 1) {
          parsed.streakDays += 1;
        } else if (diffDays > 1) {
          parsed.streakDays = 1;
        }
        parsed.todayReviewedCount = 0;
        parsed.lastActiveDate = today;
        saveUserStats(parsed);
      }
      return parsed;
    }
  } catch (e) {
    console.error('Failed to load stats', e);
  }
  return DEFAULT_STATS;
}

export function saveUserStats(stats: UserStats) {
  try {
    localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats', e);
  }
}

export function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    }
  } catch (e) {
    console.error('Failed to load settings', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveSettings(settings: AppSettings) {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings', e);
  }
}

export function updateWordStatus(
  wordId: number,
  status: LearningStatus,
  isCorrect?: boolean
): Record<number, WordProgress> {
  const map = loadWordProgressMap();
  const current = map[wordId] || {
    wordId,
    status: 'new',
    reviewCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    isFavorite: false
  };

  current.status = status;
  current.reviewCount = (current.reviewCount || 0) + 1;
  current.lastStudied = new Date().toISOString();

  if (isCorrect === true) {
    current.correctCount = (current.correctCount || 0) + 1;
  } else if (isCorrect === false) {
    current.incorrectCount = (current.incorrectCount || 0) + 1;
  }

  map[wordId] = current;
  saveWordProgressMap(map);

  // Update XP & Daily Count
  const stats = loadUserStats();
  stats.xp += isCorrect ? 15 : 5;
  stats.todayReviewedCount += 1;
  saveUserStats(stats);

  return map;
}

export function toggleWordFavorite(wordId: number): boolean {
  const map = loadWordProgressMap();
  if (map[wordId]) {
    map[wordId].isFavorite = !map[wordId].isFavorite;
    saveWordProgressMap(map);
    return map[wordId].isFavorite;
  }
  return false;
}
