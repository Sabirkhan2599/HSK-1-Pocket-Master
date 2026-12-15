// The recorded voices used for Chinese audio, and how files are named.
//
// The app plays MP3 files from public/audio/<voice>/<key>.mp3. They are made
// once by scripts/generate-audio.ts (see docs/AUDIO-SETUP.md). This file is
// shared by the app and that script so both agree on voices and file names.

import type { SituationDialogue } from '../types';

/** Short names for the Mandarin neural voices we record with. */
export type VoiceId = 'xiaoxiao' | 'yunxi' | 'xiaochen' | 'yunyang';

/** Azure voice names. Changing one means generating its audio again. */
export const AZURE_VOICES: Record<VoiceId, string> = {
  xiaoxiao: 'zh-CN-XiaoxiaoNeural', // female, bright (second female in a dialogue)
  yunxi: 'zh-CN-YunxiNeural', // male, young and natural
  xiaochen: 'zh-CN-XiaochenNeural', // female, relaxed and natural (main voice, chosen by ear)
  yunyang: 'zh-CN-YunyangNeural', // male, newsreader standard (second male)
};

/** Voice for words, example sentences and anything without a speaker. */
export const DEFAULT_VOICE: VoiceId = 'xiaochen';

/**
 * A short, stable file name for a piece of text (cyrb53 hash, 14 hex digits).
 * Same text always gives the same name, so the app can find the file.
 */
export function audioKey(text: string): string {
  const str = text.trim();
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const n = 4294967296 * (2097151 & h2) + (h1 >>> 0);
  return n.toString(16).padStart(14, '0');
}

// Speaker names are written like '小红 (Xiao Hong)'. These decide whether a
// speaker gets a female or male voice. Anyone not listed (teacher, doctor,
// waiter...) gets whichever voice makes the conversation easiest to follow.
const FEMALE = ['丽丽', '女士', '女孩儿', '妈妈', '妻子', '安娜', '小红', '小美', '小雨', '李娜', '姐姐', '妹妹', '奶奶', '阿姨'];
const MALE = ['丈夫', '儿子', '大卫', '小明', '张明', '杰克', '王先生', '王朋', '马克', '哥哥', '弟弟', '爸爸', '爷爷', '叔叔'];

function speakerGender(speaker: string): 'f' | 'm' | null {
  const name = speaker.split(/[\s(（]/)[0];
  if (FEMALE.includes(name)) return 'f';
  if (MALE.includes(name)) return 'm';
  return null;
}

/**
 * Gives every speaker in a conversation a voice, so two people never sound
 * the same. Women get Xiaochen or Xiaoxiao, men get Yunxi or Yunyang.
 * Used for dialogues now, and for stories with characters later.
 */
export function assignSpeakerVoices(speakers: string[]): Record<string, VoiceId> {
  const unique = [...new Set(speakers)];
  const result: Record<string, VoiceId> = {};
  const used = new Set<VoiceId>();
  const pick = (options: VoiceId[]): VoiceId => options.find((v) => !used.has(v)) ?? options[0];

  // Known genders first, then fill in the others with the opposite voice.
  for (const s of unique) {
    const g = speakerGender(s);
    if (!g) continue;
    result[s] = pick(g === 'f' ? ['xiaochen', 'xiaoxiao'] : ['yunxi', 'yunyang']);
    used.add(result[s]);
  }
  for (const s of unique) {
    if (result[s]) continue;
    const hasFemale = [...used].some((v) => v === 'xiaoxiao' || v === 'xiaochen');
    const hasMale = [...used].some((v) => v === 'yunxi' || v === 'yunyang');
    const order: VoiceId[] = hasFemale && !hasMale
      ? ['yunxi', 'yunyang', 'xiaochen', 'xiaoxiao']
      : hasMale && !hasFemale
      ? ['xiaochen', 'xiaoxiao', 'yunxi', 'yunyang']
      : ['xiaochen', 'yunxi', 'xiaoxiao', 'yunyang'];
    result[s] = pick(order);
    used.add(result[s]);
  }
  return result;
}

export function dialogueVoices(dialogue: SituationDialogue): Record<string, VoiceId> {
  return assignSpeakerVoices(dialogue.lines.map((l) => l.speaker));
}
