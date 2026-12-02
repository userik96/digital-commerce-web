/** /about (spec §6.5). No invented history, team or office. */
export const aboutPage = {
  eyebrow: 'About',
  title: 'Commerce is stronger when it works together.',
  intro:
    'Digital Commerce focuses on the connections between the customer experience and the systems behind it. Our approach brings commerce design, implementation and integration into one coordinated plan.',
  approachTitle: 'Our approach',
  approach: [
    'We look at the storefront and the operations behind it as one system. A product page, a stock update and a fiscal receipt are parts of the same sale.',
    'That is why we plan data ownership, integrations and recovery paths alongside design — not after it.',
  ],
  principlesTitle: 'Operating principles',
  principles: [
    { title: 'Clarity before code', body: 'Requirements, ownership and open questions are written down before we build.' },
    { title: 'Honest feasibility', body: 'If a system, provider or market cannot support something, we say so early.' },
    { title: 'Reviewable steps', body: 'Work is delivered in increments you can see, test and comment on.' },
    { title: 'Documented handover', body: 'Your team receives the documentation needed to run and extend what we build.' },
  ],
  processTitle: 'How we work',
} as const;
