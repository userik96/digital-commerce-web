/**
 * Bounded, priority-driven frame loader for the hero sequence (spec §7.6).
 * - Never decodes the whole sequence: at most `capacity` ImageBitmaps live at once (default 12).
 * - Fetches anchors (first, ¼, ½, ¾, last) plus frames around the current target, ≤4 at a time.
 * - Obsolete requests are aborted when the target jumps; evicted bitmaps are closed.
 * - Two failures for a frame stop retries for this visit; too many failures => `onFatal`.
 * No React here: the component drives it through refs.
 */
export type FrameSource = { index: number; src: string };

type Options = {
  frames: readonly FrameSource[];
  capacity?: number;
  concurrency?: number;
  /** Called when a frame finishes decoding (draw scheduler decides whether to redraw). */
  onFrame: (index: number) => void;
  /** Called once when the sequence should be abandoned (poster mode). */
  onFatal: (reason: string) => void;
  decode?: (blob: Blob) => Promise<ImageBitmap>;
};

const NEIGHBOURHOOD = 3;
const MAX_FAILED_FRAMES = 6;

export function createFrameCache({ frames, capacity = 12, concurrency = 4, onFrame, onFatal, decode = (b) => createImageBitmap(b) }: Options) {
  const count = frames.length;
  const last = count - 1;
  const anchors = [...new Set([0, Math.round(last * 0.25), Math.round(last * 0.5), Math.round(last * 0.75), last])];
  const bitmaps = new Map<number, ImageBitmap>();
  const inflight = new Map<number, AbortController>();
  const failures = new Map<number, number>();
  let target = 0;
  let disposed = false;
  let fatal = false;

  const clamp = (i: number) => Math.min(last, Math.max(0, i));

  /** Desired frames in priority order: target, neighbours, then anchors nearest the target. */
  function wanted(): number[] {
    const list = [target];
    for (let d = 1; d <= NEIGHBOURHOOD; d++) list.push(clamp(target + d), clamp(target - d));
    list.push(...[...anchors].sort((a, b) => Math.abs(a - target) - Math.abs(b - target)));
    return [...new Set(list)].filter((i) => (failures.get(i) ?? 0) < 2).slice(0, capacity);
  }

  function evict(keep: Set<number>) {
    while (bitmaps.size > capacity) {
      let victim = -1;
      let distance = -1;
      for (const i of bitmaps.keys()) {
        if (keep.has(i)) continue;
        // Farthest frame from the current target goes first (wanted anchors are in `keep`).
        const d = Math.abs(i - target);
        if (d > distance) { distance = d; victim = i; }
      }
      if (victim < 0) break;
      bitmaps.get(victim)?.close?.();
      bitmaps.delete(victim);
    }
  }

  async function load(index: number) {
    const ctrl = new AbortController();
    inflight.set(index, ctrl);
    try {
      const res = await fetch(frames[index]!.src, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`http_${res.status}`);
      const bitmap = await decode(await res.blob());
      if (disposed) { bitmap.close?.(); return; }
      bitmaps.set(index, bitmap);
      onFrame(index);
    } catch (err) {
      if ((err as Error)?.name === 'AbortError' || disposed) return;
      failures.set(index, (failures.get(index) ?? 0) + 1);
      const failedFrames = [...failures.values()].filter((n) => n >= 2).length;
      if (!fatal && (failedFrames >= MAX_FAILED_FRAMES || (index === 0 && (failures.get(0) ?? 0) >= 2))) {
        fatal = true;
        onFatal(`frame_load_failed:${failedFrames}`);
      }
    } finally {
      inflight.delete(index);
      if (!disposed && !fatal) pump();
    }
  }

  function pump() {
    const want = wanted();
    const keep = new Set(want);
    for (const [i, ctrl] of inflight) if (!keep.has(i)) ctrl.abort(); // fast jump: drop obsolete
    for (const i of want) {
      if (inflight.size >= concurrency) break;
      if (!bitmaps.has(i) && !inflight.has(i)) void load(i);
    }
    evict(keep);
  }

  return {
    anchors,
    setTarget(i: number) {
      if (disposed || fatal) return;
      const next = clamp(i);
      if (next === target && bitmaps.has(next)) return;
      target = next;
      pump();
    },
    /** Nearest decoded frame to `i` (never a blank frame), or null if none yet. */
    nearest(i: number): { index: number; bitmap: ImageBitmap } | null {
      for (let d = 0; d <= last; d++) {
        for (const j of d === 0 ? [i] : [i - d, i + d]) {
          const b = bitmaps.get(j);
          if (b) return { index: j, bitmap: b };
        }
      }
      return null;
    },
    start() { pump(); },
    dispose() {
      disposed = true;
      for (const ctrl of inflight.values()) ctrl.abort();
      for (const b of bitmaps.values()) b.close?.();
      bitmaps.clear();
      inflight.clear();
    },
    /** For tests/diagnostics. */
    stats: () => ({ decoded: bitmaps.size, inflight: inflight.size, failures: failures.size }),
  };
}

export type FrameCache = ReturnType<typeof createFrameCache>;
