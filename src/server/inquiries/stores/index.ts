import 'server-only';
import { createMemoryStore } from './memory';
import { createUpstashStore } from './upstash';
import type { KeyValueStore } from './types';

let store: KeyValueStore | null = null;

/** Distributed store when configured; otherwise a per-instance memory store (dev/preview). */
export function getStore(): KeyValueStore {
  if (store) return store;
  const url = process.env.RATE_LIMIT_STORE_URL;
  const token = process.env.RATE_LIMIT_STORE_TOKEN;
  store = url && token ? createUpstashStore(url, token) : createMemoryStore();
  return store;
}

export type { KeyValueStore };
