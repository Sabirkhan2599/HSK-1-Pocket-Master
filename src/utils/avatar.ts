// The learner's profile photo.
//
// The photo always lives on the device first (a small JPEG in localStorage, about 20-40 KB), so
// it works without an account and offline. When the learner is signed in, cloud.ts also copies
// it to Supabase Storage so it follows them to their other devices.

const AVATAR_KEY = 'hsk_avatar_v1';
/** Holds the `updatedAt` of a local change that still has to be uploaded (or removed) in the cloud. */
const PENDING_KEY = 'hsk_avatar_pending_v1';

/** Size of the saved photo, in pixels (square). Sharp on 3x phone screens at 96 px. */
export const AVATAR_SIZE = 320;

export interface LocalAvatar {
  dataUrl: string;
  updatedAt: string;
}

let cache: LocalAvatar | null | undefined;
const listeners = new Set<() => void>();

function read(): LocalAvatar | null {
  try {
    const raw = localStorage.getItem(AVATAR_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as Partial<LocalAvatar>;
    return typeof v.dataUrl === 'string' && v.dataUrl.startsWith('data:image/') && typeof v.updatedAt === 'string'
      ? { dataUrl: v.dataUrl, updatedAt: v.updatedAt }
      : null;
  } catch {
    return null;
  }
}

export function getLocalAvatar(): LocalAvatar | null {
  if (cache === undefined) cache = read();
  return cache;
}

export function subscribeAvatar(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function emit() {
  listeners.forEach((l) => l());
}

/** Save a photo on this device. `pending` marks it for upload when the learner is signed in. */
export function setLocalAvatar(dataUrl: string, updatedAt: string, options: { pending: boolean }): void {
  const value: LocalAvatar = { dataUrl, updatedAt };
  try {
    localStorage.setItem(AVATAR_KEY, JSON.stringify(value));
    if (options.pending) localStorage.setItem(PENDING_KEY, updatedAt);
  } catch {
    throw new Error('Your browser’s storage is full, so the photo could not be saved.');
  }
  cache = value;
  emit();
}

/** Remove the photo from this device. With `pending`, also remove it from the cloud at the next sync. */
export function clearLocalAvatar(options: { pending: boolean; updatedAt?: string }): void {
  try {
    localStorage.removeItem(AVATAR_KEY);
    if (options.pending && options.updatedAt) localStorage.setItem(PENDING_KEY, options.updatedAt);
    else localStorage.removeItem(PENDING_KEY);
  } catch {
    // Ignore: nothing else to do.
  }
  cache = null;
  emit();
}

/** The local change waiting for upload, if any (its `updatedAt`). */
export function pendingAvatarChange(): string | null {
  try {
    return localStorage.getItem(PENDING_KEY);
  } catch {
    return null;
  }
}

/** Mark an upload as done, unless the learner changed the photo again meanwhile. */
export function clearPendingAvatar(updatedAt: string): void {
  try {
    if (localStorage.getItem(PENDING_KEY) === updatedAt) localStorage.removeItem(PENDING_KEY);
  } catch {
    // Ignore.
  }
}

/** Free the memory used by a picture from loadImage. */
export function releaseImage(img: HTMLImageElement): void {
  if (img.src.startsWith('blob:')) URL.revokeObjectURL(img.src);
}

// ---------- Turning a chosen picture into a small square JPEG ----------

export function loadImage(file: Blob): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    // The URL stays valid while the photo editor shows the picture; call releaseImage when done.
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('This file isn’t a picture we can open. Try a JPG or PNG photo.'));
    };
    img.src = url;
  });
}

/**
 * Where the square crop sits in the picture.
 * `zoom` 1 shows the largest square that fits; `x` and `y` move the crop from -1 (left/top) to 1 (right/bottom).
 */
export interface CropPosition {
  zoom: number;
  x: number;
  y: number;
}

/** The part of the source picture inside the crop, in source pixels. */
export function cropRect(width: number, height: number, crop: CropPosition) {
  const side = Math.min(width, height) / Math.max(1, crop.zoom);
  const maxX = (width - side) / 2;
  const maxY = (height - side) / 2;
  const cx = width / 2 + crop.x * maxX;
  const cy = height / 2 + crop.y * maxY;
  return { sx: cx - side / 2, sy: cy - side / 2, side };
}

/** Draw the crop into a small square JPEG data URL. */
export function renderAvatar(img: HTMLImageElement, crop: CropPosition, size = AVATAR_SIZE): string {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Your browser could not prepare the photo.');
  // JPEG has no transparency: give see-through PNGs a warm paper background.
  ctx.fillStyle = '#f4efe9';
  ctx.fillRect(0, 0, size, size);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  const { sx, sy, side } = cropRect(img.naturalWidth, img.naturalHeight, crop);
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
  return canvas.toDataURL('image/jpeg', 0.86);
}

export async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
