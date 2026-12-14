import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Link2, Share2 } from 'lucide-react';
import { Card } from '../ui';

/** The address friends should open: this site's home page. */
function appUrl(): string {
  return `${window.location.origin}/`;
}

/**
 * Invite friends: a QR code they can scan with WeChat or the phone camera,
 * plus Share and Copy link buttons. The QR code is made on the device, so it
 * needs no outside service.
 */
export const ShareCard: React.FC = () => {
  const [svg, setSvg] = useState('');
  const [copied, setCopied] = useState(false);
  const url = appUrl();

  useEffect(() => {
    QRCode.toString(url, { type: 'svg', margin: 0, errorCorrectionLevel: 'M', color: { dark: '#1d1a17', light: '#ffffff' } })
      .then(setSvg)
      .catch(() => setSvg(''));
  }, [url]);

  const copy = () => {
    navigator.clipboard?.writeText(url).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'HSK Pocket', text: 'Learn the HSK words with me, a few minutes a day.', url });
        return;
      } catch {
        /* closed by the user */
      }
    }
    copy();
  };

  return (
    <Card className="p-5 sm:p-6 overflow-hidden relative">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5">
        <div className="relative self-center sm:self-auto shrink-0">
          <div className="w-40 h-40 p-3 rounded-[22px] bg-[#fff] shadow-[0_10px_30px_-12px_rgb(60_30_10/0.35)] border border-[#efe7dc]">
            {svg ? (
              <div className="w-full h-full [&>svg]:w-full [&>svg]:h-full" dangerouslySetInnerHTML={{ __html: svg }} />
            ) : (
              <div className="w-full h-full rounded-xl bg-[#f3f1ed]" />
            )}
          </div>
          <img src="/icon.svg" alt="" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-[9px] ring-4 ring-[#fff]" />
        </div>
        <div className="min-w-0">
          <h2 className="text-[18px] font-extrabold tracking-tight text-slate-900">Study with friends</h2>
          <p className="text-[14px] text-slate-600 mt-1 leading-relaxed">
            Friends can scan this code with WeChat or their phone camera to open HSK Pocket. Learning together makes it easier
            to keep your streak.
          </p>
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              type="button"
              onClick={share}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold active:scale-[0.98] transition"
            >
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-2xl surface text-slate-800 text-sm font-semibold active:scale-[0.98] transition"
            >
              {copied ? <Check className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
};
