import { SectionHeader } from '@/components/ui/SectionHeader';
import { simulatorCopy as copy } from '@/content/catalog/simulator';
import { CommerceSimulator } from '@/features/simulator/CommerceSimulator';

/** §05 Simulator (dark): demo storefront beside the system timeline. */
export function SimulatorSection() {
  return (
    <section id="commerce-simulator" className="section" data-theme="dark" aria-labelledby="simulator-title">
      <div className="container">
        <SectionHeader id="simulator-title" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} align="split" />
        <CommerceSimulator />
      </div>
    </section>
  );
}
