/** /contact and /contact/thank-you (spec §6.6, §11.1). */
export const contactPage = {
  eyebrow: 'Contact',
  title: "Let's build what's next.",
  intro: 'Tell us about your business, your current systems and what you want to connect.',
  methodsTitle: 'Other ways to reach us',
  /** Shown while no verified public contact method exists (site.ts values are null). */
  methodsPending: 'Direct contact details will be published here once confirmed. Until then, the form is the best way to reach us.',
  expectTitle: 'What happens next',
  expect: ['We read your message and the requirements you selected.', 'If it is a fit, we suggest a short call to understand your situation.', 'Nothing is shared with third parties for marketing.'],
} as const;

export const thankYouPage = {
  title: 'Thank you. Your inquiry has been received.',
  body: 'We will review your message and the requirements you shared.',
  links: [
    { label: 'Back to the homepage', href: '/' },
    { label: 'Explore solutions', href: '/solutions' },
  ],
} as const;

/** Inquiry form (spec §11.1). Status strings are fixed by the spec. */
export const inquiryFormCopy = {
  legend: 'Your details',
  fields: {
    name: { label: 'Name', hint: '' },
    company: { label: 'Company', hint: 'Optional' },
    email: { label: 'Email', hint: '' },
    phone: { label: 'Phone', hint: 'Optional' },
    primaryInterest: { label: 'Primary interest', hint: 'Optional', placeholder: 'Choose one (optional)' },
    message: { label: 'Project message', hint: 'At least 20 characters. Tell us about your current setup and what you want to change.' },
    privacy: { label: 'I have read the privacy notice and understand how my inquiry will be handled.', link: 'privacy notice' },
    honeypot: { label: 'Leave this field empty' },
  },
  otherInterest: 'Other',
  requirementsTitle: 'Requirements from the builder',
  requirementsEmpty: 'No capabilities selected. You can add some here or leave this empty.',
  requirementsEdit: 'Edit requirements',
  businessTypeLabel: 'Business type',
  submit: 'Send inquiry',
  pending: 'Sending…',
  success: 'Thank you. Your inquiry has been received.',
  error: 'We couldn’t send your inquiry. Your details are still here—please try again.',
  throttled: 'Too many attempts. Please wait a few minutes and try again. Your details are still here.',
  errorSummaryTitle: 'Please check the following:',
  required: 'Required',
  previewNotice: 'Preview mode: inquiries are accepted by a mock service and not delivered to anyone.',
  errors: {
    name: 'Enter your name (2–100 characters).',
    email: 'Enter a valid email address.',
    company: 'Company can be up to 150 characters.',
    phone: 'Phone can be up to 40 characters.',
    primaryInterest: 'Choose an option from the list.',
    message: 'Enter a message of 20–5000 characters.',
    privacyAcknowledged: 'Please confirm you have read the privacy notice.',
    builderSelection: 'The selected requirements could not be read. Please reselect them.',
  },
} as const;
