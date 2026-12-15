// Web Speech and Audio synthesis utilities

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

// Speak Chinese text using browser TTS
export function speakChinese(text: string, rate: number = 0.9, pitch: number = 1.0): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported');
      resolve();
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = Math.max(0.5, Math.min(1.5, rate));
    utterance.pitch = Math.max(0.5, Math.min(1.5, pitch));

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
