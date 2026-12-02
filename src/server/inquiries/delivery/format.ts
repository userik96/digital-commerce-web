import { businessLabel, capabilityLabel } from '@/features/builder/selection';
import { primaryInterestOptions } from '@/lib/inquiry-contract';
import type { Inquiry } from '../schema';

/** Plain-text email body. No HTML is ever produced, so nothing needs HTML-escaping. */
export function formatInquiryEmail(i: Inquiry, inquiryId: string) {
  const interest = primaryInterestOptions.find((o) => o.id === i.primaryInterest)?.label ?? '—';
  const lines = [
    `New website inquiry ${inquiryId}`,
    '',
    `Name: ${i.name}`,
    `Company: ${i.company || '—'}`,
    `Email: ${i.email}`,
    `Phone: ${i.phone || '—'}`,
    `Primary interest: ${interest}`,
    `Business type: ${i.builderSelection ? businessLabel(i.builderSelection.businessType) : '—'}`,
    `Requested capabilities: ${i.builderSelection?.capabilities.length ? i.builderSelection.capabilities.map(capabilityLabel).join(', ') : '—'}`,
    `Privacy notice version: ${i.privacyNoticeVersion}`,
    '',
    'Message:',
    i.message,
  ];
  // Subject: single line, bounded, no user-controlled line breaks.
  const subject = `Website inquiry — ${i.name.replace(/\s+/g, ' ').slice(0, 60)}${i.company ? ` (${i.company.replace(/\s+/g, ' ').slice(0, 60)})` : ''}`;
  return { subject, text: lines.join('\n') };
}
