// Records the comparison lines with several Azure voices (uses the repo secrets).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const samples: { id: string; text: string }[] = JSON.parse(readFileSync('tools/voice-compare/samples.json', 'utf8'));
const VOICES: Record<string, string> = {
  'azure-xiaoxiao': 'zh-CN-XiaoxiaoNeural',
  'azure-xiaochen': 'zh-CN-XiaochenNeural',
  'azure-xiaoyi': 'zh-CN-XiaoyiNeural',
  'azure-yunxi': 'zh-CN-YunxiNeural',
  'azure-yunyang': 'zh-CN-YunyangNeural',
  'azure-xiaoxiao-hd': 'zh-CN-Xiaoxiao:DragonHDFlashLatestNeural',
  'azure-xiaochen-hd': 'zh-CN-Xiaochen:DragonHDLatestNeural',
  'azure-yunfan-hd': 'zh-CN-Yunfan:DragonHDLatestNeural',
};
const region = process.env.AZURE_SPEECH_REGION!.trim();
const key = process.env.AZURE_SPEECH_KEY!.trim();
const timings: Record<string, unknown> = {};
for (const [id, voice] of Object.entries(VOICES)) {
  mkdirSync(`out/${id}`, { recursive: true });
  let ok = 0;
  const t0 = Date.now();
  for (const s of samples) {
    const res = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST',
      headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'hsk-pocket-audio' },
      body: `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="zh-CN"><voice name="${voice}">${s.text}</voice></speak>`,
    });
    if (res.ok) { writeFileSync(`out/${id}/${s.id}.mp3`, Buffer.from(await res.arrayBuffer())); ok++; }
    else console.log(id, s.id, res.status, (await res.text()).slice(0, 200));
    await new Promise((r) => setTimeout(r, 3500)); // free tier: about 20 a minute
  }
  timings[id] = { voice, ok, note: 'cloud API, speed limited by the free tier (about 20 clips a minute)' };
  console.log(id, ok, 'clips', (Date.now() - t0) / 1000, 's');
}
writeFileSync('out/azure-timings.json', JSON.stringify(timings, null, 2));
