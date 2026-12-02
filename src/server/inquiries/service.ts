/**
 * Inquiry pipeline (spec §11.2) with injected dependencies so it is unit-testable:
 * parse → honeypot → rate limit → validate → idempotency → deliver.
 * Returns a transport-neutral outcome; the route handler maps it to JSON or HTML.
 */
import { createHash, randomUUID } from 'node:crypto';
import type { InquiryFieldKey } from '@/lib/inquiry-contract';
import type { DeliveryAdapter } from './delivery/types';
import { markAccepted, release, reserve } from './idempotency';
import { checkRateLimit } from './rateLimit';
import { fieldErrors, inquirySchema } from './schema';
import type { KeyValueStore } from './stores/types';

export type Outcome =
  | { kind: 'accepted'; inquiryId: string }
  | { kind: 'invalid'; fields: InquiryFieldKey[] }
  | { kind: 'malformed' }
  | { kind: 'throttled'; retryAfterSeconds: number }
  | { kind: 'unavailable' };

export type Deps = { store: KeyValueStore; delivery: DeliveryAdapter | null; sourceHash: string };

const hash = (s: string) => createHash('sha256').update(s).digest('hex').slice(0, 32);
export const hashSource = (ip: string, salt: string) => hash(`${salt}:${ip}`);

export async function handleInquiry(raw: unknown, deps: Deps): Promise<Outcome> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { kind: 'malformed' };

  // Honeypot: pretend success, deliver nothing (no signal to bots).
  const trap = (raw as Record<string, unknown>).website;
  if (typeof trap === 'string' && trap.trim() !== '') return { kind: 'accepted', inquiryId: randomUUID() };

  let rate;
  try {
    rate = await checkRateLimit(deps.store, deps.sourceHash);
  } catch {
    return { kind: 'unavailable' };
  }
  if (!rate.ok) return { kind: 'throttled', retryAfterSeconds: rate.retryAfterSeconds };

  const parsed = inquirySchema.safeParse(raw);
  if (!parsed.success) {
    const fields = fieldErrors(parsed.error);
    return fields.length ? { kind: 'invalid', fields } : { kind: 'malformed' };
  }
  const inquiry = parsed.data;
  if (!deps.delivery) return { kind: 'unavailable' };

  // No-JS posts carry no key: derive one from the content so double-submits are deduplicated.
  const key = inquiry.requestId ?? hash(JSON.stringify([inquiry.email, inquiry.name, inquiry.message, deps.sourceHash]));

  try {
    const reservation = await reserve(deps.store, key);
    if (reservation.state === 'accepted') return { kind: 'accepted', inquiryId: reservation.inquiryId };
    if (reservation.state === 'in-progress') return { kind: 'unavailable' };
  } catch {
    return { kind: 'unavailable' };
  }

  const inquiryId = randomUUID();
  const result = await deps.delivery.deliver(inquiry, { inquiryId, idempotencyKey: key });
  if (!result.ok) {
    await release(deps.store, key).catch(() => undefined);
    return { kind: 'unavailable' };
  }
  await markAccepted(deps.store, key, inquiryId).catch(() => undefined);
  console.info(`[inquiries] accepted ${inquiryId} via ${deps.delivery.name}`);
  return { kind: 'accepted', inquiryId };
}
