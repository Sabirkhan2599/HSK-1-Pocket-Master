import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, Copy, Download, Monitor, Moon, Smartphone, Sun, Target, Trash2, Upload } from 'lucide-react';
import { AppSettings, HSKWord, UserStats, WordProgress } from '../../types';
import { getLevelConfig } from '../../data/hskRegistry';
import { createBackup, restoreBackup } from '../../utils/storage';
import { localDateKey } from '../../utils/date';
import { playSound } from '../../utils/audio';
import { Page, ScreenHeader } from '../shell/AppShell';
import { Button, Card, Choices, Seal, SectionTitle } from '../ui';
import { ShareCard } from './ShareCard';
import { ThemeChoice, useTheme } from '../../utils/theme';
import { AccountCard } from '../AccountCard';
import { cloudConfigured } from '../../utils/cloud';
import { getAllWords, getWordLevel } from '../../data/hskRegistry';
import { activeFrame, activeTitle, measureProgress } from '../../utils/awards';
import { ProfilePhotoButton } from '../profile/ProfilePhotoButton';
import { AwardsCard, openTitlesPicker } from '../profile/AwardsCard';

interface MeScreenProps {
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

export const MeScreen: React.FC<MeScreenProps> = ({
  words,
  progressMap,
  stats,
  settings,
  onUpdateSettings,
  onUpdateStats,
  onResetAllProgress,
  onDataRestored
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [importMessage, setImportMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [theme, setTheme] = useTheme();
  const [nameDraft, setNameDraft] = useState(settings.userName || '');
  // The name can also arrive from the student's account or another device.
  useEffect(() => setNameDraft(settings.userName || ''), [settings.userName]);
  const level = settings.currentLevel || 1;
  const config = getLevelConfig(level);
  const awardMeasure = useMemo(() => measureProgress(getAllWords(), progressMap, stats, getWordLevel), [progressMap, stats]);
  const frame = activeFrame(settings.profileFrame, stats.awards);
  const title = activeTitle(settings.profileTitle, stats.awards);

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
      .sort((a, b) => b.total - a.total);
  }, [words, progressMap]);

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
    <Page>
      <ScreenHeader title="Me" subtitle="Your progress and settings." />

      {/* Profile */}
      <Card className="relative z-20 p-4 sm:p-5 mb-4 flex items-center gap-4">
        <ProfilePhotoButton size={76} frame={frame} name={settings.userName} onUpdateSettings={onUpdateSettings} />
        <div className="flex-1 min-w-0">
          <label htmlFor="me-name" className="block text-[12px] font-semibold text-slate-500">
            Your name
          </label>
          <input
            id="me-name"
            type="text"
            value={nameDraft}
            maxLength={30}
            placeholder="Add your first name"
            autoComplete="given-name"
            onChange={(e) => setNameDraft(e.target.value)}
            onBlur={() => onUpdateSettings({ userName: nameDraft.trim() || undefined })}
            onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
            className="w-full bg-transparent text-[19px] font-extrabold tracking-tight text-slate-900 placeholder:text-slate-400 placeholder:font-semibold outline-none"
          />
          {title && (
            <button
              type="button"
              onClick={openTitlesPicker}
              className="flex items-baseline gap-1.5 mt-0.5 mb-0.5 text-[13px] font-semibold text-[#a07421] text-left"
            >
              <span lang="zh-CN" className="font-bold">{title.hanzi}</span>
              <span>{title.title}</span>
            </button>
          )}
          <p className="text-[12.5px] text-slate-500">
            {config.name} learner{stats.streakDays > 0 ? ` · ${stats.streakDays} day streak` : ''}
          </p>
        </div>
      </Card>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-4 stagger">
        <div className="rounded-[22px] p-4 sm:p-5 surface">
          <Seal size={36}>印</Seal>
          <div className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-slate-900 font-mono mt-3 leading-none">{stats.streakDays}</div>
          <div className="text-[12.5px] sm:text-[13px] text-slate-600 mt-1">day streak</div>
        </div>
        <div className="rounded-[22px] p-4 sm:p-5 bg-[var(--soft-red)]">
          <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-indigo-600 text-white">
            <Target className="w-[18px] h-[18px]" />
          </span>
          <div className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-slate-900 font-mono mt-3 leading-none">{stats.todayReviewedCount}</div>
          <div className="text-[12.5px] sm:text-[13px] text-slate-600 mt-1">cards today</div>
        </div>
        <div className="rounded-[22px] p-4 sm:p-5 bg-[var(--soft-green)]">
          <span className="w-9 h-9 rounded-xl flex items-center justify-center bg-[#2f8a5a] text-white">
            <BookOpen className="w-[18px] h-[18px]" />
          </span>
          <div className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-slate-900 font-mono mt-3 leading-none">
            {counts.mastered + counts.learning + counts.difficult}
          </div>
          <div className="text-[12.5px] sm:text-[13px] text-slate-600 mt-1">words started</div>
        </div>
      </div>

      <div className="mb-8">
        <ShareCard />
      </div>

      {/* Titles and frames */}
      <div id="titles" className="scroll-mt-24">
        <SectionTitle>Titles &amp; frames</SectionTitle>
      </div>
      <AwardsCard measure={awardMeasure} stats={stats} settings={settings} onUpdateSettings={onUpdateSettings} />

      {/* Level progress */}
      <Card className="p-5 sm:p-6 mb-8">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-[17px] font-bold tracking-tight text-slate-900">{config.name} progress</h2>
          <span className="text-[13px] text-slate-500 font-mono">
            {counts.mastered} / {words.length} known well
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          {[
            { label: 'Known well', value: counts.mastered, dot: 'bg-emerald-500', bg: 'bg-[var(--soft-green)]', hint: 'Remembered for 3+ weeks' },
            { label: 'Learning', value: counts.learning, dot: 'bg-indigo-400', bg: 'bg-[var(--soft-red)]', hint: 'In your review schedule' },
            { label: 'Hard', value: counts.difficult, dot: 'bg-rose-400', bg: 'bg-rose-50', hint: 'Forgotten recently' },
            { label: 'Not started', value: counts.fresh, dot: 'bg-slate-300', bg: 'bg-slate-100', hint: 'Waiting in the queue' }
          ].map((s) => (
            <div key={s.label} className={`rounded-2xl p-3.5 ${s.bg}`} title={s.hint}>
              <div className="flex items-center gap-1.5 text-[13px] text-slate-600">
                <span className={`w-2 h-2 rounded-full ${s.dot}`} />
                {s.label}
              </div>
              <div className="text-[22px] font-extrabold text-slate-900 font-mono mt-1">{s.value}</div>
            </div>
          ))}
        </div>

        <h3 className="text-[13px] font-semibold text-slate-500 mb-3">By topic</h3>
        <div className="space-y-3">
          {topics.map((t) => (
            <div key={t.name}>
              <div className="flex items-center justify-between text-[13px] mb-1.5">
                <span className="text-slate-700">{t.name}</span>
                <span className="text-slate-500 font-mono">
                  {t.mastered} / {t.total}
                </span>
              </div>
              <div className="flex h-2 rounded-full overflow-hidden bg-slate-100">
                <div className="bg-emerald-500" style={{ width: `${(t.mastered / t.total) * 100}%` }} />
                <div className="bg-indigo-400" style={{ width: `${(t.learning / t.total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Study settings */}
      <SectionTitle>Daily study</SectionTitle>
      <Card className="p-5 sm:p-6 mb-8 space-y-6">
        <div>
          <div className="text-[15px] font-medium text-slate-900">New words per day</div>
          <p className="text-[13px] text-slate-500 mb-3">How many new words today&apos;s session adds. Ten is a good pace for most people.</p>
          <Choices
            label="New words per day"
            value={settings.newWordsPerDay ?? 10}
            options={[5, 10, 15, 20].map((n) => ({ value: n, label: String(n) }))}
            onChange={(n) => onUpdateSettings({ newWordsPerDay: n })}
          />
        </div>
        <div>
          <div className="text-[15px] font-medium text-slate-900">Daily goal</div>
          <p className="text-[13px] text-slate-500 mb-3">Cards to finish each day to keep your streak feeling good.</p>
          <Choices
            label="Daily goal"
            value={stats.dailyGoal}
            options={[10, 20, 30, 50].map((n) => ({ value: n, label: `${n} cards` }))}
            onChange={(n) => {
              onUpdateStats({ dailyGoal: n });
              onUpdateSettings({ dailyGoalWords: n });
            }}
          />
        </div>
        <div>
          <div className="text-[15px] font-medium text-slate-900">Appearance</div>
          <p className="text-[13px] text-slate-500 mb-3">Auto follows your phone or computer.</p>
          <div role="radiogroup" aria-label="Appearance" className="grid grid-cols-3 gap-2 max-w-sm">
            {(
              [
                { value: 'light', label: 'Light', icon: Sun },
                { value: 'dark', label: 'Dark', icon: Moon },
                { value: 'system', label: 'Auto', icon: Monitor }
              ] as Array<{ value: ThemeChoice; label: string; icon: typeof Sun }>
            ).map((o) => (
              <button
                key={o.value}
                type="button"
                role="radio"
                aria-checked={theme === o.value}
                onClick={() => setTheme(o.value)}
                className={`h-11 rounded-2xl text-[13px] font-semibold flex items-center justify-center gap-2 border transition-colors ${
                  theme === o.value ? 'bg-indigo-600 text-white border-indigo-600' : 'surface text-slate-700'
                }`}
              >
                <o.icon className="w-4 h-4" />
                {o.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[15px] font-medium text-slate-900">Voice speed</div>
          <p className="text-[13px] text-slate-500 mb-3">Uses your device&apos;s built-in Chinese voice.</p>
          <Choices
            label="Voice speed"
            value={settings.audioSpeed}
            options={[
              { value: 0.75, label: 'Slow' },
              { value: 0.9, label: 'Normal' },
              { value: 1.1, label: 'Fast' }
            ]}
            onChange={(v) => onUpdateSettings({ audioSpeed: v })}
          />
        </div>
        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span>
            <span className="block text-[15px] font-medium text-slate-900">Show pinyin</span>
            <span className="block text-[13px] text-slate-500">
              Under Chinese text everywhere. When off, tap &ldquo;Pinyin&rdquo; to peek. You can also switch it at the top of each screen.
            </span>
          </span>
          <input
            type="checkbox"
            checked={settings.showPinyin !== false}
            onChange={(e) => onUpdateSettings({ showPinyin: e.target.checked })}
            className="w-5 h-5 accent-[var(--color-indigo-600)] shrink-0"
          />
        </label>
        <label className="flex items-center justify-between gap-4 cursor-pointer">
          <span>
            <span className="block text-[15px] font-medium text-slate-900">Play audio automatically</span>
            <span className="block text-[13px] text-slate-500">Say each flashcard aloud when it appears.</span>
          </span>
          <input
            type="checkbox"
            checked={settings.autoPlayAudio}
            onChange={(e) => onUpdateSettings({ autoPlayAudio: e.target.checked })}
            className="w-5 h-5 accent-[var(--color-indigo-600)] shrink-0"
          />
        </label>
      </Card>

      {/* Account (only shown when the site has Supabase set up) */}
      {cloudConfigured && <SectionTitle>Account</SectionTitle>}
      <AccountCard />

      {/* Data */}
      <SectionTitle>Your data</SectionTitle>
      <Card className="p-5 sm:p-6 mb-8">
        <p className="text-[14px] text-slate-600 leading-relaxed">
          {cloudConfigured
            ? 'Your progress is always saved on this device first, so the app works offline. With an account it is also copied to the cloud. You can still download a backup file at any time.'
            : 'Your progress is saved only on this device, in this browser. Download a backup now and then, and restore it on a new phone or computer.'}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          <Button variant="secondary" onClick={handleExport}>
            <Download className="w-4 h-4" /> Download backup
          </Button>
          <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-4 h-4" /> Restore backup
          </Button>
          <input ref={fileInputRef} type="file" accept="application/json,.json" className="hidden" onChange={handleImport} />
        </div>
        {importMessage && (
          <p role="status" className={`text-[13px] mt-3 ${importMessage.ok ? 'text-emerald-700' : 'text-rose-700'}`}>
            {importMessage.text}
          </p>
        )}
        <div className="mt-6 pt-5 border-t border-slate-100">
          {!confirmReset ? (
            <Button variant="danger" onClick={() => setConfirmReset(true)}>
              <Trash2 className="w-4 h-4" /> Reset all progress
            </Button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[14px] text-rose-800 mr-1">
                {cloudConfigured ? 'Delete all progress on this device (and in your account, if signed in)?' : 'Delete all progress on this device?'}
              </span>
              <Button
                variant="danger"
                className="!bg-rose-600 !text-white !border-rose-600"
                onClick={() => {
                  onResetAllProgress();
                  setConfirmReset(false);
                }}
              >
                Yes, reset
              </Button>
              <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
      </Card>

      {/* About */}
      <SectionTitle>About</SectionTitle>
      <Card className="divide-y divide-slate-100 mb-4">
        <div className="p-5 sm:p-6 flex gap-4">
          <Smartphone className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
          <div className="text-[14px] text-slate-600 leading-relaxed">
            <span className="font-medium text-slate-900">Use it like an app.</span> On iPhone, tap Share, then &ldquo;Add to Home
            Screen&rdquo;. On Android or a computer, use the browser menu&apos;s &ldquo;Install&rdquo; option. It then opens full
            screen and works offline.
          </div>
        </div>
        <div className="p-5 sm:p-6 flex items-center justify-between gap-4">
          <div className="text-[14px] text-slate-600 leading-relaxed">
            <span className="font-medium text-slate-900">Feedback?</span> Message the maker on WeChat:{' '}
            <span className="font-mono text-slate-900">{FEEDBACK_WECHAT}</span>
          </div>
          <Button variant="secondary" onClick={copyWechat} aria-label="Copy WeChat ID">
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
        <div className="p-5 sm:p-6 text-[13px] text-slate-500 leading-relaxed">
          Word lists follow the HSK 3.0 syllabus (2025): 300, 200, 500 and 1,000 new words for levels 1 to 4. Free to use.
        </div>
      </Card>
    </Page>
  );
};
