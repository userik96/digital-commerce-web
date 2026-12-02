import { SectionHeader } from '@/components/ui/SectionHeader';
import { ecosystemCopy as copy } from '@/content/catalog/ecosystem';
import { EcosystemExplorer } from '@/features/ecosystem/EcosystemExplorer';

/** §03 Ecosystem (dark, interactive). */
export function EcosystemSection() {
  return (
    <section id="ecosystem" className="section" data-theme="dark" aria-labelledby="ecosystem-title">
      <div className="container">
        <SectionHeader id="ecosystem-title" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} align="split" />
        <EcosystemExplorer />
      </div>
    </section>
  );
}
