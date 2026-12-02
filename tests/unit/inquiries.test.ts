import { beforeEach, describe, expect, it, vi } from 'vitest';
import { formatInquiryEmail } from '@/server/inquiries/delivery/format';
import type { DeliveryAdapter } from '@/server/inquiries/delivery/types';
import { checkRateLimit, RATE_LIMIT } from '@/server/inquiries/rateLimit';
import { fromFormData, inquirySchema } from '@/server/inquiries/schema';
import { handleInquiry, hashSource } from '@/server/inquiries/service';
import { createMemoryStore } from '@/server/inquiries/stores/memory';
import type { KeyValueStore } from '@/server/inquiries/stores/types';

const valid = () => ({
  schemaVersion: 1,
  requestId: '6f1d0a9e-5b7c-4f5e-9a51-2a7b3c4d5e6f',
  name: 'Ana Müller-Ödegaard',
  company: 'Example Retail',
  email: 'ana@example.org',
  phone: '+355 00 000 000',
  primaryInterest: 'payments',
  message: 'We run three stores and want online and in-store stock to match.',
  builderSelection: { version: 1, businessType: 'retail', capabilities: ['erp', 'ecommerce', 'erp', 'bogus'] },
  privacyAcknowledged: true,
  privacyNoticeVersion: 'draft-2026-12-02',
  website: '',
});

function spyDelivery(result: Awaited<ReturnType<DeliveryAdapter['deliver']>> = { ok: true, providerId: 'p1' }) {
  const deliver = vi.fn(async () => result);
  return { adapter: { name: 'mock', deliver } as DeliveryAdapter, deliver };
}

describe('inquiry schema (spec §11)', () => {
  it('accepts international names and normalises the builder selection', () => {
    const r = inquirySchema.safeParse(valid());
    expect(r.success).toBe(true);
    expect(r.data?.builderSelection).toEqual({ version: 1, businessType: 'retail', capabilities: ['ecommerce', 'erp'] });
  });

  it('rejects short messages, bad email, unknown interest and missing acknowledgment', () => {
    for (const patch of [{ message: 'too short' }, { email: 'not-an-email' }, { primaryInterest: 'crypto' }, { privacyAcknowledged: false }, { name: 'A' }]) {
      expect(inquirySchema.safeParse({ ...valid(), ...patch }).success).toBe(false);
    }
  });

  it('strips unknown keys so recipients/templates cannot be injected', () => {
    const r = inquirySchema.parse({ ...valid(), to: 'attacker@example.com', template: '../x' });
    expect(r).not.toHaveProperty('to');
    expect(r).not.toHaveProperty('template');
  });

  it('maps native form posts to the same shape', () => {
    const fd = new URLSearchParams('schemaVersion=1&name=Ana+B&email=a%40b.co&message=' + 'x'.repeat(25) + '&privacyAcknowledged=true&privacyNoticeVersion=v&capabilities=erp&capabilities=b2b&businessType=b2b');
    const r = inquirySchema.safeParse(fromFormData(fd));
    expect(r.success).toBe(true);
    expect(r.data?.builderSelection?.capabilities).toEqual(['b2b', 'erp']);
  });
});

describe('inquiry pipeline', () => {
  let store: KeyValueStore;
  beforeEach(() => {
    store = createMemoryStore();
  });

  it('accepts a valid inquiry exactly once per idempotency key', async () => {
    const { adapter, deliver } = spyDelivery();
    const first = await handleInquiry(valid(), { store, delivery: adapter, sourceHash: 'a' });
    const retry = await handleInquiry(valid(), { store, delivery: adapter, sourceHash: 'a' });
    expect(first.kind).toBe('accepted');
    expect(retry).toEqual(first);
    expect(deliver).toHaveBeenCalledTimes(1);
  });

  it('returns safe field keys for invalid input', async () => {
    const { adapter } = spyDelivery();
    const out = await handleInquiry({ ...valid(), email: 'nope', message: 'short' }, { store, delivery: adapter, sourceHash: 'a' });
    expect(out).toEqual({ kind: 'invalid', fields: expect.arrayContaining(['email', 'message']) });
  });

  it('silently accepts honeypot submissions without delivering', async () => {
    const { adapter, deliver } = spyDelivery();
    const out = await handleInquiry({ ...valid(), website: 'http://spam' }, { store, delivery: adapter, sourceHash: 'a' });
    expect(out.kind).toBe('accepted');
    expect(deliver).not.toHaveBeenCalled();
  });

  it('throttles after 5 attempts per source in the window', async () => {
    const { adapter } = spyDelivery();
    const results = [];
    for (let i = 0; i < RATE_LIMIT.perSource + 1; i++) {
      results.push(await handleInquiry({ ...valid(), requestId: crypto.randomUUID() }, { store, delivery: adapter, sourceHash: 'same' }));
    }
    expect(results.slice(0, 5).every((r) => r.kind === 'accepted')).toBe(true);
    expect(results[5]).toMatchObject({ kind: 'throttled' });
    const other = await handleInquiry(valid(), { store, delivery: adapter, sourceHash: 'other' });
    expect(other.kind).not.toBe('throttled');
  });

  it('reports unavailable when delivery is not configured or fails, and allows a retry', async () => {
    expect((await handleInquiry(valid(), { store, delivery: null, sourceHash: 'a' })).kind).toBe('unavailable');
    const failing = spyDelivery({ ok: false, retryable: true });
    expect((await handleInquiry(valid(), { store, delivery: failing.adapter, sourceHash: 'b' })).kind).toBe('unavailable');
    const ok = spyDelivery();
    expect((await handleInquiry(valid(), { store, delivery: ok.adapter, sourceHash: 'b' })).kind).toBe('accepted');
  });

  it('rejects non-object payloads as malformed', async () => {
    const { adapter } = spyDelivery();
    for (const raw of [null, 'x', [1, 2]]) expect((await handleInquiry(raw, { store, delivery: adapter, sourceHash: 'a' })).kind).toBe('malformed');
  });

  it('hashes sources (no raw IPs in keys)', () => {
    const h = hashSource('203.0.113.7', 'salt');
    expect(h).toMatch(/^[0-9a-f]{32}$/);
    expect(h).not.toContain('203');
  });

  it('rate limit window resets', async () => {
    let t = 0;
    const s = createMemoryStore(() => t);
    for (let i = 0; i < RATE_LIMIT.perSource; i++) expect((await checkRateLimit(s, 'x', t)).ok).toBe(true);
    expect((await checkRateLimit(s, 'x', t)).ok).toBe(false);
    t += RATE_LIMIT.windowSeconds * 1000;
    expect((await checkRateLimit(s, 'x', t)).ok).toBe(true);
  });
});

describe('email formatting', () => {
  it('produces plain text with a single-line bounded subject', () => {
    const i = inquirySchema.parse({ ...valid(), name: 'Ana\r\nBcc: evil@example.com' });
    const { subject, text } = formatInquiryEmail(i, 'id-1');
    expect(subject).not.toMatch(/[\r\n]/);
    expect(text).toContain('Requested capabilities: Shopify ecommerce, ERP & inventory');
    expect(text).not.toMatch(/<[a-z]/i);
  });
});
