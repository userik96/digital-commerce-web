/**
 * Privacy + cookies (spec §6.7). NOT legal text. Privacy stays marked as a draft until reviewed
 * entity details, processors and retention are supplied (`reviewed: false` renders a banner).
 * The cookies page describes the ACTUAL implementation and must be updated if it changes.
 */
export const privacyPage = {
  reviewed: false,
  eyebrow: 'Legal',
  title: 'Privacy notice',
  noticeVersion: 'draft-2026-12-02',
  draftBanner: 'Draft — this notice is pending legal review and will be completed with the operating company’s details before launch.',
  sections: [
    { title: 'Who is responsible', body: ['The legal entity operating this website will be named here once confirmed.'] },
    {
      title: 'What we collect through the contact form',
      body: [
        'Name, email address and project message (required); company, phone, primary interest and the requirements you select (optional).',
        'We use this information only to respond to your inquiry and to discuss a possible project.',
      ],
    },
    {
      title: 'Service providers',
      body: ['Inquiries are delivered by an email delivery provider and processed on our hosting provider’s infrastructure. Named providers and their locations will be listed here after selection.'],
    },
    { title: 'Retention', body: ['The retention period for inquiries will be stated here once approved.'] },
    { title: 'Your rights', body: ['How to access, correct or delete your information, and how to contact us about privacy, will be described here once a confirmed contact route exists.'] },
  ],
} as const;

export const cookiesPage = {
  eyebrow: 'Legal',
  title: 'Cookies and storage',
  intro: 'This website does not use advertising, analytics or other optional tracking cookies.',
  tableCaption: 'Browser storage used by this website',
  columns: ['Name', 'Type', 'Purpose', 'Lifetime'],
  rows: [
    ['dc-motion', 'Local storage', 'Remembers your “Reduce motion” choice. Only set if you use the switch.', 'Until you switch it off or clear site data'],
    ['dc-builder', 'Session storage', 'Keeps the requirements you selected in the solution builder while you move to the contact page. Contains capability choices only — no personal details.', 'Until the browser tab is closed'],
  ],
  footer: 'If optional tracking is introduced in the future, it will only be activated with your consent and this page will be updated first.',
} as const;
