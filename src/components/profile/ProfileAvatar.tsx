import React, { useSyncExternalStore } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { FrameId } from '../../utils/awards';
import { getLocalAvatar, subscribeAvatar } from '../../utils/avatar';

/** The learner's photo from this device (updates everywhere when it changes). */
export function useAvatar(): string | null {
  return useSyncExternalStore(subscribeAvatar, () => getLocalAvatar()?.dataUrl ?? null);
}

interface FrameStyle {
  /** Ring colours (a conic gradient reads like light moving over metal or stone). */
  ring: string;
  /** Thin band between ring and photo. */
  gap?: string;
  /** Slowly turning sheen, for the precious metals. */
  sheen?: boolean;
  /** Soft glow under the frame. */
  glow?: string;
}

export const FRAME_STYLES: Record<Exclude<FrameId, 'none'>, FrameStyle> = {
  ink: {
    ring: 'conic-gradient(from 210deg, #1c1917, #57534e, #1c1917, #8a817a, #1c1917)'
  },
  jade: {
    ring: 'conic-gradient(from 200deg, #1d5a42, #6fbf98, #dff3e8, #3f8f6b, #1d5a42, #a8dcc1, #1d5a42)',
    glow: '0 8px 22px -10px rgb(40 120 85 / 0.55)'
  },
  cinnabar: {
    ring: 'conic-gradient(from 200deg, #6e1d10, #c4553a, #f09878, #a8452c, #6e1d10, #d9735a, #6e1d10)',
    glow: '0 8px 22px -10px rgb(160 55 30 / 0.6)'
  },
  bronze: {
    ring: 'conic-gradient(from 200deg, #4f321a, #b07a48, #f3cfa2, #8a5a30, #4f321a, #c99566, #4f321a)',
    glow: '0 8px 22px -10px rgb(140 90 40 / 0.55)'
  },
  gold: {
    ring: 'conic-gradient(from 200deg, #7a5a14, #e5c260, #fff4c8, #c19a32, #7a5a14, #f1d684, #7a5a14)',
    sheen: true,
    glow: '0 10px 26px -10px rgb(200 150 40 / 0.65)'
  },
  imperial: {
    ring: 'conic-gradient(from 200deg, #7a5a14, #e5c260, #fff4c8, #c19a32, #7a5a14, #f1d684, #7a5a14)',
    gap: 'linear-gradient(135deg, #5b2f78, #2c1340)',
    sheen: true,
    glow: '0 10px 28px -8px rgb(110 50 150 / 0.6)'
  }
};

/**
 * Round profile picture with the learner's earned frame.
 * Without a photo it shows the first letter of their name on the brand red.
 */
export const ProfileAvatar: React.FC<{
  size: number;
  frame: FrameId;
  name?: string;
  /** Override the stored photo (e.g. to preview frames). */
  photo?: string | null;
  className?: string;
}> = ({ size, frame, name, photo, className = '' }) => {
  const stored = useAvatar();
  const src = photo === undefined ? stored : photo;
  const reduceMotion = useReducedMotion();
  const style = frame === 'none' ? null : FRAME_STYLES[frame];
  const ring = style ? Math.max(2.5, Math.round(size * 0.065 * 2) / 2) : 0;
  const gap = style ? Math.max(1.5, Math.round(size * 0.028 * 2) / 2) : 0;
  const letter = (name || '').trim().slice(0, 1).toUpperCase() || '学';

  return (
    <span
      className={`relative inline-block shrink-0 rounded-full ${className}`}
      style={{ width: size, height: size, boxShadow: style?.glow }}
    >
      {style && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 rounded-full"
          style={{ background: style.ring }}
          animate={style.sheen && !reduceMotion ? { rotate: 360 } : undefined}
          transition={style.sheen ? { duration: 14, ease: 'linear', repeat: Infinity } : undefined}
        />
      )}
      {style && <span aria-hidden="true" className="absolute inset-0 rounded-full frame-bevel" />}
      {style && (
        <span
          aria-hidden="true"
          className="absolute rounded-full bg-[var(--surface-solid)] frame-inner"
          style={{ inset: ring, background: style.gap }}
        />
      )}
      <span
        className={`absolute rounded-full overflow-hidden flex items-center justify-center ${
          style ? '' : 'ring-1 ring-black/5'
        } ${src ? 'bg-slate-100' : 'bg-gradient-to-br from-[#d4613f] to-[#982f1f] text-[#fff]'}`}
        style={{ inset: ring + gap }}
      >
        {src ? (
          <img src={src} alt="" className="w-full h-full object-cover" draggable={false} />
        ) : (
          <span className="font-extrabold leading-none" style={{ fontSize: Math.round((size - 2 * (ring + gap)) * 0.42) }}>
            {letter}
          </span>
        )}
      </span>
    </span>
  );
};
