import { CtaBand } from '@/components/ui/CtaBand';
import { PageHero } from '@/components/ui/PageHero';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { aboutVisual } from '@/content/media';
import { routeMeta } from '@/content/meta';
import { aboutPage as copy } from '@/content/pages/about';
import { homeFinalCta } from '@/content/pages/home';
import { pageMetadata } from '@/lib/metadata';
import { ProcessTimeline } from '@/sections/shared/ProcessTimeline';
import styles from './about.module.css';

export const metadata = {
  ...pageMetadata({ title: routeMeta.about.title, description: routeMeta.about.description, path: '/about' }),
  title: { absolute: routeMeta.about.absoluteTitle },
};

/** /about (spec §6.5): approach and principles only — no invented team, history or office. */
export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        aside={<ResponsiveImage image={aboutVisual} sizes="(min-width: 64rem) 34vw, 100vw" priority className={styles.visual} />}
      />
      <section className="section" data-theme="light" aria-labelledby="approach-title">
        <div className={`container ${styles.approach}`}>
          <h2 id="approach-title" className="t-display">{copy.approachTitle}</h2>
          <div className={styles.prose}>
            {copy.approach.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </section>
      <section className="section" data-theme="dark" aria-labelledby="principles-title">
        <div className="container">
          <h2 id="principles-title" className={`t-display ${styles.h2}`}>{copy.principlesTitle}</h2>
          <ul role="list" className={styles.principles}>
            {copy.principles.map((p, i) => (
              <li key={p.title} className="reveal">
                <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
                <h3 className="t-h3">{p.title}</h3>
                <p className="t-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section" data-theme="light" aria-labelledby="how-title">
        <div className="container">
          <h2 id="how-title" className={`t-display ${styles.h2}`}>{copy.processTitle}</h2>
          <ProcessTimeline />
        </div>
      </section>
      <CtaBand id="about-cta" title={homeFinalCta.title} body={homeFinalCta.body} cta={homeFinalCta.cta} />
    </>
  );
}
