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

export function playSound(type: 'correct' | 'incorrect' | 'flip' | 'win' | 'click' | 'streak') {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === 'correct') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.2); // G5
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'incorrect') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.linearRampToValueAtTime(180, now + 0.25);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'flip') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (type === 'streak' || type === 'win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(739.99, now + 0.08); // F#5
      osc.frequency.setValueAtTime(880.00, now + 0.16); // A5
      osc.frequency.setValueAtTime(1174.66, now + 0.24); // D6
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(600, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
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
  /** Which recorded voice to use, e.g. a dialogue speaker's. Defaults to Xiaoxiao. */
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
