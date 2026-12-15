import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  Share,
  SquarePlus,
} from "lucide-react";
import {
  dismissInstall,
  installPlatform,
  InstallPlatform,
  promptInstall,
  subscribeInstall,
} from "../../utils/install";
import { localDateKey } from "../../utils/date";
import { HSKLevel } from "../../types";
import { LevelList } from "../shell/LevelPicker";
import { LogoMark } from "../shell/LogoMark";
import { Button } from "../ui";

export interface OnboardingResult {
  level: HSKLevel;
  newWordsPerDay: number;
  dailyGoal: number;
  name: string;
}

const PACES = [
  {
    id: "light",
    label: "Light",
    minutes: "5 min a day",
    newWords: 5,
    goal: 10,
    note: "5 new words a day",
  },
  {
    id: "steady",
    label: "Steady",
    minutes: "10 min a day",
    newWords: 10,
    goal: 20,
    note: "10 new words a day. Recommended.",
  },
  {
    id: "intense",
    label: "Intense",
    minutes: "20 min a day",
    newWords: 20,
    goal: 40,
    note: "20 new words a day, for a close exam date",
  },
] as const;

/** Short steps for a first visit: what this is, your name, your level, your pace, and (where the browser allows) adding it to the home screen. */
export const Onboarding: React.FC<{
  initialLevel: HSKLevel;
  onFinish: (r: OnboardingResult) => void;
}> = ({ initialLevel, onFinish }) => {
  const [step, setStep] = useState(0);
  const [level, setLevel] = useState<HSKLevel>(initialLevel);
  const [pace, setPace] = useState<(typeof PACES)[number]["id"]>("steady");
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState<InstallPlatform>(installPlatform);
  const [installed, setInstalled] = useState(false);
  useEffect(
    () =>
      subscribeInstall(() =>
        setPlatform((p) => (p === "none" ? installPlatform() : p)),
      ),
    [],
  );
  const canInstall = platform !== "none";
  const LAST = canInstall ? 4 : 3;
  const STEPS = Array.from({ length: LAST + 1 }, (_, i) => i);

  const install = async () => {
    if (await promptInstall()) setInstalled(true);
  };

  const finish = () => {
    // They saw the install step: don't offer the card again for a while.
    if (canInstall && !installed) dismissInstall(localDateKey());
    const p = PACES.find((x) => x.id === pace)!;
    onFinish({
      level,
      newWordsPerDay: p.newWords,
      dailyGoal: p.goal,
      name: name.trim().slice(0, 30),
    });
  };

  return (
    <div className="min-h-dvh app-canvas flex flex-col">
      <div className="w-full max-w-lg mx-auto px-5 pt-5 flex items-center justify-between h-14">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => setStep(step - 1)}
            className="-ml-2 inline-flex items-center gap-0.5 h-9 pr-2 rounded-lg text-[14px] font-medium text-slate-500 hover:text-slate-900"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>
        ) : (
          <span />
        )}
        <div
          className="flex gap-1.5"
          aria-label={`Step ${step + 1} of ${LAST + 1}`}
        >
          {STEPS.map((i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${i === step ? "w-6 bg-indigo-600" : "w-1.5 bg-slate-300"}`}
            />
          ))}
        </div>
      </div>

      <div className="flex-1 w-full max-w-lg mx-auto px-5 pb-8 flex flex-col sm:justify-center">
        {step === 0 && (
          <div className="flex-1 sm:flex-none flex flex-col justify-center py-10 stagger">
            <LogoMark className="w-14 h-14 mb-8" />
            <h1 className="text-[32px] sm:text-[38px] leading-[1.1] font-extrabold tracking-tight text-slate-900">
              Learn the HSK words,
              <br />a few minutes a day.
            </h1>
            <p className="text-[16px] text-slate-600 mt-4 leading-relaxed">
              HSK Pocket covers all 2,000 words of HSK 1 to 4 in the new HSK 3.0
              syllabus. Each day it shows you the words you are about to forget,
              plus a few new ones.
            </p>
            <ul className="mt-8 space-y-3 text-[15px] text-slate-700">
              {[
                "Free, with no account needed",
                "Works on your phone and computer",
                "Your progress stays on this device",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}

        {step === 1 && (
          <div className="flex-1 sm:flex-none py-6 page-enter">
            <h1 className="text-[26px] font-bold tracking-tight text-slate-900">
              What should we call you?
            </h1>
            <p className="text-[15px] text-slate-500 mt-2 mb-6">
              Your first name, for your daily greeting. You can skip this.
            </p>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && setStep(2)}
              placeholder="First name"
              autoComplete="given-name"
              maxLength={30}
              autoFocus
              className="w-full h-14 px-5 rounded-2xl surface text-[17px] font-semibold text-slate-900 placeholder:text-slate-400 placeholder:font-medium outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}

        {step === 2 && (
          <div className="flex-1 sm:flex-none py-6 page-enter">
            <h1 className="text-[26px] font-bold tracking-tight text-slate-900">
              Which level are you studying?
            </h1>
            <p className="text-[15px] text-slate-500 mt-2 mb-6">
              New to Chinese? Start with HSK 1. You can change this any time.
            </p>
            <LevelList level={level} onChange={setLevel} />
          </div>
        )}

        {step === 3 && (
          <div className="flex-1 sm:flex-none py-6 page-enter">
            <h1 className="text-[26px] font-bold tracking-tight text-slate-900">
              How much time do you have?
            </h1>
            <p className="text-[15px] text-slate-500 mt-2 mb-6">
              A little every day works better than a lot once a week.
            </p>
            <div
              className="space-y-2"
              role="radiogroup"
              aria-label="Daily pace"
            >
              {PACES.map((p) => {
                const selected = p.id === pace;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setPace(p.id)}
                    className={`w-full text-left flex items-center gap-3 p-4 rounded-2xl border transition-colors ${
                      selected
                        ? "border-indigo-600 bg-indigo-50/60"
                        : "border-[var(--card-border)] surface hover:border-slate-300"
                    }`}
                  >
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[15px] font-semibold text-slate-900">
                          {p.label}
                        </span>
                        <span className="text-[13px] text-slate-500">
                          {p.minutes}
                        </span>
                      </div>
                      <p className="text-[13px] text-slate-500 mt-0.5">
                        {p.note}
                      </p>
                    </div>
                    <span
                      className={`w-5 h-5 shrink-0 rounded-full border flex items-center justify-center ${
                        selected
                          ? "bg-indigo-600 border-indigo-600 text-white"
                          : "border-slate-300"
                      }`}
                    >
                      {selected && (
                        <Check className="w-3.5 h-3.5" strokeWidth={3} />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 4 && canInstall && (
          <div className="flex-1 sm:flex-none py-6 page-enter">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <LogoMark className="w-24 h-24 drop-shadow-[0_14px_28px_rgba(168,69,44,0.45)] floaty" />
                {installed && (
                  <span className="absolute -right-2 -bottom-2 w-9 h-9 rounded-full bg-emerald-500 text-white grid place-items-center ring-4 ring-white">
                    <Check className="w-5 h-5" strokeWidth={3} />
                  </span>
                )}
              </div>
            </div>
            <h1 className="text-[26px] font-bold tracking-tight text-slate-900 text-center">
              Keep HSK Pocket on your phone
            </h1>
            <p className="text-[15px] text-slate-500 mt-2 text-center text-balance">
              Add it to your home screen. It opens full screen like a normal
              app, works offline, and is one tap away for your daily cards.
            </p>
            {platform === "ios" ? (
              <ol className="mt-6 surface divide-y divide-[var(--card-border)] text-[15px] text-slate-700 overflow-hidden">
                <li className="flex items-center gap-3 px-4 py-3.5">
                  <span className="w-7 h-7 rounded-full bg-slate-100 grid place-items-center text-[13px] font-bold text-slate-500">
                    1
                  </span>
                  <span className="inline-flex items-center gap-1.5 flex-wrap">
                    Tap{" "}
                    <Share
                      className="w-[18px] h-[18px] text-sky-600"
                      aria-label="Share"
                    />{" "}
                    at the bottom of Safari
                  </span>
                </li>
                <li className="flex items-center gap-3 px-4 py-3.5">
                  <span className="w-7 h-7 rounded-full bg-slate-100 grid place-items-center text-[13px] font-bold text-slate-500">
                    2
                  </span>
                  <span className="inline-flex items-center gap-1.5 flex-wrap">
                    Choose{" "}
                    <SquarePlus
                      className="w-[18px] h-[18px] text-slate-600"
                      aria-hidden
                    />{" "}
                    <b className="font-semibold">Add to Home Screen</b>
                  </span>
                </li>
              </ol>
            ) : installed ? (
              <p className="mt-6 text-center text-[15px] font-semibold text-emerald-700">
                Added. You'll find it on your home screen.
              </p>
            ) : null}
          </div>
        )}

        {step === 4 && platform === "native" && !installed ? (
          <>
            <Button size="lg" className="w-full mt-6" onClick={install}>
              <SquarePlus className="w-5 h-5" /> Add to Home Screen
            </Button>
            <Button variant="ghost" className="w-full mt-2" onClick={finish}>
              Maybe later
            </Button>
          </>
        ) : (
          <Button
            size="lg"
            className="w-full mt-6"
            onClick={() => (step < LAST ? setStep(step + 1) : finish())}
          >
            {step === 0
              ? "Get started"
              : step === 1 && !name.trim()
                ? "Skip"
                : step < LAST
                  ? "Continue"
                  : "Start learning"}
            <ArrowRight className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
