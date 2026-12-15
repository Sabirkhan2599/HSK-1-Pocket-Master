// Web Speech and Audio synthesis utilities

import { DEFAULT_VOICE, VoiceId, audioKey } from './voices';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export type SoundType = 'correct' | 'incorrect' | 'flip' | 'win' | 'click' | 'streak' | 'tap' | 'stamp';

// ---------- Sound and vibration preferences (this device only) ----------

const FEEDBACK_KEY = 'hsk_feedback_v1';
interface FeedbackPrefs {
  sound: boolean;
  vibration: boolean;
}

export function loadFeedbackPrefs(): FeedbackPrefs {
  try {
    const raw = localStorage.getItem(FEEDBACK_KEY);
    if (raw) return { sound: true, vibration: true, ...JSON.parse(raw) };
  } catch {
    /* storage blocked */
  }
  return { sound: true, vibration: true };
}

export function saveFeedbackPrefs(prefs: Partial<FeedbackPrefs>) {
  try {
    localStorage.setItem(FEEDBACK_KEY, JSON.stringify({ ...loadFeedbackPrefs(), ...prefs }));
  } catch {
    /* storage blocked */
  }
}

/** Short vibration patterns (ms). Works on Android; iPhones ignore it. */
const HAPTICS: Partial<Record<SoundType, number | number[]>> = {
  tap: 8,
  click: 6,
  flip: 6,
  correct: 14,
  incorrect: [22, 50, 22],
  stamp: [12, 40, 18],
  streak: [12, 40, 18],
  win: [16, 60, 16, 60, 40]
};

export function haptic(type: SoundType) {
  const pattern = HAPTICS[type];
  if (!pattern || !loadFeedbackPrefs().vibration) return;
  try {
    navigator.vibrate?.(pattern);
  } catch {
    /* not supported */
  }
}

/**
 * One soft bell-like note: a sine with a quiet octave overtone and a
 * smooth attack and release, so nothing clicks or buzzes.
 */
function bell(ctx: AudioContext, freq: number, start: number, length: number, volume: number) {
  const out = ctx.createGain();
  out.connect(ctx.destination);
  out.gain.setValueAtTime(0.0001, start);
  out.gain.exponentialRampToValueAtTime(volume, start + 0.012);
  out.gain.exponentialRampToValueAtTime(0.0001, start + length);
  [
    [1, 1],
    [2, 0.28],
    [3, 0.08]
  ].forEach(([mult, level]) => {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * mult, start);
    g.gain.value = level;
    osc.connect(g);
    g.connect(out);
    osc.start(start);
    osc.stop(start + length + 0.05);
  });
}

/** Interface sounds, made on the device (no files), plus a matching vibration. */
export function playSound(type: SoundType) {
  haptic(type);
  if (!loadFeedbackPrefs().sound) return;
  try {
    const ctx = getAudioContext();
    const t = ctx.currentTime + 0.005;
    switch (type) {
      case 'correct': // a bright rising fifth
        bell(ctx, 659.25, t, 0.28, 0.14); // E5
        bell(ctx, 987.77, t + 0.075, 0.42, 0.12); // B5
        break;
      case 'incorrect': // a soft low falling step, never harsh
        bell(ctx, 311.13, t, 0.22, 0.12); // D#4
        bell(ctx, 261.63, t + 0.09, 0.32, 0.1); // C4
        break;
      case 'flip':
        bell(ctx, 880, t, 0.09, 0.05);
        break;
      case 'tap':
      case 'click':
        bell(ctx, 1320, t, 0.05, 0.035);
        break;
      case 'stamp': // the streak lights for today: two warm notes
      case 'streak':
        bell(ctx, 587.33, t, 0.3, 0.12); // D5
        bell(ctx, 880, t + 0.1, 0.5, 0.11); // A5
        break;
      case 'win': // a little arpeggio with a shimmer on top
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => bell(ctx, f, t + i * 0.085, 0.55, 0.11));
        bell(ctx, 2093, t + 0.36, 0.6, 0.03);
        break;
    }
  } catch (e) {
    console.warn('Web Audio error:', e);
  }
}

// ---------------------------------------------------------------------------
// Chinese speech
//
// Recorded MP3s from natural neural voices live in public/audio (see
// docs/AUDIO-SETUP.md). public/audio/manifest.json lists which exist. Text
// without a recording falls back to the browser's own voice.
// ---------------------------------------------------------------------------

let recorded: Set<string> | null = null;
let manifestRequest: Promise<Set<string>> | null = null;

