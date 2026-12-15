import React, { useState, useSyncExternalStore } from 'react';
import { Cloud, CloudOff, Loader2, LogOut, RefreshCw, UserRound } from 'lucide-react';
import {
  cloudConfigured,
  deleteAccount,
  friendlyAuthError,
  getAccountState,
  PASSWORD_RESET_ENABLED,
  preloadCloud,
  sendPasswordReset,
  setNewPassword,
  signIn,
  signOut,
  signUp,
  subscribeAccount,
  syncNow
} from '../utils/cloud';
import { loadSettings } from '../utils/storage';
import { Button, Card } from './ui';

type Mode = 'signin' | 'signup' | 'forgot';

const inputClass =
  'w-full h-11 px-3.5 rounded-xl border border-[var(--card-border)] bg-[var(--surface-solid)] text-[15px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400';

function timeAgo(iso: string | null): string {
  if (!iso) return '';
  const minutes = Math.round((Date.now() - Date.parse(iso)) / 60000);
  if (minutes < 1) return 'just now';
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return new Date(iso).toLocaleDateString();
}

/** Optional account: sign in to keep progress safe and use it on several devices. */
export const AccountCard: React.FC = () => {
  const account = useSyncExternalStore(subscribeAccount, getAccountState);
  if (!cloudConfigured) return null;
  if (!account.ready) {
    return (
      <Card className="p-5 sm:p-6 mb-8 flex items-center gap-3 text-[14px] text-slate-500">
        <Loader2 className="w-4 h-4 animate-spin" /> Checking your account…
      </Card>
    );
  }
  if (account.recovering) return <NewPasswordForm />;
  return account.email ? <SignedIn /> : <SignInForm />;
};

