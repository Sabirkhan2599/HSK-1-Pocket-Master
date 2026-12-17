// Records natural Mandarin audio for every word, example sentence and
// dialogue line, using Azure's neural voices. Run it once; the MP3 files are
// saved in public/audio and served with the app, so learners never need Azure.
//
//   AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=eastasia bun scripts/generate-audio.ts
//
// Options:
//   --dry-run          Only count what is missing and how many characters it uses.
//   --limit=N          Record at most N files (useful for a quick test).
//   --rpm=N            Requests per minute. Default 18 (Azure's free tier allows 20).
//   --max-minutes=N    Stop cleanly after N minutes so the files so far can be saved.
//   --prune            Delete audio files that no longer match any text.
//
// Existing files are skipped, so it is safe to run again at any time.
// The key is read from the environment only; never commit it.

import { existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectAudioItems } from '../src/data/audioCatalog';
import { AZURE_VOICES, VoiceId, audioKey } from '../src/utils/voices';

const OUT_DIR = fileURLToPath(new URL('../public/audio', import.meta.url));
const FORMAT = 'audio-24khz-48kbitrate-mono-mp3';

const args = new Map(
  process.argv.slice(2).map((a) => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? 'true'] as [string, string];
  })
);
const dryRun = args.has('dry-run');
const limit = args.has('limit') ? Number(args.get('limit')) : Infinity;
const rpm = Number(args.get('rpm') ?? 18);
const maxMinutes = Number(args.get('max-minutes') ?? Infinity);
const prune = args.has('prune');

const key = process.env.AZURE_SPEECH_KEY;
const region = process.env.AZURE_SPEECH_REGION;
// Only for testing against a stand-in server.
const endpoint = process.env.AZURE_SPEECH_ENDPOINT ?? `https://${region?.trim()}.tts.speech.microsoft.com/cognitiveservices/v1`;

function escapeXml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function ssml(text: string, voice: VoiceId) {
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-CN"><voice name="${AZURE_VOICES[voice]}">${escapeXml(text.trim())}</voice></speak>`;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function synthesize(text: string, voice: VoiceId): Promise<ArrayBuffer> {
  for (let attempt = 1; ; attempt++) {
    let res: Response;
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Ocp-Apim-Subscription-Key': key!.trim(),
          'Content-Type': 'application/ssml+xml',
          'X-Microsoft-OutputFormat': FORMAT,
          'User-Agent': 'hsk-pocket-audio',
        },
        body: ssml(text, voice),
        signal: AbortSignal.timeout(30000),
      });
    } catch (e) {
      // Network hiccup or timeout: wait and try again a few times.
      if (attempt < 6) {
        console.log(`  Network problem (${(e as Error).message}), retrying in ${10 * attempt}s...`);
        await sleep(10000 * attempt);
        continue;
      }
      throw e;
    }
    if (res.ok) {
      const buf = await res.arrayBuffer();
      if (buf.byteLength > 500) return buf;
      throw new Error(`empty audio for "${text}"`);
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error(`Azure refused the key (${res.status}). Check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION.`);
    }
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      const wait = Number(res.headers.get('retry-after') ?? 0) * 1000 || 15000 * attempt;
      console.log(`  Azure is busy (${res.status}), waiting ${Math.round(wait / 1000)}s...`);
      await sleep(wait);
      continue;
    }
    throw new Error(`Azure error ${res.status} for "${text}": ${await res.text()}`);
  }
}

function writeManifest() {
  const files: Record<string, string[]> = {};
  if (existsSync(OUT_DIR)) {
    for (const voice of readdirSync(OUT_DIR)) {
      const dir = join(OUT_DIR, voice);
      if (!statSync(dir).isDirectory()) continue;
      files[voice] = readdirSync(dir).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
    }
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, 'manifest.json'), JSON.stringify({ v: 1, format: 'mp3', files }) + '\n');
  return Object.values(files).reduce((n, f) => n + f.length, 0);
}

async function main() {
  const items = collectAudioItems();
  const wanted = new Set(items.map((it) => `${it.voice}/${audioKey(it.text)}`));
  const missing = items.filter((it) => !existsSync(join(OUT_DIR, it.voice, `${audioKey(it.text)}.mp3`)));
  const chars = missing.reduce((n, it) => n + it.text.trim().length, 0);

  const bySource: Record<string, number> = {};
  missing.forEach((it) => (bySource[it.source] = (bySource[it.source] ?? 0) + 1));
  console.log(`${items.length} texts in total, ${missing.length} still need audio (${chars} characters).`);
  console.log('Missing by type:', bySource);

  if (prune && existsSync(OUT_DIR)) {
    let removed = 0;
    for (const voice of readdirSync(OUT_DIR)) {
      const dir = join(OUT_DIR, voice);
      if (!statSync(dir).isDirectory()) continue;
      for (const f of readdirSync(dir)) {
        if (f.endsWith('.mp3') && !wanted.has(`${voice}/${f.slice(0, -4)}`)) {
          rmSync(join(dir, f));
          removed++;
        }
      }
    }
    console.log(`Removed ${removed} unused files.`);
  }

  if (dryRun) {
    writeManifest();
    return;
  }
  if (!key || !region) {
    console.error('Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION first (see docs/AUDIO-SETUP.md).');
    process.exit(1);
  }
  // A region is a short lowercase name like "eastasia". Catch a key pasted
  // into the region box before it ends up in a web address (and in the log).
  if (!process.env.AZURE_SPEECH_ENDPOINT && !/^[a-z0-9]{3,30}$/.test(region.trim())) {
    console.error(
      'AZURE_SPEECH_REGION does not look like a region. It should be a short name such as "eastasia" ' +
        '(Azure portal > your Speech resource > Keys and Endpoint > Location/Region). ' +
        'If you pasted the key there by mistake, put the region in AZURE_SPEECH_REGION and the key in AZURE_SPEECH_KEY.'
    );
    process.exit(1);
  }

  const todo = missing.slice(0, limit);
  const gap = 60000 / rpm;
  const deadline = Date.now() + maxMinutes * 60000;
  let done = 0;
  let failed = 0;
  let failedInARow = 0;
  const started = Date.now();

  for (const it of todo) {
    if (Date.now() > deadline) {
      console.log(`Time budget reached. Run again to continue (${todo.length - done - failed} left).`);
      break;
    }
    const t0 = Date.now();
    try {
      const audio = await synthesize(it.text, it.voice);
      const dir = join(OUT_DIR, it.voice);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, `${audioKey(it.text)}.mp3`), Buffer.from(audio));
      done++;
      failedInARow = 0;
    } catch (e) {
      failed++;
      failedInARow++;
      console.error(`  ${(e as Error).message}`);
      if (/refused the key/.test((e as Error).message)) break;
      if (failedInARow >= 3) {
        console.error('Stopping: 3 failures in a row. Check the region and key secrets.');
        break;
      }
    }
    if ((done + failed) % 50 === 0) {
      const mins = ((Date.now() - started) / 60000).toFixed(1);
      console.log(`  ${done + failed}/${todo.length} (${mins} min)`);
    }
    const wait = gap - (Date.now() - t0);
    if (wait > 0) await sleep(wait);
  }

  const total = writeManifest();
  console.log(`Recorded ${done} new files, ${failed} failed. ${total} audio files in public/audio.`);
  if (failed > 0) process.exitCode = 1;
}

main();
