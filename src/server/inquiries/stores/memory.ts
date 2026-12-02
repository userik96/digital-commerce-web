import type { KeyValueStore } from './types';

/**
 * Per-process store for local development and previews. NOT distributed: on serverless each
 * instance has its own copy, so production must use the Upstash REST store (see runbook).
 */
export function createMemoryStore(now: () => number = Date.now): KeyValueStore {
  const data = new Map<string, { value: string; expires: number }>();
  const live = (key: string) => {
    const e = data.get(key);
    if (e && e.expires <= now()) data.delete(key);
    return data.get(key) ?? null;
  };
  return {
    async increment(key, ttl) {
      const e = live(key);
      const next = (e ? Number(e.value) : 0) + 1;
      data.set(key, { value: String(next), expires: e ? e.expires : now() + ttl * 1000 });
      return next;
    },
    async setIfAbsent(key, value, ttl) {
      if (live(key)) return false;
      data.set(key, { value, expires: now() + ttl * 1000 });
      return true;
    },
    async set(key, value, ttl) {
      data.set(key, { value, expires: now() + ttl * 1000 });
    },
    async get(key) {
      return live(key)?.value ?? null;
    },
    async delete(key) {
      data.delete(key);
    },
  };
}
