import { SectionHeader } from '@/components/ui/SectionHeader';
import { builderCopy as copy } from '@/content/catalog/capabilities';
import { SolutionBuilder } from '@/features/builder/SolutionBuilder';

/** §07 Builder (dark): controls left, summary right; single column on mobile. */
export function BuilderSection() {
  return (
    <section id="solution-builder" className="section" data-theme="dark" aria-labelledby="builder-title">
      <div className="container">
        <SectionHeader id="builder-title" eyebrow={copy.eyebrow} title={copy.title} lead={copy.lead} align="split" />
        <SolutionBuilder headingId="builder-title" />
      </div>
    </section>
  );
}
