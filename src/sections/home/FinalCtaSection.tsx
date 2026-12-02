import { CtaBand } from '@/components/ui/CtaBand';
import { homeFinalCta as copy } from '@/content/pages/home';

/** §10 Final CTA (dark, restrained green light). */
export function FinalCtaSection() {
  return <CtaBand anchor="contact-cta" id="contact-cta-title" title={copy.title} body={copy.body} cta={copy.cta} />;
}
