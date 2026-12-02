/**
 * Inquiry contract (spec §11) shared by the browser form and the server route. Contains only
 * limits, field names and allowlists — no secrets, no provider details. The server re-validates
 * everything with zod (src/server/inquiries/schema.ts); client validation is a convenience.
 */
import { solutions } from '@/content/catalog/solutions';
import { inquiryFormCopy } from '@/content/pages/contact';
import { privacyPage } from '@/content/pages/legal';

export const INQUIRY_SCHEMA_VERSION = 1;
export const MAX_BODY_BYTES = 32 * 1024;

export const limits = {
  name: { min: 2, max: 100 },
  company: { max: 150 },
  email: { max: 254 },
  phone: { max: 40 },
  message: { min: 20, max: 5000 },
  capabilities: { max: 10 },
} as const;

/** Primary interest allowlist: solution slugs + "other". Labels come from the catalog. */
export const primaryInterestOptions = [...solutions.map((s) => ({ id: s.slug as string, label: s.name })), { id: 'other', label: inquiryFormCopy.otherInterest }] as const;
export const primaryInterestIds = primaryInterestOptions.map((o) => o.id);

export const PRIVACY_NOTICE_VERSION = privacyPage.noticeVersion;

/** Safe field keys returned in 422 responses (never echo raw input). */
export const inquiryFieldKeys = ['name', 'company', 'email', 'phone', 'primaryInterest', 'message', 'privacyAcknowledged', 'builderSelection'] as const;
export type InquiryFieldKey = (typeof inquiryFieldKeys)[number];

/** Practical email syntax (spec §11.1): one @, a dot in the domain, no spaces. */
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

export type InquiryPayload = {
  schemaVersion: 1;
  requestId: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  primaryInterest: string;
  message: string;
  builderSelection: { version: 1; businessType: string | null; capabilities: string[] } | null;
  privacyAcknowledged: boolean;
  privacyNoticeVersion: string;
  /** Honeypot — must be empty. */
  website: string;
};

/** Client-side validation mirroring the server rules. Returns failing field keys. */
export function validateInquiry(p: Pick<InquiryPayload, 'name' | 'company' | 'email' | 'phone' | 'primaryInterest' | 'message' | 'privacyAcknowledged'>): InquiryFieldKey[] {
  const errors: InquiryFieldKey[] = [];
  const len = (s: string) => [...s.trim()].length;
  if (len(p.name) < limits.name.min || len(p.name) > limits.name.max) errors.push('name');
  if (len(p.company) > limits.company.max) errors.push('company');
  if (p.email.trim().length > limits.email.max || !EMAIL_PATTERN.test(p.email.trim())) errors.push('email');
  if (len(p.phone) > limits.phone.max) errors.push('phone');
  if (p.primaryInterest && !primaryInterestIds.includes(p.primaryInterest)) errors.push('primaryInterest');
  if (len(p.message) < limits.message.min || len(p.message) > limits.message.max) errors.push('message');
  if (!p.privacyAcknowledged) errors.push('privacyAcknowledged');
  return errors;
}
