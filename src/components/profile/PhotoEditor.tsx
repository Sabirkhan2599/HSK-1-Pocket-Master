import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Minus, Plus, X } from 'lucide-react';
import { CropPosition, cropRect, releaseImage, renderAvatar } from '../../utils/avatar';
import { Button } from '../ui';

const VIEW = 248;

/** Position and zoom a newly chosen photo inside the circle, then save it. */
export const PhotoEditor: React.FC<{
  image: HTMLImageElement;
  onCancel: () => void;
  onSave: (dataUrl: string) => void;
}> = ({ image, onCancel, onSave }) => {
  const [crop, setCrop] = useState<CropPosition>({ zoom: 1, x: 0, y: 0 });
  const [error, setError] = useState<string | null>(null);
  const drag = useRef<{ px: number; py: number; start: CropPosition } | null>(null);

  const w = image.naturalWidth;
  const h = image.naturalHeight;
  const { sx, sy, side } = cropRect(w, h, crop);
  const scale = VIEW / side;

  useEffect(() => () => releaseImage(image), [image]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onCancel]);

  const clamp = (v: number) => Math.max(-1, Math.min(1, v));

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    drag.current = { px: e.clientX, py: e.clientY, start: crop };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const s = cropRect(w, h, d.start);
    const sc = VIEW / s.side;
    const maxX = (w - s.side) / 2;
    const maxY = (h - s.side) / 2;
    // Moving the finger right shows more of the left side of the photo.
    setCrop({
      ...d.start,
      x: maxX > 0 ? clamp(d.start.x - (e.clientX - d.px) / sc / maxX) : 0,
      y: maxY > 0 ? clamp(d.start.y - (e.clientY - d.py) / sc / maxY) : 0
    });
  };
  const endDrag = () => (drag.current = null);

  const setZoom = (zoom: number) => setCrop((c) => ({ ...c, zoom: Math.max(1, Math.min(3, zoom)) }));

  const save = () => {
    try {
      onSave(renderAvatar(image, crop));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not save this photo.');
    }
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6" role="dialog" aria-modal="true" aria-label="Adjust your photo">
      <motion.div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onCancel}
      />
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="relative w-full sm:max-w-[380px] rounded-t-[28px] sm:rounded-[28px] bg-[var(--surface-solid)] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl"
      >
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-[17px] font-bold tracking-tight text-slate-900">Your photo</h2>
          <button type="button" onClick={onCancel} aria-label="Close" className="w-9 h-9 -mr-2 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[13px] text-slate-500 mb-5">Drag to position, then zoom to fit your face.</p>

        <div
          className="relative mx-auto rounded-full overflow-hidden touch-none cursor-grab active:cursor-grabbing select-none bg-slate-100 ring-1 ring-black/5"
          style={{ width: VIEW, height: VIEW }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onWheel={(e) => setZoom(crop.zoom - e.deltaY * 0.002)}
        >
          <img
            src={image.src}
            alt=""
            draggable={false}
            className="absolute max-w-none pointer-events-none"
            style={{ width: w * scale, height: h * scale, left: -sx * scale, top: -sy * scale }}
          />
        </div>

        <div className="flex items-center gap-3 mt-5">
          <button type="button" aria-label="Zoom out" onClick={() => setZoom(crop.zoom - 0.25)} className="w-9 h-9 rounded-full surface flex items-center justify-center text-slate-600">
            <Minus className="w-4 h-4" />
          </button>
          <input
            type="range"
            min={1}
            max={3}
            step={0.01}
            value={crop.zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom"
            className="flex-1 accent-[var(--color-indigo-600)]"
          />
          <button type="button" aria-label="Zoom in" onClick={() => setZoom(crop.zoom + 0.25)} className="w-9 h-9 rounded-full surface flex items-center justify-center text-slate-600">
            <Plus className="w-4 h-4" />
          </button>
        </div>

        {error && (
          <p role="alert" className="text-[13px] text-rose-700 mt-3">
            {error}
          </p>
        )}

        <div className="grid grid-cols-2 gap-2 mt-6">
          <Button variant="secondary" size="lg" onClick={onCancel}>
            Cancel
          </Button>
          <Button size="lg" onClick={save}>
            Save photo
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
