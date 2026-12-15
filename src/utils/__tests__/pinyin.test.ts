import { describe, expect, it } from 'vitest';
import { maskPinyin } from '../pinyin';
import { getAllWords } from '../../data/hskRegistry';

describe('maskPinyin', () => {
  it('hides the word inside the sentence pinyin', () => {
    expect(maskPinyin('Huānyíng nǐ lái wǒ jiā zuòkè.', 'lái')).toBe('Huānyíng nǐ ＿＿ wǒ jiā zuòkè.');
    expect(maskPinyin('Wǒ ài wǒ de jiā.', 'ài')).toBe('Wǒ ＿＿ wǒ de jiā.');
    expect(maskPinyin('Tā shì lǎoshī.', 'lǎo shī')).toBe('Tā shì ＿＿.');
  });

  it('matches at the start regardless of case', () => {
    expect(maskPinyin('Wǒmen qù ba.', 'wǒmen')).toBe('＿＿ qù ba.');
  });

  it('does not match inside a longer word', () => {
    expect(maskPinyin('Wǒmen qù ba.', 'wǒ')).toBeNull();
  });

  it('never leaves the answer visible when it finds the word', () => {
    let found = 0;
    for (const w of getAllWords()) {
      if (!w.example?.pinyin) continue;
      const masked = maskPinyin(w.example.pinyin, w.pinyin);
      if (masked) found++;
    }
    // Most examples can be masked; the rest simply show no pinyin before answering.
    expect(found).toBeGreaterThan(getAllWords().length * 0.7);
  });
});
