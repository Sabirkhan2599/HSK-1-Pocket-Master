import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'motion/react';
import { BarChart3, Check, Cloud, LogIn, ChevronDown, Copy, Download, Monitor, Moon, Pencil, Settings, Sun, Trash2, Upload, UserRound } from 'lucide-react';
import { AppSettings, HSKWord, UserStats, WordProgress } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { createBackup, restoreBackup } from '../../utils/storage';
import { dailyWritingTarget } from '../../utils/strokes';
import { localDateKey } from '../../utils/date';
import { loadFeedbackPrefs, playSound, saveFeedbackPrefs } from '../../utils/audio';
import { Screen } from '../../utils/router';
import { Page } from '../shell/AppShell';
import { Button, Card, CountUp } from '../ui';
import { ShareCard } from './ShareCard';
import { ThemeChoice, useTheme } from '../../utils/theme';
import { AccountCard } from '../AccountCard';
import { cloudConfigured, getAccountState, subscribeAccount } from '../../utils/cloud';
import { getAllWords, getWordLevel } from '../../data/hskRegistry';
import { activeFrame, activeTitle, measureProgress } from '../../utils/awards';
import { ProfilePhotoButton } from '../profile/ProfilePhotoButton';
import { AwardsCard, openTitlesPicker } from '../profile/AwardsCard';
import { TitlePlaque } from '../profile/TitlePlaque';
import { isStandalone, resetInstallAnswer } from '../../utils/install';

export type MeTab = 'profile' | 'progress' | 'settings';

interface MeScreenProps {
  tab: MeTab;
  onNavigate: (screen: Screen) => void;
  words: HSKWord[];
  progressMap: Record<number, WordProgress>;
  stats: UserStats;
  settings: AppSettings;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
  onUpdateStats: (s: Partial<UserStats>) => void;
  onResetAllProgress: () => void;
  onDataRestored: () => void;
}

const FEEDBACK_WECHAT = 'dylan2599';

/** Account status under the name: signed in (and synced) or a prompt to sign in. */
const AccountChip: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const account = useSyncExternalStore(subscribeAccount, getAccountState);
  if (!cloudConfigured || !account.ready) return null;
  if (!account.email) {
    return (
      <button
        type="button"
        onClick={onOpen}
        className="mt-2.5 inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-indigo-600 text-white text-[12.5px] font-semibold shadow-[0_6px_14px_-8px_rgb(168_69_44/0.8)] hover:bg-indigo-700 active:scale-[0.98] transition"
      >
        <LogIn className="w-3.5 h-3.5" /> Sign in to save progress
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={onOpen}
      title="Account settings"
      className="mt-2.5 max-w-full inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[var(--card-border)] bg-[var(--surface-solid)] text-[12.5px] font-medium text-slate-600 hover:text-slate-900 transition-colors"
    >
      <Cloud className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
      <span className="truncate">{account.email}</span>
    </button>
  );
};

const TABS: Array<{ id: MeTab; label: string; screen: Screen; icon: typeof UserRound }> = [
  { id: 'profile', label: 'Profile', screen: 'me', icon: UserRound },
  { id: 'progress', label: 'Progress', screen: 'me/progress', icon: BarChart3 },
  { id: 'settings', label: 'Settings', screen: 'me/settings', icon: Settings }
];

/**
 * Me: a profile header (photo, name, title, key numbers) and three tabs, like the
 * profile screens of big apps: Profile, Progress and Settings.
 */