function loadManifest(): Promise<Set<string>> {
  if (!manifestRequest) {
    manifestRequest = fetch('/audio/manifest.json', { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((m: { files?: Record<string, string[]> } | null) => {
        const set = new Set<string>();
        Object.entries(m?.files ?? {}).forEach(([voice, keys]) => keys.forEach((k) => set.add(`${voice}/${k}`)));
        return set;
      })
      .catch(() => new Set<string>())
      .then((set) => {
        recorded = set;
        return set;
      });
  }
  return manifestRequest;
}

// Load the list early so the first tap can play straight away. iPhones only
// allow sound that starts directly from a tap, so playback must not wait.
if (typeof window !== 'undefined') {
  setTimeout(loadManifest, 300);
}

/** Whether a recorded file exists for this text and voice (false until the list has loaded). */
export function hasRecordedAudio(text: string, voice: VoiceId = DEFAULT_VOICE): boolean {
  return !!recorded?.has(`${voice}/${audioKey(text)}`);
}

// One shared player: once a tap has started it, iPhones let it play again later.
let player: HTMLAudioElement | null = null;
let finishCurrent: (() => void) | null = null;
let playToken = 0;

/** Stops whatever Chinese audio is playing (recorded or browser voice). */
export function stopSpeaking() {
  playToken++;
  if (player) {
    player.pause();
  }
  if (finishCurrent) {
    const done = finishCurrent;
    finishCurrent = null;
    done();
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function playRecorded(url: string, rate: number, token: number): Promise<boolean> {
  if (!player) {
    player = new Audio();
    player.preload = 'auto';
  }
  const audio = player;
  return new Promise((resolve) => {
    const finish = (ok: boolean) => {
      audio.onended = null;
      audio.onerror = null;
      if (finishCurrent === stop) finishCurrent = null;
      resolve(ok);
    };
    // Stopped by the app: counts as played, so no fallback voice starts.
    const stop = () => finish(true);
    finishCurrent = stop;
    audio.onended = () => finish(true);
    audio.onerror = () => finish(token !== playToken);
    audio.src = url;
    audio.playbackRate = rate;
    (audio as HTMLAudioElement & { preservesPitch?: boolean }).preservesPitch = true;
    audio.play().catch(() => finish(token !== playToken));
  });
}

function speakWithBrowser(text: string, rate: number): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      resolve();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = rate;

    // Try to pick a Chinese voice
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find(
      (v) => v.lang === 'zh-CN' || v.lang === 'zh_CN' || v.lang.startsWith('zh')
    );
    if (zhVoice) {
      utterance.voice = zhVoice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    window.speechSynthesis.speak(utterance);
  });
}

export interface SpeakOptions {
  /** Which recorded voice to use, e.g. a dialogue speaker's. Defaults to Xiaochen. */
  voice?: VoiceId;
}

/**
 * Speaks Chinese text. Uses the recorded native voice when there is a file
 * for it, otherwise the browser's voice. Resolves when speaking ends.
 */
export async function speakChinese(
  text: string,
  rate: number = 0.9,
  options: SpeakOptions = {}
): Promise<void> {
  stopSpeaking();
  const token = playToken;
  const speed = Math.max(0.5, Math.min(1.5, rate));
  const key = audioKey(text);
  const wanted = options.voice ?? DEFAULT_VOICE;

  // Usually the list is already loaded, so this starts in the same tap.
  const files = recorded ?? (await loadManifest());
  if (token !== playToken) return;

  const voice = files.has(`${wanted}/${key}`) ? wanted : files.has(`${DEFAULT_VOICE}/${key}`) ? DEFAULT_VOICE : null;
  if (voice) {
    const played = await playRecorded(`/audio/${voice}/${key}.mp3`, speed, token);
    if (played || token !== playToken) return;
  }
  await speakWithBrowser(text, speed);
}

// Speech Recognition helper
export interface SpeechRecognitionResult {
  transcript: string;
  confidence: number;
}

export function createSpeechRecognizer(
  onResult: (result: SpeechRecognitionResult) => void,
  onError: (error: string) => void,
  onEnd: () => void
) {
  const windowObj = window as unknown as {
    SpeechRecognition?: new () => {
      lang: string;
      continuous: boolean;
      interimResults: boolean;
      start: () => void;
      stop: () => void;
      onresult: (e: unknown) => void;
      onerror: (e: { error: string }) => void;
      onend: () => void;
    };
    webkitSpeechRecognition?: new () => {
      lang: string;
      continuous: boolean;
      interimResults: boolean;
      start: () => void;
      stop: () => void;
      onresult: (e: unknown) => void;
      onerror: (e: { error: string }) => void;
      onend: () => void;
    };
  };

  const SpeechRecognitionClass = windowObj.SpeechRecognition || windowObj.webkitSpeechRecognition;

  if (!SpeechRecognitionClass) {
    return null;
  }

  const recognition = new SpeechRecognitionClass();
  recognition.lang = 'zh-CN';
  recognition.continuous = false;
  recognition.interimResults = false;

  recognition.onresult = (event: unknown) => {
    try {
      const e = event as {
        results: Array<Array<{ transcript: string; confidence: number }>>;
      };
      if (e.results && e.results[0] && e.results[0][0]) {
        const item = e.results[0][0];
        onResult({
          transcript: item.transcript.trim(),
          confidence: item.confidence || 0.8
        });
      }
    } catch {
      onError('Recognition parse error');
    }
  };

  recognition.onerror = (e: { error: string }) => {
    onError(e.error || 'Speech error');
  };

  recognition.onend = () => {
    onEnd();
  };

  return recognition;
}

// Calculate similarity score between spoken and target
export function calculateSimilarity(spoken: string, target: string): number {
  const cleanSpoken = spoken.replace(/[^\u4e00-\u9fa5]/g, '');
  const cleanTarget = target.replace(/[^\u4e00-\u9fa5]/g, '');

  if (cleanSpoken === cleanTarget) return 100;
  if (!cleanSpoken || !cleanTarget) return 0;

  // Check character overlaps
  let matches = 0;
  for (let i = 0; i < cleanTarget.length; i++) {
    if (cleanSpoken.includes(cleanTarget[i])) {
      matches++;
    }
  }

  const baseScore = Math.round((matches / Math.max(cleanTarget.length, cleanSpoken.length)) * 100);
  return Math.min(100, Math.max(0, baseScore));
}
