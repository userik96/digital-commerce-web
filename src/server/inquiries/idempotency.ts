import type { KeyValueStore } from './stores/types';

/** 24-hour idempotency records (spec §11.2): a retried request never sends a second email. */
export const IDEMPOTENCY_TTL_SECONDS = 24 * 60 * 60;
const PENDING = 'pending';

export type Reservation = { state: 'new' } | { state: 'accepted'; inquiryId: string } | { state: 'in-progress' };

export async function reserve(store: KeyValueStore, key: string): Promise<Reservation> {
  if (await store.setIfAbsent(`idem:${key}`, PENDING, IDEMPOTENCY_TTL_SECONDS)) return { state: 'new' };
  const value = await store.get(`idem:${key}`);
  if (value && value !== PENDING) return { state: 'accepted', inquiryId: value };
  return { state: 'in-progress' };
}

export const markAccepted = (store: KeyValueStore, key: string, inquiryId: string) => store.set(`idem:${key}`, inquiryId, IDEMPOTENCY_TTL_SECONDS);
/** Release after a failed delivery so the visitor can retry with the same key. */
export const release = (store: KeyValueStore, key: string) => store.delete(`idem:${key}`);