export const MeScreen: React.FC<MeScreenProps> = (props) => {
  const { tab, onNavigate, progressMap, stats, settings, onUpdateSettings } = props;
  const config = getLevelConfig(settings.currentLevel || 1);
  const awardMeasure = useMemo(() => measureProgress(getAllWords(), progressMap, stats, getWordLevel), [progressMap, stats]);
  const frame = activeFrame(settings.profileFrame, stats.awards);
  const title = activeTitle(settings.profileTitle, stats.awards);
  const knownAll = awardMeasure.knownWell;
  const photoSize = useMediaQuery('(min-width: 640px)') ? 112 : 88;
  const openAccount = () => {
    if (tab !== 'settings') onNavigate('me/settings');
    setTimeout(() => document.getElementById('account')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), tab !== 'settings' ? 200 : 0);
  };
  const showTitles = () => {
    if (tab !== 'profile') onNavigate('me');
    setTimeout(openTitlesPicker, tab !== 'profile' ? 150 : 0);
  };

  return (
    <Page>
      {/* Profile header */}
      <Card className="relative z-20 mb-5 overflow-visible">
        <div aria-hidden className="absolute inset-x-0 top-0 h-36 rounded-t-[1.5rem] bg-[radial-gradient(120%_100%_at_0%_0%,var(--soft-red),transparent_70%),radial-gradient(80%_100%_at_100%_0%,var(--soft-amber),transparent_70%)]" />
        <div className="relative px-4 sm:px-7 pt-6 sm:pt-8 pb-5 flex items-center gap-4 sm:gap-6">
          <ProfilePhotoButton size={photoSize} frame={frame} name={settings.userName} onUpdateSettings={onUpdateSettings} />
          <div className="min-w-0 flex-1">
            <NameField settings={settings} onUpdateSettings={onUpdateSettings} />
            <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
              {title ? (
                <TitlePlaque award={title} onClick={showTitles} />
              ) : (
                <button type="button" onClick={showTitles} className="text-[13px] font-semibold text-slate-500 hover:text-slate-800">
                  Choose a title
                </button>
              )}
            </div>
            <p className="mt-2 text-[13px] text-slate-500">{config.name} learner</p>
            <AccountChip onOpen={openAccount} />
          </div>
        </div>
        <dl className="relative grid grid-cols-3 border-t border-[var(--card-border)]">
          {[
            { label: 'Day streak', value: stats.streakDays },
            { label: 'Cards today', value: stats.todayReviewedCount },
            { label: 'Words known', value: knownAll }
          ].map((s, i) => (
            <div key={s.label} className={`py-3.5 text-center ${i > 0 ? 'border-l border-[var(--card-border)]' : ''}`}>
              <dd className="text-[20px] sm:text-[22px] font-extrabold font-mono text-slate-900 leading-none"><CountUp value={s.value} /></dd>
              <dt className="text-[12px] text-slate-500 mt-1.5">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Card>

      {/* Tabs */}
      <div role="tablist" aria-label="Me" className="sticky top-14 lg:top-2 z-10 mb-5 grid grid-cols-3 p-1 rounded-2xl glass border border-[var(--card-border)]">
        {TABS.map((t) => {
          const on = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => (window.location.hash = `#/${t.screen}`)}
              className="relative h-10 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2"
            >
              {on && (
                <motion.span
                  layoutId="me-tab"
                  className="absolute inset-0 rounded-xl bg-[var(--surface-solid)] shadow-[0_1px_3px_rgb(0_0_0/0.12)] ring-1 ring-[var(--card-border)]"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
              <t.icon className={`relative w-4 h-4 ${on ? 'text-indigo-600' : 'text-slate-400'}`} />
              <span className={`relative ${on ? 'text-slate-900' : 'text-slate-500'}`}>{t.label}</span>
            </button>
          );
        })}
      </div>

      {tab === 'profile' && (
        <div className="page-enter">
          <div id="titles" className="scroll-mt-28" />
          <AwardsCard measure={awardMeasure} stats={stats} settings={settings} onUpdateSettings={onUpdateSettings} />
          <ShareCard />
        </div>
      )}
      {tab === 'progress' && <ProgressTab {...props} />}
      {tab === 'settings' && <SettingsTab {...props} />}
    </Page>
  );
};

function useMediaQuery(query: string): boolean {
  const [match, setMatch] = useState(() => window.matchMedia?.(query).matches ?? false);
  useEffect(() => {
    const mq = window.matchMedia?.(query);
    if (!mq) return;
    const on = () => setMatch(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

/** The name, shown big; tap the pencil to edit. */
const NameField: React.FC<{ settings: AppSettings; onUpdateSettings: (s: Partial<AppSettings>) => void }> = ({ settings, onUpdateSettings }) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(settings.userName || '');
  useEffect(() => setDraft(settings.userName || ''), [settings.userName]);
  const save = () => {
    onUpdateSettings({ userName: draft.trim() || undefined });
    setEditing(false);
  };

  if (editing) {
    return (
      <input
        autoFocus
        aria-label="Your name"
        value={draft}
        maxLength={30}
        placeholder="Your first name"
        autoComplete="given-name"
        onChange={(e) => setDraft(e.target.value)}
        onBlur={save}
        onKeyDown={(e) => {
          if (e.key === 'Enter') save();
          if (e.key === 'Escape') setEditing(false);
        }}
        className="w-full max-w-sm h-11 px-3 -ml-3 rounded-xl bg-[var(--surface-solid)] border border-[var(--card-border)] text-[24px] font-extrabold tracking-tight text-slate-900 outline-none focus:border-slate-400"
      />
    );
  }
  return (
    <button type="button" onClick={() => setEditing(true)} className="group flex items-center gap-2 text-left max-w-full" aria-label="Edit your name">
      <span className={`text-[22px] sm:text-[28px] font-extrabold tracking-tight truncate ${settings.userName ? 'text-slate-900' : 'text-slate-400'}`}>
        {settings.userName || 'Add your name'}
      </span>
      <Pencil className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-slate-700 transition-colors" />
    </button>
  );
};

// ---------- Progress ----------

const ProgressTab: React.FC<MeScreenProps> = ({ words, progressMap, settings }) => {
  const [allTopics, setAllTopics] = useState(false);
  const config = getLevelConfig(settings.currentLevel || 1);

  const counts = useMemo(() => {
    const c = { mastered: 0, learning: 0, difficult: 0, fresh: 0 };
    words.forEach((w) => {
      const s = progressMap[w.id]?.status || 'new';
      if (s === 'mastered') c.mastered++;
      else if (s === 'learning') c.learning++;
      else if (s === 'difficult') c.difficult++;
      else c.fresh++;
    });
    return c;
  }, [words, progressMap]);

  const topics = useMemo(() => {
    const names = Array.from(new Set(words.map((w) => w.category).filter(Boolean)));
    return names
      .map((name) => {
        const inTopic = words.filter((w) => w.category === name);
        const mastered = inTopic.filter((w) => progressMap[w.id]?.status === 'mastered').length;
        const learning = inTopic.filter((w) => {
          const s = progressMap[w.id]?.status;
          return s === 'learning' || s === 'difficult';
        }).length;
        return { name, total: inTopic.length, mastered, learning };
      })
      .sort((a, b) => b.mastered + b.learning - (a.mastered + a.learning) || b.total - a.total);
  }, [words, progressMap]);

  const total = words.length || 1;
  const segments = [
    { label: 'Known well', value: counts.mastered, color: 'bg-emerald-500', hint: 'Remembered for 3+ weeks' },
    { label: 'Learning', value: counts.learning, color: 'bg-indigo-500', hint: 'In your review schedule' },
    { label: 'Hard', value: counts.difficult, color: 'bg-rose-400', hint: 'Forgotten recently' },
    { label: 'Not started', value: counts.fresh, color: 'bg-slate-200', hint: 'Waiting in the queue' }
  ];
  const shown = allTopics ? topics : topics.slice(0, 5);

  return (
    <div className="page-enter space-y-5 mb-8">
      <Card className="p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-[17px] font-bold tracking-tight text-slate-900">{config.name}</h2>
          <span className="text-[13px] text-slate-500 font-mono">
            {counts.mastered} / {words.length} known well
          </span>
        </div>
        <div className="mt-4 flex h-3 rounded-full overflow-hidden bg-slate-100" role="img" aria-label="Words by stage">
          {segments.map((s) => (
            <div key={s.label} className={s.color} style={{ width: `${(s.value / total) * 100}%` }} />
          ))}
        </div>
        <dl className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3">
          {segments.map((s) => (
            <div key={s.label} title={s.hint}>
              <dt className="flex items-center gap-1.5 text-[12.5px] text-slate-500">
                <span className={`w-2 h-2 rounded-full ${s.color}`} />
                {s.label}
              </dt>
              <dd className="text-[20px] font-extrabold font-mono text-slate-900 mt-0.5"><CountUp value={s.value} /></dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card className="p-5 sm:p-6">
        <h2 className="text-[15px] font-bold text-slate-900 mb-4">By topic</h2>
        <ul className="space-y-3.5">
          {shown.map((t) => (
            <li key={t.name}>
              <div className="flex items-center justify-between text-[13.5px] mb-1.5">
                <span className="text-slate-700">{t.name}</span>
                <span className="text-slate-500 font-mono text-[12.5px]">
                  {t.mastered}/{t.total}
                </span>
              </div>
              <div className="flex h-1.5 rounded-full overflow-hidden bg-slate-100">
                <div className="bg-emerald-500" style={{ width: `${(t.mastered / t.total) * 100}%` }} />
                <div className="bg-indigo-400" style={{ width: `${(t.learning / t.total) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
        {topics.length > 5 && (
          <button
            type="button"
            onClick={() => setAllTopics((v) => !v)}
            className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-indigo-700 hover:text-indigo-900"
          >
            {allTopics ? 'Show fewer' : `Show all ${topics.length} topics`}
            <ChevronDown className={`w-4 h-4 transition-transform ${allTopics ? 'rotate-180' : ''}`} />
          </button>
        )}
      </Card>
    </div>
  );
};

// ---------- Settings ----------

const Group: React.FC<{ title: string; children: React.ReactNode; id?: string }> = ({ title, children, id }) => (
  <section id={id} className="scroll-mt-28">
    <h2 className="px-1 mb-2 text-[12px] font-bold uppercase tracking-[0.08em] text-slate-500">{title}</h2>
    <Card className="divide-y divide-[var(--card-border)] overflow-hidden">{children}</Card>
  </section>
);

const Row: React.FC<{ label: string; hint?: string; children?: React.ReactNode; htmlFor?: string }> = ({ label, hint, children, htmlFor }) => (
  <div className="px-4 sm:px-5 py-3.5 flex items-center justify-between gap-4 min-h-[60px]">
    <div className="min-w-0">
      {htmlFor ? (
        <label htmlFor={htmlFor} className="block text-[15px] font-medium text-slate-900">
          {label}
        </label>
      ) : (
        <div className="text-[15px] font-medium text-slate-900">{label}</div>
      )}
      {hint && <p className="text-[12.5px] text-slate-500 leading-snug mt-0.5">{hint}</p>}
    </div>
    {children && <div className="shrink-0">{children}</div>}
  </div>
);

const Switch: React.FC<{ checked: boolean; onChange: (v: boolean) => void; label: string }> = ({ checked, onChange, label }) => (
  <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className="switch" />
);

function Select<T extends string | number>({
  id,
  value,
  options,
  onChange
}: {
  id: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={String(value)}
        onChange={(e) => {
          const hit = options.find((o) => String(o.value) === e.target.value);
          if (hit) onChange(hit.value);
        }}
        className="appearance-none h-9 pl-3 pr-8 rounded-xl bg-slate-100 text-[14px] font-semibold text-slate-800 outline-none cursor-pointer focus-visible:ring-2 focus-visible:ring-indigo-500"
      >
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
    </div>
  );
}

function Segmented<T extends string | number>({
  value,
  options,
  onChange,
  label
}: {
  value: T;
  options: Array<{ value: T; label: string; icon?: typeof Sun }>;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex p-0.5 rounded-xl bg-slate-100">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(o.value)}
            className={`h-8 px-2.5 sm:px-3 rounded-[10px] text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
              on ? 'bg-[var(--surface-solid)] text-slate-900 shadow-[0_1px_2px_rgb(0_0_0/0.12)]' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {o.icon && <o.icon className="w-3.5 h-3.5" />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

const SettingsTab: React.FC<MeScreenProps> = ({ stats, settings, onUpdateSettings, onUpdateStats, onResetAllProgress, onDataRestored }) => {
  const [theme, setTheme] = useTheme();
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(loadFeedbackPrefs);
  const updateFeedback = (patch: Partial<typeof feedback>) => {
    const next = { ...feedback, ...patch };
    setFeedback(next);
    saveFeedbackPrefs(next);
    if (patch.sound || patch.vibration) playSound('correct');
  };
  const installed = isStandalone();
  const canVibrate = typeof navigator !== 'undefined' && 'vibrate' in navigator;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(createBackup(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hsk-pocket-backup-${localDateKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!window.confirm('Restoring this backup replaces the progress saved in this browser (and in your account, if you are signed in). Continue?')) return;
    try {
      restoreBackup(await file.text());
      onDataRestored();
      setImportMessage({ ok: true, text: 'Backup restored.' });
      playSound('correct');
    } catch (err) {
      setImportMessage({ ok: false, text: err instanceof Error ? err.message : 'Could not read this file.' });
    }
  };

  const copyWechat = () => {
    navigator.clipboard?.writeText(FEEDBACK_WECHAT).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="page-enter space-y-6 mb-8" id="settings">
      {cloudConfigured && (
        <section id="account" className="scroll-mt-32">
          <h2 className="px-1 mb-2 text-[12px] font-bold uppercase tracking-[0.08em] text-slate-500">Account</h2>
          <AccountCard />
        </section>
      )}

      <Group title="Study">
        <Row label="New words per day" hint="Ten is a good pace for most people." htmlFor="set-new">
          <Select
            id="set-new"
            value={settings.newWordsPerDay ?? 10}
            options={[5, 10, 15, 20].map((n) => ({ value: n, label: String(n) }))}
            onChange={(n) => onUpdateSettings({ newWordsPerDay: n })}
          />
        </Row>
        <Row label="Daily goal" hint="Cards to finish each day." htmlFor="set-goal">
          <Select
            id="set-goal"
            value={stats.dailyGoal}
            options={[10, 20, 30, 50].map((n) => ({ value: n, label: `${n} cards` }))}
            onChange={(n) => {
              onUpdateStats({ dailyGoal: n });
              onUpdateSettings({ dailyGoalWords: n });
            }}
          />
        </Row>
        <Row label="Daily writing" hint="Characters to write from memory after the cards." htmlFor="set-writing">
          <Select
            id="set-writing"
            value={dailyWritingTarget(settings)}
            options={[0, 2, 3, 5].map((n) => ({ value: n, label: n === 0 ? 'Off' : `${n} characters` }))}
            onChange={(n) => onUpdateSettings({ dailyWriting: n })}
          />
        </Row>
        <Row label="Show pinyin" hint="When off, tap “Pinyin” to peek.">
          <Switch label="Show pinyin" checked={settings.showPinyin !== false} onChange={(v) => onUpdateSettings({ showPinyin: v })} />
        </Row>
      </Group>

      <Group title="Sound">
        <Row label="Voice speed" hint="Natural Mandarin voices, computer generated with Microsoft Azure.">
          <Segmented
            label="Voice speed"
            value={settings.audioSpeed}
            options={[
              { value: 0.75, label: 'Slow' },
              { value: 0.9, label: 'Normal' },
              { value: 1.1, label: 'Fast' }
            ]}
            onChange={(v) => onUpdateSettings({ audioSpeed: v })}
          />
        </Row>
        <Row label="Play audio automatically" hint="Say each flashcard aloud when it appears.">
          <Switch label="Play audio automatically" checked={settings.autoPlayAudio} onChange={(v) => onUpdateSettings({ autoPlayAudio: v })} />
        </Row>
        <Row label="Sound effects" hint="Soft chimes for right answers, streaks and goals.">
          <Switch label="Sound effects" checked={feedback.sound} onChange={(v) => updateFeedback({ sound: v })} />
        </Row>
        {canVibrate && (
          <Row label="Vibration" hint="A light tap on answers and flips (Android phones).">
            <Switch label="Vibration" checked={feedback.vibration} onChange={(v) => updateFeedback({ vibration: v })} />
          </Row>
        )}
      </Group>

      <Group title="Appearance">
        <Row label="Theme">
          <Segmented<ThemeChoice>
            label="Theme"
            value={theme}
            options={[
              { value: 'light', label: 'Light', icon: Sun },
              { value: 'dark', label: 'Dark', icon: Moon },
              { value: 'system', label: 'Auto', icon: Monitor }
            ]}
            onChange={setTheme}
          />
        </Row>
      </Group>


      <Group title="Your data">
        <Row
          label="Backup"
          hint={cloudConfigured ? 'Saved on this device first, and in the cloud when signed in.' : 'Progress is saved only in this browser.'}
        >
          <div className="flex gap-1.5">
            <Button variant="secondary" onClick={handleExport} aria-label="Download backup" className="!h-9 !px-3">
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Download</span>
            </Button>
            <Button variant="secondary" onClick={() => fileInputRef.current?.click()} aria-label="Restore backup" className="!h-9 !px-3">
              <Upload className="w-4 h-4" />
              <span className="hidden sm:inline">Restore</span>
            </Button>
            <input ref={fileInputRef} type="file" accept="application/json,.json" className="hidden" onChange={handleImport} />
          </div>
        </Row>
        {importMessage && (
          <p role="status" className={`px-5 py-2.5 text-[13px] ${importMessage.ok ? 'text-emerald-700' : 'text-rose-700'}`}>
            {importMessage.text}
          </p>
        )}
        <div className="px-4 sm:px-5 py-3.5">
          {!confirmReset ? (
            <button type="button" onClick={() => setConfirmReset(true)} className="inline-flex items-center gap-2 text-[15px] font-medium text-rose-700">
              <Trash2 className="w-4 h-4" /> Reset all progress
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[14px] text-rose-800 mr-1">
                {cloudConfigured ? 'Delete all progress here and in your account?' : 'Delete all progress on this device?'}
              </span>
              <Button
                variant="danger"
                className="!bg-rose-600 !text-white !border-rose-600 !h-9"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
              >
                Yes, reset
              </Button>
              <Button variant="ghost" className="!h-9" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Group>

      <Group title="About">
        <Row
          label="Install the app"
          hint={installed ? 'Installed. You are using the home-screen app.' : 'Add HSK Pocket to your home screen so it opens like a real app.'}
        >
          {!installed && (
            <Button variant="secondary" onClick={resetInstallAnswer} className="!h-9 !px-3">
              <Download className="w-4 h-4" /> Install
            </Button>
          )}
        </Row>
        <Row label="Feedback" hint={`WeChat: ${FEEDBACK_WECHAT}`}>
          <Button variant="secondary" onClick={copyWechat} aria-label="Copy WeChat ID" className="!h-9 !px-3">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </Row>
        <p className="px-4 sm:px-5 py-3.5 text-[12.5px] text-slate-500 leading-relaxed">
          Word lists follow the HSK 3.0 syllabus (2025): 300, 200, 500 and 1,000 new words for levels 1 to 4.
        </p>
      </Group>
    </div>
  );
};
