import { SectionHeader } from '@/components/ui/SectionHeader';
import { homeProcess as copy } from '@/content/pages/home';
import { ProcessTimeline } from '../shared/ProcessTimeline';

/** §08 Process (porcelain): six-step timeline. */
export function ProcessSection() {
  return (
    <section id="approach" className="section" data-theme="light" aria-labelledby="approach-title">
      <div className="container">
        <SectionHeader id="approach-title" eyebrow={copy.eyebrow} title={copy.title} />
        <ProcessTimeline />
      </div>
    </section>
  );
}
