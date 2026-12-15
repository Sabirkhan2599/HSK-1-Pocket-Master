// Titles and avatar frames that learners earn from real study milestones.
//
// There are no points: every award comes from something the learner actually did (words they
// know well, HSK levels they finished, days in a row they studied). Pure functions only, so the
// rules are easy to test. The screens live in components/profile.

import { HSKLevel, HSKWord, UserStats, WordProgress } from '../types';

/** Share of a level's words that must be "known well" for the level to count as finished. */
export const LEVEL_COMPLETE_SHARE = 0.9;

/** What the award rules look at. Built from the learner's progress with `measureProgress`. */
export interface ProgressMeasure {
  /** Words known well, in all levels. */
  knownWell: number;
  /** Words studied at least once, in all levels. */
  started: number;
  /** Longest streak ever (days). */
  bestStreak: number;
  /** Per level: words known well and the level's size. */
  levels: Record<HSKLevel, { knownWell: number; total: number }>;
}

export function measureProgress(
  allWords: HSKWord[],
  progressMap: Record<number, WordProgress>,
  stats: Pick<UserStats, 'streakDays' | 'bestStreak'>,
  levelOf: (w: HSKWord) => HSKLevel
): ProgressMeasure {
  const levels = {
    1: { knownWell: 0, total: 0 },
    2: { knownWell: 0, total: 0 },
    3: { knownWell: 0, total: 0 },
    4: { knownWell: 0, total: 0 }
  } as ProgressMeasure['levels'];
  let knownWell = 0;
  let started = 0;
  for (const w of allWords) {
    const lv = levels[levelOf(w)];
    lv.total++;
    const p = progressMap[w.id];
    if (!p) continue;
    if (p.status === 'mastered') {
      lv.knownWell++;
      knownWell++;
    }
    if (p.status !== 'new' || p.reviewCount > 0 || p.srs) started++;
  }
  return {
    knownWell,
    started,
    bestStreak: Math.max(stats.bestStreak || 0, stats.streakDays || 0),
    levels
  };
}

export type AwardGroup = 'path' | 'devotion' | 'words';

export interface Award {
  id: string;
  group: AwardGroup;
  /** The title in Chinese, shown large. */
  hanzi: string;
  pinyin: string;
  /** The title in English. */
  title: string;
  /** How to earn it, in plain words. */
  requirement: string;
  /** Short story behind the name. */
  meaning: string;
  /** Progress towards it: [done, needed]. */
  progress: (m: ProgressMeasure) => [number, number];
  /** Frame unlocked together with this title, if any. */
  frame?: FrameId;
}

function levelGoal(m: ProgressMeasure, level: HSKLevel): [number, number] {
  const { knownWell, total } = m.levels[level];
  return [knownWell, Math.max(1, Math.ceil(total * LEVEL_COMPLETE_SHARE))];
}

/**
 * The scholar's path follows the ranks of the old imperial exams (科举), a fitting story for an
 * exam-prep app: each HSK level finished lifts the learner one rank.
 */
export const AWARDS: Award[] = [
  {
    id: 'qimeng',
    group: 'path',
    hanzi: '启蒙',
    pinyin: 'qǐméng',
    title: 'First Light',
    requirement: 'Study your first 10 words',
    meaning: 'The first lesson a child receives: the moment learning begins.',
    progress: (m) => [m.started, 10],
    frame: 'ink'
  },
  {
    id: 'xiucai',
    group: 'path',
    hanzi: '秀才',
    pinyin: 'xiùcai',
    title: 'Licentiate',
    requirement: 'Finish HSK 1: know 90% of its words well',
    meaning: 'The first degree of the imperial exams, earned in the local exams.',
    progress: (m) => levelGoal(m, 1),
    frame: 'cinnabar'
  },
  {
    id: 'juren',
    group: 'path',
    hanzi: '举人',
    pinyin: 'jǔrén',
    title: 'Provincial Graduate',
    requirement: 'Finish HSK 2: know 90% of its words well',
    meaning: 'Passed the provincial exam and became eligible to sit in the capital.',
    progress: (m) => levelGoal(m, 2)
  },
  {
    id: 'jinshi',
    group: 'path',
    hanzi: '进士',
    pinyin: 'jìnshì',
    title: 'Metropolitan Graduate',
    requirement: 'Finish HSK 3: know 90% of its words well',
    meaning: 'The highest degree, earned in the capital by only a few hundred each round.',
    progress: (m) => levelGoal(m, 3),
    frame: 'gold'
  },
  {
    id: 'zhuangyuan',
    group: 'path',
    hanzi: '状元',
    pinyin: 'zhuàngyuan',
    title: 'Top Scholar',
    requirement: 'Finish HSK 4: know 90% of its words well',
    meaning: 'First place in the palace exam, the most celebrated scholar of the empire.',
    progress: (m) => levelGoal(m, 4),
    frame: 'imperial'
  },
  {
    id: 'hengxin',
    group: 'devotion',
    hanzi: '恒心',
    pinyin: 'héngxīn',
    title: 'Steadfast',
    requirement: 'Study 7 days in a row',
    meaning: 'A constant heart: the patience that every language asks for.',
    progress: (m) => [m.bestStreak, 7],
    frame: 'jade'
  },
  {
    id: 'duxing',
    group: 'devotion',
    hanzi: '笃行',
    pinyin: 'dǔxíng',
    title: 'Devoted',
    requirement: 'Study 30 days in a row',
    meaning: 'From the Doctrine of the Mean: to practise with sincerity, every day.',
    progress: (m) => [m.bestStreak, 30],
    frame: 'bronze'
  },
  {
    id: 'bairi',
    group: 'devotion',
    hanzi: '百日之功',
    pinyin: 'bǎi rì zhī gōng',
    title: 'Hundred Days',
    requirement: 'Study 100 days in a row',
    meaning: 'A hundred days of effort: the work that turns study into skill.',
    progress: (m) => [m.bestStreak, 100]
  },
  {
    id: 'hanchuang',
    group: 'devotion',
    hanzi: '十年寒窗',
    pinyin: 'shí nián hán chuāng',
    title: 'The Scholar’s Window',
    requirement: 'Study 365 days in a row',
    meaning: 'Years at a cold window: the quiet devotion behind every great scholar.',
    progress: (m) => [m.bestStreak, 365]
  },
  {
    id: 'shizi',
    group: 'words',
    hanzi: '识字',
    pinyin: 'shízì',
    title: 'Lettered',
    requirement: 'Know 100 words well',
    meaning: 'To know characters: the old word for being able to read.',
    progress: (m) => [m.knownWell, 100]
  },
  {
    id: 'bowen',
    group: 'words',
    hanzi: '博闻',
    pinyin: 'bówén',
    title: 'Well-read',
    requirement: 'Know 500 words well',
    meaning: 'Having heard and read widely.',
    progress: (m) => [m.knownWell, 500]
  },
  {
    id: 'xuefu',
    group: 'words',
    hanzi: '学富五车',
    pinyin: 'xué fù wǔ chē',
    title: 'Five Carts of Learning',
    requirement: 'Know 1,000 words well',
    meaning: 'Said of Huizi, whose books filled five carts: a person of great learning.',
    progress: (m) => [m.knownWell, 1000]
  },
  {
    id: 'jinglun',
    group: 'words',
    hanzi: '满腹经纶',
    pinyin: 'mǎn fù jīng lún',
    title: 'Master of Words',
    requirement: 'Know all 2,000 HSK 1–4 words well',
    meaning: 'A mind full of learning, ready for any task.',
    progress: (m) => {
      const total = m.levels[1].total + m.levels[2].total + m.levels[3].total + m.levels[4].total;
      return [m.knownWell, Math.max(1, total)];
    }
  }
];

