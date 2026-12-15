import { describe, expect, it } from 'vitest';
import { SITUATIONAL_PACKS } from '../situations';
import { collectAudioItems } from '../audioCatalog';
import { AZURE_VOICES, assignSpeakerVoices, audioKey, dialogueVoices } from '../../utils/voices';

describe('recorded audio', () => {
  it('names files the same way every time', () => {
    expect(audioKey('你好')).toBe(audioKey(' 你好 '));
    expect(audioKey('你好')).not.toBe(audioKey('您好'));
    expect(audioKey('你好')).toMatch(/^[0-9a-f]{14}$/);
  });

  it('gives every text a different file name', () => {
    const items = collectAudioItems();
    const texts = [...new Set(items.map((i) => i.text.trim()))];
    expect(new Set(texts.map(audioKey)).size).toBe(texts.length);
  });

  it('covers words, examples and dialogues with known voices', () => {
    const items = collectAudioItems();
    const sources = new Set(items.map((i) => i.source));
    expect([...sources].sort()).toEqual(['dialogue', 'example', 'story', 'word']);
    items.forEach((i) => expect(AZURE_VOICES[i.voice]).toBeTruthy());
  });

  it('never gives two speakers in a dialogue the same voice', () => {
    SITUATIONAL_PACKS.forEach((d) => {
      const voices = dialogueVoices(d);
      const speakers = Object.keys(voices);
      expect(new Set(Object.values(voices)).size, d.id).toBe(speakers.length);
    });
  });

  it('matches voices to men and women', () => {
    expect(assignSpeakerVoices(['小红 (Xiao Hong)', '大卫 (David)'])).toEqual({
      '小红 (Xiao Hong)': 'xiaochen',
      '大卫 (David)': 'yunxi',
    });
    const v = assignSpeakerVoices(['医生 (Doctor)', '妈妈 (Mum)']);
    expect(v['妈妈 (Mum)']).toBe('xiaochen');
    expect(v['医生 (Doctor)']).toBe('yunxi');
  });
});
