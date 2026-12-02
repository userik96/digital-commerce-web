import 'server-only';
import { inquiryDeliveryMode } from '@/lib/config';
import { mockDelivery } from './mock';
import { createResendDelivery } from './resend';
import type { DeliveryAdapter } from './types';

/**
 * Selects the delivery adapter. Returns null when the real provider is selected but not fully
 * configured (→ 503, never a silent mock). Mock in a Vercel production deployment is refused
 * here AND at build time (next.config.ts).
 */
export function getDelivery(): DeliveryAdapter | null {
  if (inquiryDeliveryMode === 'mock') {
    return process.env.VERCEL_ENV === 'production' ? null : mockDelivery;
  }
  const apiKey = process.env.DELIVERY_API_KEY;
  const from = process.env.INQUIRY_FROM;
  const to = process.env.INQUIRY_TO;
  if (!apiKey || !from || !to) return null;
  return createResendDelivery({ apiKey, from, to });
}

export type { DeliveryAdapter, DeliveryResult } from './types';