const SignedIn: React.FC = () => {
  const account = useSyncExternalStore(subscribeAccount, getAccountState);
  const [confirm, setConfirm] = useState<'none' | 'signout' | 'delete'>('none');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const statusLine = (() => {
    switch (account.status) {
      case 'syncing':
        return { icon: <Loader2 className="w-4 h-4 animate-spin" />, text: 'Saving to the cloud…', tone: 'text-slate-500' };
      case 'synced':
        return { icon: <Cloud className="w-4 h-4" />, text: `Saved to the cloud ${timeAgo(account.lastSyncedAt)}`, tone: 'text-emerald-700' };
      case 'offline':
      case 'error':
        return { icon: <CloudOff className="w-4 h-4" />, text: account.message || 'Not synced yet.', tone: 'text-amber-700' };
      default:
        return { icon: <Cloud className="w-4 h-4" />, text: 'Waiting to sync…', tone: 'text-slate-500' };
    }
  })();

  const run = async (action: () => Promise<void>) => {
    setBusy(true);
    setError(null);
    try {
      await action();
      setConfirm('none');
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="p-5 sm:p-6 mb-8">
      <div className="flex items-center gap-3">
        <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#c4553a] to-[#8e3220] text-white shadow-[0_8px_18px_-8px_rgb(168_69_44/0.8)] flex items-center justify-center shrink-0">
          <UserRound className="w-6 h-6" fill="currentColor" strokeWidth={1.5} />
        </span>
        <div className="min-w-0">
          <div className="text-[15px] font-semibold text-slate-900 truncate">{account.name || 'Signed in'}</div>
          <div className="text-[13px] text-slate-500 truncate">{account.email}</div>
        </div>
      </div>
      <p role="status" className={`flex items-start gap-2 text-[13px] mt-4 ${statusLine.tone}`}>
        <span className="mt-0.5 shrink-0">{statusLine.icon}</span>
        {statusLine.text}
      </p>
      <p className="text-[13px] text-slate-500 mt-2 leading-relaxed">
        Sign in with the same email on your phone and computer and your words, streak and settings follow you.
      </p>

      {confirm === 'none' && (
        <div className="flex flex-wrap gap-2 mt-4">
          <Button variant="secondary" onClick={() => void syncNow()} disabled={account.status === 'syncing'}>
            <RefreshCw className="w-4 h-4" /> Sync now
          </Button>
          <Button variant="secondary" onClick={() => setConfirm('signout')}>
            <LogOut className="w-4 h-4" /> Sign out
          </Button>
          <Button variant="ghost" className="!text-rose-700" onClick={() => setConfirm('delete')}>
            Delete account
          </Button>
        </div>
      )}

      {confirm === 'signout' && (
        <div className="mt-4 rounded-2xl bg-slate-50 p-4">
          <p className="text-[14px] text-slate-700 mb-3">
            Your progress is safe in the cloud. Keep a copy on this device too? On a shared or school computer, choose
            &ldquo;Remove from this device&rdquo;.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" disabled={busy} onClick={() => run(() => signOut(false))}>
              Keep on this device
            </Button>
            <Button variant="secondary" disabled={busy} onClick={() => run(() => signOut(true))}>
              Remove from this device
            </Button>
            <Button variant="ghost" disabled={busy} onClick={() => setConfirm('none')}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {confirm === 'delete' && (
        <div className="mt-4 rounded-2xl bg-rose-50 p-4">
          <p className="text-[14px] text-rose-800 mb-3">
            Delete your account and the copy of your progress in the cloud? This can&apos;t be undone. Progress on this
            device stays.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="danger"
              className="!bg-rose-600 !text-white !border-rose-600"
              disabled={busy}
              onClick={() => run(deleteAccount)}
            >
              Yes, delete my account
            </Button>
            <Button variant="ghost" disabled={busy} onClick={() => setConfirm('none')}>
              Cancel
            </Button>
          </div>
        </div>
      )}
      {error && (
        <p role="alert" className="text-[13px] text-rose-700 mt-3">
          {error}
        </p>
      )}
    </Card>
  );
};

const SignInForm: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>('signup');
  // Start with the name the learner already gave the app, if any.
  const [name, setName] = useState(() => loadSettings().userName || '');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (!open) {
    return (
      <Card className="p-5 sm:p-6 mb-8">
        <div className="flex items-start gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#c4553a] to-[#8e3220] text-white shadow-[0_8px_18px_-8px_rgb(168_69_44/0.8)] flex items-center justify-center shrink-0">
            <Cloud className="w-6 h-6" fill="currentColor" strokeWidth={1.5} />
          </span>
          <div>
            <div className="text-[15px] font-semibold text-slate-900">Save your progress to the cloud</div>
            <p className="text-[13px] text-slate-500 mt-1 leading-relaxed">
              Free and optional. Create an account to keep your words and streak safe and use them on your phone
              and computer. The app works the same without one.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <Button
            onClick={() => {
              preloadCloud();
              setMode('signup');
              setOpen(true);
            }}
          >
            Create account
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              preloadCloud();
              setMode('signin');
              setOpen(true);
            }}
          >
            Sign in
          </Button>
        </div>
      </Card>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password should be at least 8 characters.');
        const { needsEmailConfirm } = await signUp(email, password, name);
        if (needsEmailConfirm) setNotice('Almost done: open the link we emailed you, then sign in here.');
      } else if (mode === 'signin') {
        await signIn(email, password);
      } else {
        await sendPasswordReset(email);
        setNotice('If this email has an account, a reset link is on its way. Check your spam folder too.');
      }
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const title = mode === 'signup' ? 'Create your account' : mode === 'signin' ? 'Sign in' : 'Reset your password';

  return (
    <Card className="p-5 sm:p-6 mb-8">
      <h3 className="text-[16px] font-semibold text-slate-900 mb-4">{title}</h3>
      <form onSubmit={submit} className="space-y-3">
        {mode === 'signup' && (
          <label className="block">
            <span className="block text-[13px] text-slate-600 mb-1">Your name (optional)</span>
            <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="nickname" maxLength={40} />
          </label>
        )}
        <label className="block">
          <span className="block text-[13px] text-slate-600 mb-1">Email</span>
          <input
            className={inputClass}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
          />
        </label>
        {mode !== 'forgot' && (
          <label className="block">
            <span className="block text-[13px] text-slate-600 mb-1">Password</span>
            <input
              className={inputClass}
              type="password"
              required
              minLength={mode === 'signup' ? 8 : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              placeholder={mode === 'signup' ? 'At least 8 characters' : ''}
            />
          </label>
        )}
        {error && (
          <p role="alert" className="text-[13px] text-rose-700">
            {error}
          </p>
        )}
        {notice && (
          <p role="status" className="text-[13px] text-emerald-700">
            {notice}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button type="submit" disabled={busy}>
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            {mode === 'signup' ? 'Create account' : mode === 'signin' ? 'Sign in' : 'Send reset link'}
          </Button>
          <Button variant="ghost" onClick={() => setOpen(false)} disabled={busy}>
            Cancel
          </Button>
        </div>
      </form>
      <div className="text-[13px] text-slate-500 mt-4 space-y-1">
        {mode !== 'signin' && (
          <p>
            Already have an account?{' '}
            <button type="button" className="font-semibold text-indigo-600" onClick={() => { setMode('signin'); setError(null); setNotice(null); }}>
              Sign in
            </button>
          </p>
        )}
        {mode !== 'signup' && (
          <p>
            New here?{' '}
            <button type="button" className="font-semibold text-indigo-600" onClick={() => { setMode('signup'); setError(null); setNotice(null); }}>
              Create an account
            </button>
          </p>
        )}
        {mode === 'signin' && PASSWORD_RESET_ENABLED && (
          <p>
            <button type="button" className="font-semibold text-indigo-600" onClick={() => { setMode('forgot'); setError(null); setNotice(null); }}>
              Forgot your password?
            </button>
          </p>
        )}
      </div>
    </Card>
  );
};

const NewPasswordForm: React.FC = () => {
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      if (password.length < 8) throw new Error('Password should be at least 8 characters.');
      await setNewPassword(password);
    } catch (err) {
      setError(friendlyAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="p-5 sm:p-6 mb-8">
      <h3 className="text-[16px] font-semibold text-slate-900 mb-4">Choose a new password</h3>
      <form onSubmit={submit} className="space-y-3">
        <input
          className={inputClass}
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          aria-label="New password"
        />
        {error && (
          <p role="alert" className="text-[13px] text-rose-700">
            {error}
          </p>
        )}
        <Button type="submit" disabled={busy}>
          Save password
        </Button>
      </form>
    </Card>
  );
};
