import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Camera, ImagePlus, Trash2 } from 'lucide-react';
import { AppSettings } from '../../types';
import { FrameId } from '../../utils/awards';
import { clearLocalAvatar, loadImage, setLocalAvatar } from '../../utils/avatar';
import { PhotoEditor } from './PhotoEditor';
import { ProfileAvatar, useAvatar } from './ProfileAvatar';

/** The avatar on the Me screen: tap to add, change or remove the profile photo. */
export const ProfilePhotoButton: React.FC<{
  size: number;
  frame: FrameId;
  name?: string;
  onUpdateSettings: (s: Partial<AppSettings>) => void;
}> = ({ size, frame, name, onUpdateSettings }) => {
  const photo = useAvatar();
  const fileRef = useRef<HTMLInputElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!menu) return;
    const close = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setMenu(false);
    };
    window.addEventListener('pointerdown', close);
    return () => window.removeEventListener('pointerdown', close);
  }, [menu]);

  const pick = () => {
    setMenu(false);
    setError(null);
    fileRef.current?.click();
  };

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 25 * 1024 * 1024) {
      setError('This photo is very large. Choose one under 25 MB.');
      return;
    }
    try {
      setImage(await loadImage(file));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open this photo.');
    }
  };

  const save = (dataUrl: string) => {
    const updatedAt = new Date().toISOString();
    try {
      setLocalAvatar(dataUrl, updatedAt, { pending: true });
      onUpdateSettings({ avatar: { updatedAt } });
      setImage(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save this photo.');
      setImage(null);
    }
  };

  const remove = () => {
    const updatedAt = new Date().toISOString();
    clearLocalAvatar({ pending: true, updatedAt });
    onUpdateSettings({ avatar: { updatedAt, removed: true } });
    setMenu(false);
  };

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => (photo ? setMenu((m) => !m) : pick())}
        aria-label={photo ? 'Change or remove your photo' : 'Add a profile photo'}
        aria-haspopup={photo ? 'menu' : undefined}
        aria-expanded={photo ? menu : undefined}
        className="relative block rounded-full group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-600"
      >
        <ProfileAvatar size={size} frame={frame} name={name} />
        <span className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[var(--surface-solid)] shadow-[0_2px_8px_rgb(0_0_0/0.15)] flex items-center justify-center text-slate-700 group-hover:text-indigo-600 transition-colors">
          <Camera className="w-[14px] h-[14px]" />
        </span>
      </button>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onFile} />

      <AnimatePresence>
        {menu && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute left-0 top-full mt-2 z-30 w-48 rounded-2xl bg-[var(--surface-solid)] border border-[var(--card-border)] shadow-xl p-1.5"
          >
            <button type="button" role="menuitem" onClick={pick} className="w-full h-10 px-3 rounded-xl flex items-center gap-2.5 text-[14px] font-medium text-slate-800 hover:bg-slate-100">
              <ImagePlus className="w-4 h-4 text-slate-500" /> Change photo
            </button>
            <button type="button" role="menuitem" onClick={remove} className="w-full h-10 px-3 rounded-xl flex items-center gap-2.5 text-[14px] font-medium text-rose-700 hover:bg-rose-50">
              <Trash2 className="w-4 h-4" /> Remove photo
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p role="alert" className="absolute left-0 top-full mt-2 w-60 text-[12.5px] text-rose-700 z-20">
          {error}
        </p>
      )}
      {image && createPortal(<PhotoEditor image={image} onCancel={() => setImage(null)} onSave={save} />, document.body)}
    </div>
  );
};
