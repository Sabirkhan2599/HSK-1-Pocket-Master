// Every piece of Chinese text that should have a recorded audio file.
// scripts/generate-audio.ts reads this list and records anything missing.
//
// To give new content audio (stories, grammar examples...), add it to
// collectAudioItems() below, then run the "Generate audio" workflow again.
// Only new text is recorded; existing files are kept.

import { getAllWords } from './hskRegistry';
import { SITUATIONAL_PACKS } from './situations';
import { STORIES } from './stories';
import { DEFAULT_VOICE, VoiceId, dialogueVoices } from '../utils/voices';

export interface AudioItem {
  text: string;
  voice: VoiceId;
  /** Where the text comes from, for the generation report. */
  source: string;
}

export function collectAudioItems(): AudioItem[] {
  const items: AudioItem[] = [];

  for (const w of getAllWords()) {
    items.push({ text: w.hanzi, voice: DEFAULT_VOICE, source: 'word' });
    if (w.example?.hanzi) items.push({ text: w.example.hanzi, voice: DEFAULT_VOICE, source: 'example' });
  }

  for (const d of SITUATIONAL_PACKS) {
    const voices = dialogueVoices(d);
    for (const line of d.lines) {
      items.push({ text: line.hanzi, voice: voices[line.speaker], source: 'dialogue' });
    }
  }

  // Stories are read sentence by sentence by the narrator voice.
  for (const story of STORIES) {
    for (const paragraph of story.paragraphs) {
      for (const sentence of paragraph) {
        items.push({ text: sentence.zh, voice: DEFAULT_VOICE, source: 'story' });
      }
    }
  }

  // More content (grammar examples...): add it here the same way. The app
  // plays it with speakChinese(text, rate, { voice }); for characters who
  // speak, pick voices with assignSpeakerVoices() from utils/voices.

  // Drop duplicates (the same sentence can appear twice).
  const seen = new Set<string>();
  return items.filter((it) => {
    const id = `${it.voice}/${it.text.trim()}`;
    if (!it.text.trim() || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
