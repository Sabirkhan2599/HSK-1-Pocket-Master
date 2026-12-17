// Records the learner's voice on the device so they can play it back next to
// the native speaker. Nothing is uploaded and no online service is used, so it
// works in mainland China and in every modern browser (Chrome, Safari, Edge,
// Firefox), unlike browser speech recognition.

export function canRecord(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof MediaRecorder !== 'undefined' &&
    !!navigator.mediaDevices?.getUserMedia
  );
}

export interface Recording {
  /** Stops recording and gives back a playable address for the clip. */
  stop: () => Promise<string | null>;
  /** Stops and throws the clip away. */
  cancel: () => void;
}

/** Asks for the microphone (the first time) and starts recording. */
export async function startRecording(): Promise<Recording> {
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { echoCancellation: true, noiseSuppression: true }
  });
  const chunks: Blob[] = [];
  const recorder = new MediaRecorder(stream);
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };
  const release = () => stream.getTracks().forEach((t) => t.stop());
  recorder.start();

  return {
    stop: () =>
      new Promise((resolve) => {
        if (recorder.state === 'inactive') {
          release();
          resolve(null);
          return;
        }
        recorder.onstop = () => {
          release();
          if (!chunks.length) {
            resolve(null);
            return;
          }
          const blob = new Blob(chunks, { type: recorder.mimeType || chunks[0].type || 'audio/webm' });
          resolve(URL.createObjectURL(blob));
        };
        recorder.stop();
      }),
    cancel: () => {
      recorder.onstop = null;
      if (recorder.state !== 'inactive') recorder.stop();
      release();
    }
  };
}

let playback: HTMLAudioElement | null = null;

/** Plays a recorded clip. Resolves when it ends (or fails). */
export function playRecording(url: string): Promise<void> {
  stopRecordingPlayback();
  const audio = new Audio(url);
  playback = audio;
  return new Promise((resolve) => {
    audio.onended = () => resolve();
    audio.onerror = () => resolve();
    audio.play().catch(() => resolve());
  });
}

export function stopRecordingPlayback() {
  if (playback) {
    playback.pause();
    playback.onended?.(new Event('ended'));
    playback = null;
  }
}
