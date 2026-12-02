import type { DeliveryAdapter } from './types';

/** Preview/local adapter: accepts and logs a redacted line. Never allowed in production builds. */
export const mockDelivery: DeliveryAdapter = {
  name: 'mock',
  async deliver(_inquiry, { inquiryId }) {
    console.info(`[inquiries] mock delivery accepted ${inquiryId}`);
    return { ok: true, providerId: `mock-${inquiryId}` };
  },
};
