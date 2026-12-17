// Builds the stroke-order files used by Writing practice.
//
//   bun scripts/build-strokes.ts
//
// For each HSK level it writes public/strokes/hsk<N>.json with the stroke
// shapes of every character used in that level's words. The shapes come from
// the free hanzi-writer-data package (Make Me a Hanzi, Arphic Public License,
// see public/strokes/LICENSE.txt). The app downloads one file per level the
// first time Writing practice opens, then keeps it for offline use.
//
// Run it again whenever the word lists change.

import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { getWordsByLevel } from '../src/data/hskRegistry';
import { charactersOf } from '../src/utils/strokes';

const DATA_DIR = fileURLToPath(new URL('../node_modules/hanzi-writer-data', import.meta.url));
const OUT_DIR = fileURLToPath(new URL('../public/strokes', import.meta.url));

mkdirSync(OUT_DIR, { recursive: true });
const missing: string[] = [];

for (const level of [1, 2, 3, 4] as const) {
  const chars = charactersOf(getWordsByLevel(level));
  const pack: Record<string, { strokes: string[]; medians: number[][][]; radStrokes?: number[] }> = {};
  for (const ch of chars) {
    const file = join(DATA_DIR, `${ch}.json`);
    if (!existsSync(file)) {
      missing.push(ch);
      continue;
    }
    const { strokes, medians, radStrokes } = JSON.parse(readFileSync(file, 'utf8'));
    pack[ch] = radStrokes ? { strokes, medians, radStrokes } : { strokes, medians };
  }
  const out = join(OUT_DIR, `hsk${level}.json`);
  writeFileSync(out, JSON.stringify(pack));
  console.log(`HSK ${level}: ${Object.keys(pack).length} characters -> ${out}`);
}

copyFileSync(join(DATA_DIR, 'ARPHICPL.TXT'), join(OUT_DIR, 'LICENSE.txt'));

if (missing.length) {
  console.error(`No stroke data for: ${missing.join(' ')}`);
  process.exit(1);
}
