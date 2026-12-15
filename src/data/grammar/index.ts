// The grammar guide: every lesson for HSK 1-4, the topic groups and the
// English-tense map. Loaded only when the Grammar screen opens.

import type { HSKLevel } from '../../types';
import { HSK1_GRAMMAR } from './hsk1';
import { HSK2_GRAMMAR } from './hsk2';
import { HSK3_GRAMMAR } from './hsk3';
import { HSK4_GRAMMAR } from './hsk4';
import type { GrammarCategory, GrammarPoint, TenseKey } from './types';

export type { GrammarCategory, GrammarPoint, TenseKey } from './types';

export const GRAMMAR_POINTS: GrammarPoint[] = [...HSK1_GRAMMAR, ...HSK2_GRAMMAR, ...HSK3_GRAMMAR, ...HSK4_GRAMMAR];

export function grammarForLevel(level: HSKLevel): GrammarPoint[] {
  return GRAMMAR_POINTS.filter((g) => g.level === level);
}

export function findGrammar(id: string): GrammarPoint | undefined {
  return GRAMMAR_POINTS.find((g) => g.id === id);
}

/** Topic groups, in the order a learner meets them. */
export const GRAMMAR_CATEGORIES: Array<{ id: GrammarCategory; name: string; hanzi: string; blurb: string }> = [
  { id: 'basics', name: 'Sentence basics', hanzi: '句', blurb: 'Word order, describing, commands' },
  { id: 'time', name: 'Time & tense', hanzi: '时', blurb: '了, 过, 着, 在 and friends' },
  { id: 'questions', name: 'Questions', hanzi: '问', blurb: '吗, question words, 还是' },
  { id: 'verbs', name: 'Helping verbs', hanzi: '能', blurb: 'Can, want, should, split verbs' },
  { id: 'adverbs', name: 'Adverbs', hanzi: '都', blurb: 'Also, only, already, really' },
  { id: 'prepositions', name: 'Prepositions', hanzi: '在', blurb: 'At, from, to, for, about' },
  { id: 'particles', name: 'Particles', hanzi: '的', blurb: '的, 地, 吧, 呢 and the mood words' },
  { id: 'complements', name: 'Complements', hanzi: '完', blurb: 'Results, directions, how well' },
  { id: 'compare', name: 'Comparisons', hanzi: '比', blurb: '比, 没有, 一样, 不如' },
  { id: 'special', name: 'Special sentences', hanzi: '把', blurb: '把, 被, 是…的, "there is"' },
  { id: 'linking', name: 'Linking ideas', hanzi: '和', blurb: 'Because, but, if, although' },
  { id: 'patterns', name: 'Set patterns', hanzi: '越', blurb: 'Fixed frames and phrases' },
  { id: 'numbers', name: 'Numbers & measures', hanzi: '个', blurb: 'Counting, money, dates, time' },
  { id: 'words', name: 'Word building', hanzi: '们', blurb: 'Pronouns, places, prefixes' }
];

/**
 * The "Time & tense" map. Chinese has no tenses: verbs never change. Time is
 * shown with time words and small markers. This map starts from the English
 * tense a learner already knows and points to the Chinese way of saying it.
 */
export const TENSE_MAP: Array<{
  key: TenseKey;
  english: string;
  englishExample: string;
  formula: string;
  zh: string;
  en: string;
}> = [
  { key: 'present', english: 'Simple present', englishExample: 'I drink tea (every day).', formula: 'Verb (+ 每天 / 常常)', zh: '我每天喝茶。', en: 'No marker; a time or frequency word sets the time.' },
  { key: 'progressive', english: 'Present continuous', englishExample: 'I am eating.', formula: '在 / 正在 + Verb (+ 呢)', zh: '我在吃饭呢。', en: 'Works for "was eating" too; add a past time word.' },
  { key: 'state', english: 'Ongoing state', englishExample: 'The door is open. He is wearing…', formula: 'Verb + 着', zh: '门开着。', en: 'A state that lasts after an action.' },
  { key: 'past', english: 'Simple past', englishExample: 'I bought two books.', formula: 'Verb + 了 (+ amount)', zh: '我买了两本书。', en: '了 marks the action as done. Past habits need no 了.' },
  { key: 'pastNegative', english: 'Past negative', englishExample: 'I didn\'t go.', formula: '没(有) + Verb', zh: '我昨天没去。', en: 'Never 没…了.' },
  { key: 'experience', english: 'Present perfect: experience', englishExample: 'I have been to Beijing.', formula: 'Verb + 过', zh: '我去过北京。', en: 'Never: 没 + Verb + 过.' },
  { key: 'already', english: 'Present perfect: already / yet', englishExample: 'I have already eaten. / Not yet.', formula: '已经…了 / 还没…呢', zh: '我已经吃了。他还没来呢。', en: '' },
  { key: 'justNow', english: 'Just done', englishExample: 'I have just arrived.', formula: '刚 / 刚刚 + Verb', zh: '我刚到。', en: '' },
  { key: 'duration', english: 'Perfect continuous', englishExample: 'I have been learning for two years.', formula: 'Verb + 了 + time + 了', zh: '我学了两年了。', en: 'The second 了 means "and still going".' },
  { key: 'emphasisPast', english: 'Past details (when / where / how)', englishExample: 'It was yesterday that I came.', formula: '是 + detail + Verb + 的', zh: '我是昨天来的。', en: 'For events already known to both people.' },
  { key: 'change', english: 'Change of state', englishExample: 'It\'s raining now. I\'m not going any more.', formula: 'Sentence + 了', zh: '下雨了。', en: '' },
  { key: 'future', english: 'Future: will / going to', englishExample: 'I will go tomorrow.', formula: '要 / 会 / 打算 + Verb', zh: '我明天要去北京。', en: 'Often just a time word: 我明天去.' },
  { key: 'nearFuture', english: 'Near future: about to', englishExample: 'The film is about to start.', formula: '(快 / 就)要…了', zh: '电影快要开始了。', en: '' },
  { key: 'continue', english: 'Start / keep going', englishExample: 'It started raining. Keep going!', formula: 'Verb + 起来 / 下去', zh: '你说下去。', en: '' }
];

export function grammarForTense(key: TenseKey): GrammarPoint[] {
  return GRAMMAR_POINTS.filter((g) => g.tense === key);
}
