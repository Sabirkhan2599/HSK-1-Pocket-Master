// Dialogue role-play. The learner picks a speaker; the recorded native voices
// read everyone else's lines, and the learner answers for their character by
// speaking (recorded on the device, then compared with the native line) or by
// choosing the right reply. No online speech service is needed, so it works
// the same in China and abroad.

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Eye,
  Headphones,
  ListChecks,
  Mic,
  Play,
  RotateCcw,
  Square,
  Users,
  Volume2,
  X
} from 'lucide-react';
import type { AppSettings, SituationDialogue } from '../../types';
import { SITUATIONAL_PACKS } from '../../data/situations';
import { playSound, speakChinese, stopSpeaking } from '../../utils/audio';
import { dialogueVoices } from '../../utils/voices';
import { usePinyin } from '../../utils/pinyin';
import { canRecord, playRecording, startRecording, stopRecordingPlayback, type Recording } from '../../utils/recorder';
import {
  buildChoices,
  dialogueSpeakers,
  loadRolePlayPrefs,
  saveRolePlayPrefs,
  splitSpeaker,
  type RolePlayMode
} from '../../utils/rolePlay';
import { Button, ProgressBar } from '../ui';

interface RolePlayProps {
  dialogue: SituationDialogue;
  settings: AppSettings;
  /** Back to reading the dialogue. */
  onExit: () => void;
  /** Called once each time the learner finishes the conversation. */
  onComplete: () => void;
}

type Phase = 'setup' | 'play' | 'done';
/** Where the learner is on their own line. */
type Stage = 'prompt' | 'recording' | 'review';

const MAX_RECORD_MS = 15000;
const PARTNER_TONES = ['bg-[#3d74c4] text-white', 'bg-[#2f8a5a] text-white', 'bg-[#8a4ea3] text-white'];

