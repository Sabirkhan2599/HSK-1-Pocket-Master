// Writes the HSK 1-4 word list as JSON for build_stories.py.
import { writeFileSync } from 'fs';
import { getAllWords, getWordLevel } from '../../src/data/hskRegistry';

const out = getAllWords().map((w) => ({ id: w.id, h: w.hanzi, p: w.pinyin, l: getWordLevel(w) }));
writeFileSync('/tmp/hsk_words.json', JSON.stringify(out));
console.log(`Wrote ${out.length} words to /tmp/hsk_words.json`);