export const AWARD_GROUPS: Array<{ id: AwardGroup; title: string; subtitle: string }> = [
  { id: 'path', title: 'The scholar’s path', subtitle: 'Ranks of the old imperial exams, one for each HSK level you finish.' },
  { id: 'devotion', title: 'Devotion', subtitle: 'For studying day after day.' },
  { id: 'words', title: 'Words', subtitle: 'For words you know well, in all levels.' }
];

export function getAward(id: string | undefined): Award | undefined {
  return id ? AWARDS.find((a) => a.id === id) : undefined;
}

export function isMet(award: Award, m: ProgressMeasure): boolean {
  const [done, needed] = award.progress(m);
  return done >= needed;
}

/** Awards the learner has just met but that are not yet recorded as earned. */
export function newlyEarned(m: ProgressMeasure, earned: Record<string, string> | undefined): Award[] {
  return AWARDS.filter((a) => !earned?.[a.id] && isMet(a, m));
}

// ---------- Frames ----------

export type FrameId = 'none' | 'ink' | 'jade' | 'cinnabar' | 'bronze' | 'gold' | 'imperial';

export interface Frame {
  id: FrameId;
  hanzi: string;
  name: string;
  /** Award that unlocks it; none means always available. */
  awardId?: string;
}

export const FRAMES: Frame[] = [
  { id: 'none', hanzi: '素', name: 'Plain' },
  { id: 'ink', hanzi: '墨', name: 'Ink', awardId: 'qimeng' },
  { id: 'jade', hanzi: '玉', name: 'Jade', awardId: 'hengxin' },
  { id: 'cinnabar', hanzi: '朱', name: 'Cinnabar', awardId: 'xiucai' },
  { id: 'bronze', hanzi: '铜', name: 'Bronze', awardId: 'duxing' },
  { id: 'gold', hanzi: '金', name: 'Gold', awardId: 'jinshi' },
  { id: 'imperial', hanzi: '紫', name: 'Imperial', awardId: 'zhuangyuan' }
];

export function isFrameUnlocked(frame: Frame, earned: Record<string, string> | undefined): boolean {
  return !frame.awardId || Boolean(earned?.[frame.awardId]);
}

/** The frame to draw: the learner's pick if they still have it, otherwise the best one they've earned. */
export function activeFrame(picked: string | undefined, earned: Record<string, string> | undefined): FrameId {
  const pick = FRAMES.find((f) => f.id === picked);
  if (pick && isFrameUnlocked(pick, earned)) return pick.id;
  if (picked === 'none') return 'none';
  const best = [...FRAMES].reverse().find((f) => f.awardId && isFrameUnlocked(f, earned));
  return best?.id ?? 'none';
}

/** The title to show: the learner's pick if earned, otherwise the highest earned on the scholar's path. */
export function activeTitle(picked: string | undefined, earned: Record<string, string> | undefined): Award | undefined {
  if (picked === 'none') return undefined;
  const pick = getAward(picked);
  if (pick && earned?.[pick.id]) return pick;
  return [...AWARDS].reverse().find((a) => a.group === 'path' && earned?.[a.id]);
}