export const RolePlay: React.FC<RolePlayProps> = ({ dialogue, settings, onExit, onComplete }) => {
  const speakers = useMemo(() => dialogueSpeakers(dialogue), [dialogue]);
  const voices = useMemo(() => dialogueVoices(dialogue), [dialogue]);
  const { show: showPinyin } = usePinyin();
  const micSupported = useMemo(() => canRecord(), []);

  const [phase, setPhase] = useState<Phase>('setup');
  const [role, setRole] = useState<string>(speakers[speakers.length > 1 ? 1 : 0]);
  const [mode, setMode] = useState<RolePlayMode>(() => loadRolePlayPrefs().mode);
  const [hint, setHint] = useState<boolean>(() => loadRolePlayPrefs().hint);

  const [step, setStep] = useState(0);
  const [stage, setStage] = useState<Stage>('prompt');
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [peek, setPeek] = useState(false);
  const [showHintNow, setShowHintNow] = useState(false);
  const [wrongPicks, setWrongPicks] = useState<number[]>([]);
  const [rightPick, setRightPick] = useState<number | null>(null);
  const [firstTry, setFirstTry] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const [clips, setClips] = useState<Record<number, string>>({});
  const [playingClip, setPlayingClip] = useState(false);

  // Bumped whenever the conversation restarts or closes, so nothing that was
  // waiting on audio carries on afterwards.
  const runRef = useRef(0);
  const recordingRef = useRef<Recording | null>(null);
  const recordTimer = useRef<number | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const clipsRef = useRef(clips);
  clipsRef.current = clips;

  const lines = dialogue.lines;
  const myLineCount = lines.filter((l) => l.speaker === role).length;
  const current = lines[step];
  const myTurn = phase === 'play' && !!current && current.speaker === role;
  const useMic = mode === 'speak' && micSupported && !micError;

  const choices = useMemo(
    () => (myTurn && mode === 'choose' ? buildChoices(dialogue, step, SITUATIONAL_PACKS) : []),
    [myTurn, mode, dialogue, step]
  );

  const stopAll = useCallback(() => {
    stopSpeaking();
    stopRecordingPlayback();
    recordingRef.current?.cancel();
    recordingRef.current = null;
    if (recordTimer.current) window.clearTimeout(recordTimer.current);
  }, []);

  // Stop everything and free the recordings when leaving.
  useEffect(
    () => () => {
      runRef.current++;
      stopAll();
      Object.values(clipsRef.current).forEach((u) => URL.revokeObjectURL(u));
    },
    [stopAll]
  );

  // Keep the newest line in view.
  useEffect(() => {
    if (phase === 'setup') return;
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [phase, step, stage, rightPick]);

  // Partner lines play by themselves; the learner's lines wait for them.
  useEffect(() => {
    if (phase !== 'play') return;
    if (step >= lines.length) {
      setPhase('done');
      setActiveLine(null);
      playSound('win');
      onComplete();
      return;
    }
    const line = lines[step];
    if (line.speaker === role) {
      setActiveLine(null);
      return;
    }
    const run = runRef.current;
    let cancelled = false;
    (async () => {
      // A short pause first, like the other person taking a breath.
      await new Promise((r) => setTimeout(r, step === 0 ? 350 : 500));
      if (cancelled || run !== runRef.current) return;
      setActiveLine(step);
      await speakChinese(line.hanzi, settings.audioSpeed, { voice: voices[line.speaker] });
      if (cancelled || run !== runRef.current) return;
      await new Promise((r) => setTimeout(r, 250));
      if (cancelled || run !== runRef.current) return;
      setActiveLine(null);
      setStep((s) => s + 1);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, step, role]);

  const resetTurn = () => {
    setStage('prompt');
    setPeek(false);
    setShowHintNow(false);
    setWrongPicks([]);
    setRightPick(null);
  };

  const start = (asRole: string = role) => {
    runRef.current++;
    stopAll();
    Object.values(clips).forEach((u) => URL.revokeObjectURL(u));
    setClips({});
    setRole(asRole);
    setFirstTry(0);
    setStep(0);
    resetTurn();
    setActiveLine(null);
    saveRolePlayPrefs({ mode, hint });
    playSound('click');
    setPhase('play');
  };

  const playMine = async (index: number) => {
    const run = runRef.current;
    setActiveLine(index);
    await speakChinese(lines[index].hanzi, settings.audioSpeed, { voice: voices[lines[index].speaker] });
    if (run === runRef.current) setActiveLine(null);
  };

  const next = () => {
    runRef.current++;
    stopAll();
    setActiveLine(null);
    resetTurn();
    setStep((s) => s + 1);
  };

  // ---------- Speak ----------

  const startRec = async () => {
    stopSpeaking();
    stopRecordingPlayback();
    try {
      const rec = await startRecording();
      recordingRef.current = rec;
      setStage('recording');
      playSound('tap');
      recordTimer.current = window.setTimeout(() => void stopRec(), MAX_RECORD_MS);
    } catch (e) {
      const name = (e as { name?: string })?.name;
      setMicError(
        name === 'NotAllowedError' || name === 'SecurityError'
          ? 'Microphone access is off, so say your lines aloud and compare with the native voice.'
          : 'No microphone found, so say your lines aloud and compare with the native voice.'
      );
    }
  };

  const stopRec = async () => {
    if (recordTimer.current) window.clearTimeout(recordTimer.current);
    const rec = recordingRef.current;
    recordingRef.current = null;
    if (!rec) return;
    const url = await rec.stop();
    const index = step;
    if (url) {
      setClips((c) => {
        if (c[index]) URL.revokeObjectURL(c[index]);
        return { ...c, [index]: url };
      });
    }
    reveal();
  };

  /** Shows the learner's line and plays the native version. */
  const reveal = () => {
    setStage('review');
    playSound('correct');
    void playMine(step);
  };

  const playClip = async () => {
    const url = clips[step];
    if (!url) return;
    stopSpeaking();
    setActiveLine(null);
    setPlayingClip(true);
    await playRecording(url);
    setPlayingClip(false);
  };

  // ---------- Choose ----------

  const pick = async (i: number) => {
    if (rightPick !== null || wrongPicks.includes(i)) return;
    if (choices[i].correct) {
      setRightPick(i);
      if (wrongPicks.length === 0) setFirstTry((n) => n + 1);
      playSound('correct');
      const run = runRef.current;
      await new Promise((r) => setTimeout(r, 380));
      if (run !== runRef.current) return;
      setStage('review');
      await playMine(step);
      if (run !== runRef.current) return;
      await new Promise((r) => setTimeout(r, 300));
      if (run === runRef.current) next();
    } else {
      setWrongPicks((w) => [...w, i]);
      playSound('incorrect');
    }
  };

  // ---------- Pieces ----------

  const avatar = (speaker: string, size: 'sm' | 'lg' = 'sm') => {
    const mine = speaker === role && phase !== 'setup';
    const tone = mine ? 'bg-indigo-600 text-white' : PARTNER_TONES[Math.max(0, speakers.indexOf(speaker)) % PARTNER_TONES.length];
    const name = splitSpeaker(speaker).hanzi;
    return (
      <span
        className={`${size === 'lg' ? 'w-12 h-12 text-[17px]' : 'w-9 h-9 text-[13px]'} shrink-0 rounded-full flex items-center justify-center font-hanzi font-semibold shadow-[0_4px_10px_-4px_rgb(0_0_0/0.35)] ${tone}`}
        aria-hidden
      >
        {name.slice(0, 1)}
      </span>
    );
  };

  const bubble = (index: number, key: React.Key = index) => {
    const line = lines[index];
    const mine = line.speaker === role;
    const active = activeLine === index;
    const who = splitSpeaker(line.speaker);
    return (
      <div key={key} className={`flex items-end gap-2.5 pop-in ${mine ? 'flex-row-reverse' : ''}`}>
        {avatar(line.speaker)}
        <button
          type="button"
          onClick={() => void playMine(index)}
          className={`group text-left max-w-[82%] sm:max-w-md px-4 py-3 rounded-[1.25rem] border transition-[box-shadow,border-color,background-color] ${
            mine
              ? 'rounded-br-md bg-indigo-50 border-indigo-200'
              : 'rounded-bl-md bg-white border-[var(--card-border)]'
          } ${active ? 'ring-2 ring-indigo-400/60 shadow-[0_8px_24px_-12px_rgb(168_69_44/0.6)]' : ''}`}
        >
          <span className="flex items-center justify-between gap-3 mb-0.5">
            <span className="text-[11.5px] font-semibold text-slate-500">
              {mine ? 'You' : who.english || who.hanzi}
            </span>
            <Volume2 className={`w-3.5 h-3.5 ${active ? 'text-indigo-600 animate-pulse' : 'text-slate-400 group-hover:text-indigo-600'}`} />
          </span>
          <span className="block font-hanzi text-[19px] sm:text-[21px] leading-snug font-semibold text-slate-900">{line.hanzi}</span>
          {showPinyin && <span className="block text-[13px] text-slate-500 mt-0.5">{line.pinyin}</span>}
          <span className="block text-[12.5px] text-slate-600 mt-1">{line.english}</span>
        </button>
      </div>
    );
  };

  // ---------- Setup ----------

  if (phase === 'setup') {
    return (
      <div className="surface p-5 sm:p-8 page-enter max-w-3xl">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-[22px] sm:text-2xl font-semibold text-slate-900">
              <span className="font-hanzi">{dialogue.title}</span> · {dialogue.titleEn}
            </h2>
            <p className="text-[13.5px] text-slate-500 mt-1 max-w-xl">
              Take one part. The native voice reads the other {speakers.length > 2 ? 'parts' : 'part'}, and you answer for your character.
            </p>
          </div>
        </div>

        <h3 className="text-[13px] font-semibold text-slate-500 mt-6 mb-2.5">Who do you want to be?</h3>
        <div role="radiogroup" aria-label="Your character" className={`grid gap-3 ${speakers.length > 2 ? 'sm:grid-cols-3' : 'grid-cols-2'}`}>
          {speakers.map((s) => {
            const who = splitSpeaker(s);
            const count = lines.filter((l) => l.speaker === s).length;
            const selected = s === role;
            return (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  playSound('tap');
                  setRole(s);
                }}
                className={`relative text-left p-3.5 sm:p-4 rounded-2xl border transition-[border-color,box-shadow,background-color] flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-3 ${
                  selected
                    ? 'border-indigo-500 bg-indigo-50 shadow-[0_10px_24px_-14px_rgb(168_69_44/0.7)]'
                    : 'border-[var(--card-border)] bg-white hover:border-slate-300'
                }`}
              >
                {avatar(s, 'lg')}
                <span className="min-w-0">
                  <span className="block font-hanzi text-[17px] font-semibold text-slate-900 truncate">{who.hanzi}</span>
                  {who.english && <span className="block text-[12.5px] text-slate-600 truncate">{who.english}</span>}
                  <span className="block text-[12px] text-slate-500">{count} lines</span>
                </span>
                {selected && (
                  <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center pop-in">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <h3 className="text-[13px] font-semibold text-slate-500 mt-6 mb-2.5">How do you want to answer?</h3>
        <div role="radiogroup" aria-label="How to answer" className="grid sm:grid-cols-2 gap-3">
          {(
            [
              {
                value: 'speak' as const,
                icon: Mic,
                title: 'Speak',
                text: micSupported
                  ? 'Say your lines aloud. Then hear your voice next to the native speaker.'
                  : 'Say your lines aloud, then check them against the native speaker.'
              },
              {
                value: 'choose' as const,
                icon: ListChecks,
                title: 'Choose',
                text: 'Pick the right reply from three. Good for quiet places.'
              }
            ]
          ).map((o) => {
            const selected = mode === o.value;
            const Icon = o.icon;
            return (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => {
                  playSound('tap');
                  setMode(o.value);
                }}
                className={`text-left p-4 rounded-2xl border flex items-start gap-3 transition-[border-color,box-shadow,background-color] ${
                  selected
                    ? 'border-indigo-500 bg-indigo-50 shadow-[0_10px_24px_-14px_rgb(168_69_44/0.7)]'
                    : 'border-[var(--card-border)] bg-white hover:border-slate-300'
                }`}
              >
                <span
                  className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${
                    selected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </span>
                <span>
                  <span className="block text-[15px] font-semibold text-slate-900">{o.title}</span>
                  <span className="block text-[12.5px] text-slate-500 leading-snug mt-0.5">{o.text}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-4 mt-5 px-1">
          <span>
            <span className="block text-[14px] font-semibold text-slate-800">Show the English when I speak</span>
            <span className="block text-[12.5px] text-slate-500">You can still tap to see it. Turn off for a harder challenge.</span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={hint}
            aria-label="Show the English when I speak"
            onClick={() => setHint(!hint)}
            className="switch"
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 mt-7">
          <Button variant="ghost" onClick={onExit}>
            <ArrowLeft className="w-4 h-4" /> Back to reading
          </Button>
          <Button size="lg" onClick={() => start()}>
            <Play className="w-4 h-4 fill-current" /> Start as {splitSpeaker(role).hanzi}
          </Button>
        </div>
      </div>
    );
  }

  // ---------- Conversation and the end ----------

  const me = splitSpeaker(role);
  const partnerSpeaking = phase === 'play' && !!current && !myTurn && activeLine === step;
  // Everything said so far, plus the line being said now (theirs or yours once answered).
  const visible = lines.slice(0, Math.min(step, lines.length)).map((_, i) => i);
  if (partnerSpeaking || (myTurn && stage === 'review')) visible.push(step);
  const myDone = lines.slice(0, step).filter((l) => l.speaker === role).length;

  return (
    <div className="surface p-4 sm:p-7 page-enter max-w-3xl">
      {/* Top: who you are, progress, pinyin and close */}
      <div className="flex items-center gap-3">
        {avatar(role)}
        <div className="min-w-0 flex-1">
          <div className="text-[13.5px] font-semibold text-slate-900 truncate">
            You are <span className="font-hanzi">{me.hanzi}</span>
            {me.english && <span className="text-slate-500 font-medium"> · {me.english}</span>}
          </div>
          <ProgressBar value={Math.min(step, lines.length)} max={lines.length} className="mt-1.5 h-1.5" />
        </div>
        <button
          type="button"
          onClick={onExit}
          aria-label="Close role-play"
          className="w-9 h-9 rounded-full bg-white border border-[var(--card-border)] flex items-center justify-center text-slate-500 hover:text-slate-900"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* The conversation so far */}
      <div className="mt-5 space-y-3 min-h-[120px]">
        {visible.map((i) => bubble(i))}
        {/* The other person is about to talk */}
        {phase === 'play' && current && !myTurn && !partnerSpeaking && (
          <div className="flex items-end gap-2.5 pop-in" aria-label="Listening">
            {avatar(current.speaker)}
            <span className="px-4 py-3.5 rounded-[1.25rem] rounded-bl-md bg-white border border-[var(--card-border)] inline-flex gap-1">
              {[0, 1, 2].map((d) => (
                <span
                  key={d}
                  className="w-1.5 h-1.5 rounded-full bg-slate-400 animate-bounce"
                  style={{ animationDelay: `${d * 120}ms` }}
                />
              ))}
            </span>
          </div>
        )}
      </div>

      {/* Your turn */}
      {myTurn && (
        <div className="mt-5 rounded-[1.5rem] border border-indigo-200 bg-[linear-gradient(180deg,var(--color-indigo-50),transparent)] p-4 sm:p-5 pop-in" key={`turn-${step}`}>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[12.5px] font-semibold text-indigo-700">Your turn</span>
            <span className="text-[12px] font-mono text-slate-500">
              {myDone + 1} / {myLineCount}
            </span>
          </div>

          {stage !== 'review' && (
            <div className="mt-1.5">
              {mode === 'choose' && !showHintNow && (
                <p className="text-[16px] sm:text-[17px] font-semibold text-slate-900 leading-snug mb-1">What do you say next?</p>
              )}
              {(hint && mode === 'speak') || showHintNow ? (
                <p className="text-[16px] sm:text-[17px] font-semibold text-slate-900 leading-snug">“{current.english}”</p>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowHintNow(true)}
                  className="text-[13px] font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1.5"
                >
                  <Eye className="w-4 h-4" /> Show the English
                </button>
              )}
            </div>
          )}

          {/* Choose: three replies */}
          {mode === 'choose' && stage !== 'review' && (
            <div className="mt-4 grid gap-2.5">
              {choices.map((c, i) => {
                const wrong = wrongPicks.includes(i);
                const right = rightPick === i;
                return (
                  <button
                    key={`${step}-${i}`}
                    type="button"
                    disabled={wrong || rightPick !== null}
                    onClick={() => void pick(i)}
                    className={`text-left px-4 py-3 rounded-2xl border transition-[border-color,background-color,opacity] ${
                      right
                        ? 'answer-right border-emerald-400 bg-emerald-50'
                        : wrong
                        ? 'answer-wrong border-rose-200 bg-rose-50 opacity-60'
                        : 'bg-white border-[var(--card-border)] hover:border-indigo-300'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className="min-w-0 flex-1">
                        <span className="block font-hanzi text-[18px] font-semibold text-slate-900 leading-snug">{c.hanzi}</span>
                        {showPinyin && <span className="block text-[12.5px] text-slate-500 mt-0.5">{c.pinyin}</span>}
                      </span>
                      {right && <Check className="w-5 h-5 text-emerald-600 shrink-0" />}
                      {wrong && <X className="w-5 h-5 text-rose-500 shrink-0" />}
                    </span>
                  </button>
                );
              })}
              {wrongPicks.length > 0 && rightPick === null && (
                <p className="text-[12.5px] text-slate-500">Not quite. Think about what was just said, and try another.</p>
              )}
            </div>
          )}

          {/* Speak: peek, record, compare */}
          {mode === 'speak' && stage !== 'review' && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setPeek(true)}
                disabled={peek}
                aria-label={peek ? undefined : 'Show the Chinese'}
                className="block w-full text-left rounded-2xl bg-white border border-[var(--card-border)] px-4 py-3 relative overflow-hidden"
              >
                <span className={`block transition-[filter,opacity] duration-300 ${peek ? '' : 'blur-[7px] opacity-70 select-none'}`}>
                  <span className="block font-hanzi text-[19px] font-semibold text-slate-900">{current.hanzi}</span>
                  {showPinyin && <span className="block text-[13px] text-slate-500 mt-0.5">{current.pinyin}</span>}
                </span>
                {!peek && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white/90 border border-[var(--card-border)] text-[12.5px] font-semibold text-slate-700 shadow-xs">
                      <Eye className="w-3.5 h-3.5" /> Peek at the Chinese
                    </span>
                  </span>
                )}
              </button>

              {micError && <p className="mt-3 text-[12.5px] text-slate-500">{micError}</p>}

              <div className="mt-5 flex flex-col items-center gap-2.5">
                {useMic ? (
                  <>
                    <button
                      type="button"
                      onClick={() => void (stage === 'recording' ? stopRec() : startRec())}
                      aria-label={stage === 'recording' ? 'Stop recording' : 'Record your line'}
                      className="relative w-[76px] h-[76px] rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-[0_14px_30px_-12px_rgb(168_69_44/0.85)] active:scale-95 transition-transform"
                    >
                      {stage === 'recording' && (
                        <span className="absolute inset-[-6px] rounded-full border-2 border-indigo-400 animate-ping opacity-60" />
                      )}
                      {stage === 'recording' ? <Square className="w-6 h-6 fill-current" /> : <Mic className="w-7 h-7" />}
                    </button>
                    <span className="text-[13px] font-semibold text-slate-700">
                      {stage === 'recording' ? 'Recording… tap to stop' : 'Tap and say your line'}
                    </span>
                  </>
                ) : (
                  <Button size="lg" onClick={reveal}>
                    <Check className="w-4 h-4" /> I said it, check
                  </Button>
                )}
                {stage === 'prompt' && (
                  <button
                    type="button"
                    onClick={() => void playMine(step)}
                    className="text-[12.5px] font-semibold text-slate-500 hover:text-slate-800 inline-flex items-center gap-1.5 mt-1"
                  >
                    <Headphones className="w-3.5 h-3.5" /> Too hard? Hear it first
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Speak: compare and carry on */}
          {mode === 'speak' && stage === 'review' && (
            <div className="mt-3">
              <p className="text-[13px] text-slate-600">
                {clips[step] ? 'Listen to both. Does yours sound the same?' : 'Did yours sound like this?'}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button variant="secondary" onClick={() => void playMine(step)}>
                  <Volume2 className="w-4 h-4" /> Native
                </Button>
                {clips[step] && (
                  <Button variant="secondary" onClick={() => void playClip()} className={playingClip ? 'ring-2 ring-indigo-300' : ''}>
                    <Play className="w-4 h-4" /> You
                  </Button>
                )}
                <Button
                  variant="ghost"
                  onClick={() => {
                    stopAll();
                    setStage('prompt');
                    setPeek(true);
                  }}
                >
                  <RotateCcw className="w-4 h-4" /> Try again
                </Button>
                <Button className="ml-auto" onClick={next}>
                  Continue
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* The end */}
      {phase === 'done' && (
        <div className="mt-6 rounded-[1.5rem] border border-emerald-200 bg-[linear-gradient(180deg,var(--color-emerald-50),transparent)] p-5 sm:p-6 text-center pop-in">
          <span className="mx-auto w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center shadow-[0_12px_26px_-12px_rgb(47_111_76/0.9)]">
            <Check className="w-7 h-7" strokeWidth={2.75} />
          </span>
          <h3 className="text-xl font-semibold text-slate-900 mt-3">Conversation complete</h3>
          <p className="text-[13.5px] text-slate-600 mt-1">
            You played <span className="font-hanzi font-semibold">{me.hanzi}</span> and{' '}
            {mode === 'choose'
              ? `got ${firstTry} of ${myLineCount} replies right first time.`
              : `said all ${myLineCount} of your lines.`}
          </p>
          <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2">
            {speakers.length === 2 ? (
              <Button size="lg" onClick={() => start(speakers.find((s) => s !== role)!)}>
                <Users className="w-4 h-4" /> Now be {splitSpeaker(speakers.find((s) => s !== role)!).hanzi}
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() => {
                  runRef.current++;
                  stopAll();
                  setPhase('setup');
                }}
              >
                <Users className="w-4 h-4" /> Pick another part
              </Button>
            )}
            <Button variant="secondary" size="lg" onClick={() => start(role)}>
              <RotateCcw className="w-4 h-4" /> Again
            </Button>
            <Button variant="ghost" size="lg" onClick={onExit}>
              Back to reading
            </Button>
          </div>
        </div>
      )}

      <div ref={endRef} className="h-1 scroll-mb-28 lg:scroll-mb-6" />
    </div>
  );
};

export default RolePlay;
