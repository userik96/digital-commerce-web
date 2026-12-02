/** Minimal key-value contract the inquiry pipeline needs (rate limits + idempotency). */
export interface KeyValueStore {
  /** Increment a counter and set its TTL on first use; returns the new value. */
  increment(key: string, ttlSeconds: number): Promise<number>;
  /** Set only if absent. Returns true when the key was created. */
  setIfAbsent(key: string, value: string, ttlSeconds: number): Promise<boolean>;
  set(key: string, value: string, ttlSeconds: number): Promise<void>;
  get(key: string): Promise<string | null>;
  delete(key: string): Promise<void>;
}
