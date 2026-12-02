/**
 * POST /api/inquiries (spec §11.2). JSON from the enhanced form; urlencoded from the no-JS form.
 * JSON: 202 / 400 / 403 / 413 / 415 / 422 / 429 / 503. Native form: 303 → thank-you, or a small
 * HTML page with the same status. Never echoes input, never reveals provider internals.
 */
import { randomUUID } from 'node:crypto';
import { inquiryFormCopy as copy } from '@/content/pages/contact';
import { getDelivery } from '@/server/inquiries/delivery';
import { clientIp, isSameOrigin, readBoundedBody } from '@/server/inquiries/http';
import { fromFormData } from '@/server/inquiries/schema';
import { handleInquiry, hashSource, type Outcome } from '@/server/inquiries/service';
import { getStore } from '@/server/inquiries/stores';

export const dynamic = 'force-dynamic';

const baseHeaders = (requestId: string) => ({ 'Cache-Control': 'no-store', 'X-Request-Id': requestId });

function json(status: number, body: Record<string, unknown>, requestId: string, extra: Record<string, string> = {}) {
  return Response.json({ ...body, requestId }, { status, headers: { ...baseHeaders(requestId), ...extra } });
}

function html(status: number, message: string, requestId: string, extra: Record<string, string> = {}) {
  // Static copy only — no user input is interpolated.
  const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Digital Commerce</title></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>${message}</h1><p><a href="/contact">← /contact</a></p></body></html>`;
  return new Response(page, { status, headers: { ...baseHeaders(requestId), 'Content-Type': 'text/html; charset=utf-8', ...extra } });
}

function respond(outcome: Outcome, asForm: boolean, requestId: string): Response {
  switch (outcome.kind) {
    case 'accepted':
      return asForm
        ? new Response(null, { status: 303, headers: { ...baseHeaders(requestId), Location: '/contact/thank-you' } })
        : json(202, { status: 'accepted', inquiryId: outcome.inquiryId }, requestId);
    case 'invalid':
      return asForm
        ? html(422, outcome.fields.map((f) => copy.errors[f]).join(' '), requestId)
        : json(422, { status: 'invalid', fields: outcome.fields }, requestId);
    case 'malformed':
      return asForm ? html(400, copy.error, requestId) : json(400, { status: 'malformed' }, requestId);
    case 'throttled': {
      const h = { 'Retry-After': String(outcome.retryAfterSeconds) };
      return asForm ? html(429, copy.throttled, requestId, h) : json(429, { status: 'throttled' }, requestId, h);
    }
    case 'unavailable':
      return asForm ? html(503, copy.error, requestId) : json(503, { status: 'unavailable' }, requestId);
  }
}

export async function POST(req: Request): Promise<Response> {
  const requestId = randomUUID();
  const type = (req.headers.get('content-type') ?? '').split(';')[0]!.trim().toLowerCase();
  const asForm = type === 'application/x-www-form-urlencoded';
  if (!asForm && type !== 'application/json') return json(415, { status: 'unsupported' }, requestId);
  if (!isSameOrigin(req)) return asForm ? html(403, copy.error, requestId) : json(403, { status: 'forbidden' }, requestId);

  const body = await readBoundedBody(req);
  if (body === null) return asForm ? html(413, copy.error, requestId) : json(413, { status: 'too_large' }, requestId);

  let raw: unknown;
  try {
    raw = asForm ? fromFormData(new URLSearchParams(body)) : JSON.parse(body);
  } catch {
    return respond({ kind: 'malformed' }, asForm, requestId);
  }

  const outcome = await handleInquiry(raw, {
    store: getStore(),
    delivery: getDelivery(),
    sourceHash: hashSource(clientIp(req), process.env.RATE_LIMIT_SALT ?? 'digital-commerce'),
  });
  return respond(outcome, asForm, requestId);
}
