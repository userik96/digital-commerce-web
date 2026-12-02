import { ButtonLink } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { homeServices as copy } from '@/content/pages/home';
import { ServiceGrid } from '../shared/ServiceGrid';

/** §06 Services (porcelain, 3×2 / 2 / 1). */
export function ServicesSection() {
  return (
    <section id="services" className="section" data-theme="light" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader
          id="services-title"
          eyebrow={copy.eyebrow}
          title={copy.title}
          lead={copy.lead}
          align="split"
          action={<ButtonLink href={copy.cta.href} variant="secondary">{copy.cta.label}</ButtonLink>}
        />
        <ServiceGrid />
      </div>
    </section>
  );
}
