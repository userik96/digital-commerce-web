import 'server-only';
/**
 * Server-side inquiry schema (spec §11.2). Independent of browser validation. Unknown keys are
 * stripped; recipients/senders/templates can never be supplied by the client.
 */
import { z } from 'zod';
import { normaliseCapabilities, isBusinessType } from '@/features/builder/selection';
import { EMAIL_PATTERN, inquiryFieldKeys, limits, primaryInterestIds, type InquiryFieldKey } from '@/lib/inquiry-contract';

const graphemes = (s: string) => [...s].length;
// Strip control characters except newline/tab (plain-text email body).
const clean = (s: string) => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim();
const text = (min: number, max: number) => z.string().transform(clean).refine((s) => graphemes(s) >= min && graphemes(s) <= max);

export const inquirySchema = z.object({
  schemaVersion: z.literal(1),
  requestId: z.string().uuid().optional(),
  name: text(limits.name.min, limits.name.max),
  company: text(0, limits.company.max).default(''),
  email: z.string().transform(clean).refine((s) => s.length <= limits.email.max && EMAIL_PATTERN.test(s)),
  phone: text(0, limits.phone.max).default(''),
  primaryInterest: z.string().default('').refine((s) => s === '' || primaryInterestIds.includes(s)),
  message: text(limits.message.min, limits.message.max),
  builderSelection: z
    .object({
      version: z.literal(1),
      businessType: z.string().nullable(),
      capabilities: z.array(z.string()).max(limits.capabilities.max),
    })
    .nullable()
    .default(null)
    .transform((sel) => (sel ? { version: 1 as const, businessType: isBusinessType(sel.businessType) ? sel.businessType : null, capabilities: normaliseCapabilities(sel.capabilities) } : null)),
  privacyAcknowledged: z.literal(true),
  privacyNoticeVersion: z.string().max(40),
  website: z.string().max(500).default(''),
});

export type Inquiry = z.output<typeof inquirySchema>;

/** Map zod issues to safe, known field keys (never echo values). */
export function fieldErrors(error: z.ZodError): InquiryFieldKey[] {
  const keys = new Set<InquiryFieldKey>();
  for (const issue of error.issues) {
    const k = issue.path[0];
    if (typeof k === 'string' && (inquiryFieldKeys as readonly string[]).includes(k)) keys.add(k as InquiryFieldKey);
  }
  return [...keys];
}

/** Native (no-JS) form posts arrive as urlencoded fields; convert to the JSON shape. */
export function fromFormData(fd: Pick<FormData, "get" | "getAll">): unknown {
  const s = (k: string) => (typeof fd.get(k) === 'string' ? (fd.get(k) as string) : '');
  const caps = fd.getAll('capabilities').filter((v): v is string => typeof v === 'string');
  const business = s('businessType') || null;
  return {
    schemaVersion: Number(s('schemaVersion')) || 1,
    name: s('name'),
    company: s('company'),
    email: s('email'),
    phone: s('phone'),
    primaryInterest: s('primaryInterest'),
    message: s('message'),
    builderSelection: business || caps.length ? { version: 1, businessType: business, capabilities: caps } : null,
    privacyAcknowledged: s('privacyAcknowledged') === 'true',
    privacyNoticeVersion: s('privacyNoticeVersion'),
    website: s('website'),
  };
}
