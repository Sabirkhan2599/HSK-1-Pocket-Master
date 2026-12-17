// Dialogue role-play: the learner takes one speaker's part and the recorded
// native voices read everyone else's lines. These helpers have no React in
// them, so they can be tested on their own.

import type { SituationDialogue } from '../types';

export type RolePlayMode = 'speak' | 'choose';

/** The speakers of a dialogue, in the order they first talk. */
export function dialogueSpeakers(dialogue: SituationDialogue): string[] {
  return [...new Set(dialogue.lines.map((l) => l.speaker))];
}

/** '小红 (Xiao Hong)' -> { hanzi: '小红', english: 'Xiao Hong' } */
export function splitSpeaker(speaker: string): { hanzi: string; english: string } {
  const m = speaker.match(/^(.+?)\s*[(（](.+)[)）]\s*$/);
  return m ? { hanzi: m[1].trim(), english: m[2].trim() } : { hanzi: speaker, english: '' };
}

/** A small seeded random generator, so the same turn always shows the same order. */
function seeded(seed: number): () => number {
  let s = seed >>> 0 || 1;
  return () => {
    s = (Math.imul(s ^ (s >>> 15), 2246822507) + 0x6d2b79f5) >>> 0;
    s ^= s >>> 13;
    return (s >>> 0) / 4294967296;
  };
}

function hashText(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

export interface RolePlayChoice {
  hanzi: string;
  pinyin: string;
  correct: boolean;
}

/**
 * Three replies for "what do you say next?": the real line, plus two that do
 * not fit here. The wrong ones come first from the same conversation (so the
 * learner has to follow what is going on), then from other dialogues at the
 * same level. Always the same three, in the same order, for a given line.
 */
export function buildChoices(
  dialogue: SituationDialogue,
  lineIndex: number,
  allDialogues: SituationDialogue[],
  count = 3
): RolePlayChoice[] {
  const target = dialogue.lines[lineIndex];
  const clean = (s: string) => s.replace(/[^\u4e00-\u9fa5]/g, '');
  const seen = new Set([clean(target.hanzi)]);
  const rand = seeded(hashText(`${dialogue.id}:${lineIndex}`));
  const shuffle = <T,>(items: T[]): T[] => {
    const a = [...items];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const sameDialogue = shuffle(dialogue.lines.filter((_, i) => i !== lineIndex));
  const level = dialogue.level || 1;
  const others = shuffle(
    allDialogues.filter((d) => d.id !== dialogue.id && (d.level || 1) === level).flatMap((d) => d.lines)
  );

  const wrong: RolePlayChoice[] = [];
  // At most one from the same conversation, so the answer isn't just "the line I haven't heard yet".
  for (const pool of [sameDialogue.slice(0, 1), others, sameDialogue]) {
    for (const line of pool) {
      if (wrong.length >= count - 1) break;
      const key = clean(line.hanzi);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      wrong.push({ hanzi: line.hanzi, pinyin: line.pinyin, correct: false });
    }
  }

  return shuffle([{ hanzi: target.hanzi, pinyin: target.pinyin, correct: true }, ...wrong]);
}

// ---------- Remembered choices (this device only) ----------

const PREFS_KEY = 'hsk_roleplay_v1';

interface RolePlayPrefs {
  mode: RolePlayMode;
  /** Show the English meaning of the learner's next line. */
  hint: boolean;
}

export function loadRolePlayPrefs(): RolePlayPrefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return { mode: 'speak', hint: true, ...JSON.parse(raw) };
  } catch {
    /* storage blocked */
  }
  return { mode: 'speak', hint: true };
}

export function saveRolePlayPrefs(prefs: Partial<RolePlayPrefs>) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify({ ...loadRolePlayPrefs(), ...prefs }));
  } catch {
    /* storage blocked */
  }
}
