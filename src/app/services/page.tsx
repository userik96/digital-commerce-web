import { CtaBand } from '@/components/ui/CtaBand';
import { PageHero } from '@/components/ui/PageHero';
import { routeMeta } from '@/content/meta';
import { homeProcess } from '@/content/pages/home';
import { servicesPage as copy } from '@/content/pages/services';
import { pageMetadata } from '@/lib/metadata';
import { ProcessTimeline } from '@/sections/shared/ProcessTimeline';
import { ServiceGrid } from '@/sections/shared/ServiceGrid';
import styles from './services.module.css';

export const metadata = pageMetadata({ ...routeMeta.services, path: '/services' });

export default function ServicesPage() {
  return (
    <>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.intro} />
      <section className="section" data-theme="light" aria-labelledby="outputs-title">
        <div className="container">
          <h2 id="outputs-title" className={`t-display ${styles.h2}`}>{copy.outputsTitle}</h2>
          <ServiceGrid detailed outputLabel={copy.outputLabel} />
          <p className={styles.note}>{copy.scopeNote}</p>
        </div>
      </section>
      <section className={`section ${styles.process}`} data-theme="light" aria-labelledby="process-title">
        <div className="container">
          <p className="t-label eyebrow">{homeProcess.eyebrow}</p>
          <h2 id="process-title" className={`t-display ${styles.h2}`}>{homeProcess.title}</h2>
          <ProcessTimeline />
        </div>
      </section>
      <CtaBand id="services-cta" title={copy.cta.title} body={copy.cta.body} cta={{ label: copy.cta.label, href: copy.cta.href }} />
    </>
  );
}
