/** Pure helpers for the hero canvas (unit tested). */

/** Spec §7.5: p ∈ [0,1] → frame index; safe for 0/1-frame sequences and NaN. */
export function frameForProgress(progress: number, frameCount: number): number {
  if (frameCount <= 1 || !Number.isFinite(progress)) return 0;
  const p = Math.min(1, Math.max(0, progress));
  return Math.round(p * (frameCount - 1));
}

/** Cover-fit source into destination with a focal point (0–1), like object-fit: cover + object-position. */
export function coverRect(srcW: number, srcH: number, dstW: number, dstH: number, focalX = 0.5, focalY = 0.5) {
  const scale = Math.max(dstW / srcW, dstH / srcH);
  const w = srcW * scale;
  const h = srcH * scale;
  return { x: (dstW - w) * focalX, y: (dstH - h) * focalY, w, h };
}

/** Backing-store size: CSS size × DPR capped at `maxDpr`, then limited to `maxWidth` pixels wide. */
export function backingSize(cssW: number, cssH: number, dpr: number, maxDpr = 1.5, maxWidth = 2400) {
  const ratio = Math.min(dpr || 1, maxDpr);
  let w = Math.max(1, Math.round(cssW * ratio));
  let h = Math.max(1, Math.round(cssH * ratio));
  if (w > maxWidth) {
    h = Math.round((h * maxWidth) / w);
    w = maxWidth;
  }
  return { w, h };
}

export type Chapter = { id: string; from: number; to: number };
export const chapterAt = (chapters: readonly Chapter[], frame: number) => chapters.find((c) => frame >= c.from && frame <= c.to) ?? chapters[chapters.length - 1] ?? null;
