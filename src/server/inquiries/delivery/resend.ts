import 'server-only';
import { formatInquiryEmail } from './format';
import type { DeliveryAdapter } from './types';

/**
 * Resend via its HTTP API (plain fetch). Fixed verified sender → fixed recipient from env;
 * the visitor's validated email is Reply-To only (spec §11.2).
 */
export function createResendDelivery(config: { apiKey: string; from: string; to: string }): DeliveryAdapter {
  return {
    name: 'resend',
    async deliver(inquiry, { inquiryId, idempotencyKey }) {
      const { subject, text } = formatInquiryEmail(inquiry, inquiryId);
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${config.apiKey}`,
            'Content-Type': 'application/json',
            'Idempotency-Key': idempotencyKey,
          },
          body: JSON.stringify({ from: config.from, to: [config.to], reply_to: inquiry.email, subject, text }),
          cache: 'no-store',
          signal: AbortSignal.timeout(8000),
        });
        if (res.ok) {
          const body = (await res.json().catch(() => ({}))) as { id?: string };
          return { ok: true, providerId: body.id ?? 'unknown' };
        }
        console.error(`[inquiries] delivery rejected ${inquiryId} status=${res.status}`);
        return { ok: false, retryable: res.status === 429 || res.status >= 500 };
      } catch {
        console.error(`[inquiries] delivery unreachable ${inquiryId}`);
        return { ok: false, retryable: true };
      }
    },
  };
}
