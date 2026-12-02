import type { Inquiry } from '../schema';

export type DeliveryResult = { ok: true; providerId: string } | { ok: false; retryable: boolean };

export interface DeliveryAdapter {
  readonly name: 'mock' | 'resend';
  deliver(inquiry: Inquiry, meta: { inquiryId: string; idempotencyKey: string }): Promise<DeliveryResult>;
}
