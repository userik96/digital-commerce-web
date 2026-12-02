import type { KeyValueStore } from './stores/types';

/** Spec §11.2 initial tuning: 5 attempts / 15 minutes / source, plus a global ceiling. */
export const RATE_LIMIT = { windowSeconds: 15 * 60, perSource: 5, global: 60 } as const;

export type RateResult = { ok: true } | { ok: false; retryAfterSeconds: number };

/** Fixed-window counters keyed by a hashed source (never the raw IP) and a global key. */
export async function checkRateLimit(store: KeyValueStore, sourceHash: string, now = Date.now()): Promise<RateResult> {
  const window = Math.floor(now / 1000 / RATE_LIMIT.windowSeconds);
  const retryAfterSeconds = RATE_LIMIT.windowSeconds - (Math.floor(now / 1000) % RATE_LIMIT.windowSeconds);
  const [source, global] = await Promise.all([
    store.increment(`rl:src:${sourceHash}:${window}`, RATE_LIMIT.windowSeconds),
    store.increment(`rl:all:${window}`, RATE_LIMIT.windowSeconds),
  ]);
  if (source > RATE_LIMIT.perSource || global > RATE_LIMIT.global) return { ok: false, retryAfterSeconds };
  return { ok: true };
}
