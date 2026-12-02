'use client';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createFrameCache } from './sequence/frameCache';
import { backingSize, chapterAt, coverRect, frameForProgress, type Chapter } from './sequence/geometry';
import styles from './Hero.module.css';

type Manifest = {
  schemaVersion: 1;
  variants: { id: 'desktop' | 'mobile'; width: number; height: number; frames: { index: number; src: string }[] }[];
  chapters: Chapter[];
};

const DESKTOP_QUERY = '(min-width: 64rem)';
const FOCAL_X = 0.6; // matches the poster's object-position (Hero.module.css)

function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
}
const isDesktop = () => window.matchMedia(DESKTOP_QUERY).matches;
const saveData = () => Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

/**
 * Canvas scroll-scrub enhancement for the hero (spec §7.3–7.7). Mounted inside the static hero;
 * does nothing unless: desktop ≥64rem, motion allowed (OS + site toggle), no Save-Data, canvas
 * available and the manifest loads. The poster stays underneath until a frame has been drawn.
 * Scroll → frame mapping comes from GSAP ScrollTrigger (loaded on demand); React never
 * re-renders per scroll tick — refs + one rAF draw scheduler.
 */
export function HeroSequence({ manifestUrl, chapterLabels }: { manifestUrl: string; chapterLabels: Record<string, string> }) {
  const reduced = useReducedMotion();
  const desktop = useSyncExternalStore(subscribeDesktop, isDesktop, () => false);
  const enabled = desktop && !reduced;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest('section');
    if (!enabled || !canvas || !section || saveData()) return;
    const ctx2d = canvas.getContext('2d', { alpha: false });
    if (!ctx2d) return;

    let disposed = false;
    let raf = 0;
    let target = 0;
    let drawn = -1;
    let sizeDirty = true;
    let revertScroll: (() => void) | null = null;
    let cache: ReturnType<typeof createFrameCache> | null = null;
    let chapters: Chapter[] = [];
    let frameCount = 0;
    const abort = new AbortController();

    const fallback = (reason: string) => {
      if (disposed) return;
      console.info(`[hero] poster mode: ${reason}`); // non-identifying diagnostic
      teardown();
    };

    const draw = () => {
      raf = 0;
      if (!cache || document.hidden) return;
      const hit = cache.nearest(target);
      if (!hit) return;
      if (sizeDirty) {
        const r = canvas.getBoundingClientRect();
        const { w, h } = backingSize(r.width, r.height, window.devicePixelRatio);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        sizeDirty = false;
        drawn = -1;
      }
      if (hit.index === drawn) return;
      const rect = coverRect(hit.bitmap.width, hit.bitmap.height, canvas.width, canvas.height, FOCAL_X, 0.5);
      ctx2d.drawImage(hit.bitmap, rect.x, rect.y, rect.w, rect.h);
      drawn = hit.index;
      if (canvas.dataset.ready !== 'true') canvas.dataset.ready = 'true'; // poster hidden only now
    };
    const schedule = () => { if (!raf && !disposed) raf = requestAnimationFrame(draw); };

    const updateChapter = (frame: number) => {
      const el = chapterRef.current;
      const c = chapterAt(chapters, frame);
      if (!el || !c || el.dataset.chapter === c.id) return;
      el.dataset.chapter = c.id;
      for (const child of el.children) (child as HTMLElement).toggleAttribute('data-active', (child as HTMLElement).dataset.id === c.id);
    };

    const ro = new ResizeObserver(() => { sizeDirty = true; schedule(); });

    function teardown() {
      disposed = true;
      abort.abort();
      cancelAnimationFrame(raf);
      ro.disconnect();
      revertScroll?.();
      cache?.dispose();
      delete canvas!.dataset.ready;
      delete section!.dataset.sequence;
    }

    (async () => {
      try {
        const res = await fetch(manifestUrl, { signal: abort.signal });
        if (!res.ok) throw new Error(`manifest_${res.status}`);
        const manifest = (await res.json()) as Manifest;
        const variant = manifest.variants.find((v) => v.id === 'desktop');
        if (manifest.schemaVersion !== 1 || !variant || variant.frames.length < 2) throw new Error('manifest_invalid');
        if (disposed) return;
        frameCount = variant.frames.length;
        chapters = manifest.chapters;

        cache = createFrameCache({ frames: variant.frames, onFrame: schedule, onFatal: fallback });
        section.dataset.sequence = 'on'; // CSS: tall wrapper + sticky stage + skip link
        ro.observe(canvas);
        cache.start();

        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) * 16 || 80;
        const ctx = gsap.context(() => {
          ScrollTrigger.create({
            trigger: section,
            start: `top ${header}px`,
            end: 'bottom bottom',
            onUpdate: (self) => {
              target = frameForProgress(self.progress, frameCount);
              cache?.setTarget(target);
              updateChapter(target);
              schedule();
            },
          });
        });
        revertScroll = () => ctx.revert();
        await document.fonts?.ready;
        if (!disposed) ScrollTrigger.refresh();
      } catch (err) {
        if ((err as Error)?.name !== 'AbortError') fallback((err as Error)?.message ?? 'init_failed');
      }
    })();

    const onVisibility = () => { if (!document.hidden) { drawn = -1; schedule(); } };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      teardown();
    };
  }, [enabled, manifestUrl]);

  return (
    <>
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      {enabled ? (
        <div ref={chapterRef} className={styles.chapters} aria-hidden="true" data-chapter="storefront">
          {Object.entries(chapterLabels).map(([id, label], i) => (
            <span key={id} data-id={id} data-active={i === 0 || undefined} className={styles.chapter}>
              <span className={styles.chapterIndex}>{String(i + 1).padStart(2, '0')}</span>
              {label}
            </span>
          ))}
        </div>
      ) : null}
    </>
  );
}
