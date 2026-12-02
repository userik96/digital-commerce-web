import { afterEach, describe, expect, it, vi } from 'vitest';
import manifest from '../../public/media/hero/v1/manifest.json';
import { createFrameCache } from '@/features/hero/sequence/frameCache';
import { backingSize, chapterAt, coverRect, frameForProgress } from '@/features/hero/sequence/geometry';

describe('hero geometry (spec §7.5)', () => {
  it('maps progress to frames safely', () => {
    expect(frameForProgress(0, 112)).toBe(0);
    expect(frameForProgress(1, 112)).toBe(111);
    expect(frameForProgress(0.5, 112)).toBe(56);
    expect(frameForProgress(-3, 112)).toBe(0);
    expect(frameForProgress(9, 112)).toBe(111);
    expect(frameForProgress(Number.NaN, 112)).toBe(0);
    expect(frameForProgress(0.7, 0)).toBe(0);
  });

  it('cover-fits with a focal point', () => {
    expect(coverRect(1600, 900, 800, 900, 0.5, 0.5)).toEqual({ x: -400, y: 0, w: 1600, h: 900 });
    expect(coverRect(1600, 900, 800, 900, 0.6, 0.5).x).toBeCloseTo(-480);
  });

  it('caps DPR at 1.5 and the backing width', () => {
    expect(backingSize(1000, 500, 3)).toEqual({ w: 1500, h: 750 });
    expect(backingSize(2000, 1000, 2)).toEqual({ w: 2400, h: 1200 });
  });

  it('resolves chapters across the whole sequence', () => {
    expect(chapterAt(manifest.chapters, 0)?.id).toBe('storefront');
    expect(chapterAt(manifest.chapters, 111)?.id).toBe('unified-commerce');
  });
});

describe('hero manifest (spec §7.4)', () => {
  it('has contiguous zero-based frames and matching total bytes', () => {
    const v = manifest.variants[0]!;
    expect(v.frames.map((f) => f.index)).toEqual(v.frames.map((_, i) => i));
    expect(v.frames.reduce((n, f) => n + f.bytes, 0)).toBe(v.totalBytes);
    const ch = manifest.chapters;
    expect(ch[0]!.from).toBe(0);
    expect(ch.at(-1)!.to).toBe(v.frames.length - 1);
    for (let i = 1; i < ch.length; i++) expect(ch[i]!.from).toBe(ch[i - 1]!.to + 1);
  });
});

describe('frame cache (spec §7.6)', () => {
  const frames = Array.from({ length: 112 }, (_, index) => ({ index, src: `/f/${index}.webp` }));
  const fakeBitmap = () => ({ width: 1600, height: 900, close: vi.fn() }) as unknown as ImageBitmap;
  afterEach(() => vi.unstubAllGlobals());

  const flush = async () => { for (let i = 0; i < 50; i++) await Promise.resolve(); };

  it('never exceeds 4 concurrent requests or 12 decoded frames', async () => {
    let active = 0;
    let peak = 0;
    vi.stubGlobal('fetch', vi.fn(async () => {
      active++; peak = Math.max(peak, active);
      await Promise.resolve();
      active--;
      return new Response('x');
    }));
    const cache = createFrameCache({ frames, onFrame: () => {}, onFatal: () => {}, decode: async () => fakeBitmap() });
    cache.start();
    for (const t of [0, 10, 60, 100, 111, 30]) { cache.setTarget(t); await flush(); }
    await flush();
    expect(peak).toBeLessThanOrEqual(4);
    expect(cache.stats().decoded).toBeLessThanOrEqual(12);
    expect(cache.nearest(30)).not.toBeNull();
    cache.dispose();
  });

  it('falls back to poster mode when the first frame fails twice', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('nope', { status: 500 })));
    const onFatal = vi.fn();
    const cache = createFrameCache({ frames, onFrame: () => {}, onFatal, decode: async () => fakeBitmap() });
    cache.start();
    for (let i = 0; i < 5; i++) { cache.setTarget(0); await flush(); }
    expect(onFatal).toHaveBeenCalledTimes(1);
    cache.dispose();
  });
});
