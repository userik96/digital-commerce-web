import type { ReactNode } from 'react';
import type { ImageSet } from '@/content/media';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import styles from './PageHero.module.css';
import { ResponsiveImage } from './ResponsiveImage';

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  breadcrumbs?: readonly Crumb[];
  actions?: ReactNode;
  /** Optional visual on the right (desktop) / below (mobile). */
  aside?: ReactNode;
  /** Optional full-bleed image behind the hero (decorative; a scrim keeps the copy side solid). It is the LCP element, so it loads eagerly. */
  backdrop?: ImageSet;
};

/** Dark intro band for inner pages: one H1 per page (spec §14). */
export function PageHero({ eyebrow, title, intro, breadcrumbs, actions, aside, backdrop }: Props) {
  return (
    <section className={`${styles.hero} ${backdrop ? styles.withBackdrop : ''}`} data-theme="dark" aria-labelledby="page-title">
      {backdrop ? <ResponsiveImage image={backdrop} sizes="100vw" priority className={styles.backdrop} imgClassName={styles.backdropImg} /> : null}
      <div className={`container ${styles.inner} ${aside ? styles.withAside : ''}`}>
        <div className={styles.copy}>
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
          {eyebrow ? <p className="t-label eyebrow">{eyebrow}</p> : null}
          <h1 id="page-title" className={`t-display ${styles.title}`}>{title}</h1>
          {intro ? <p className={`t-lead ${styles.intro}`}>{intro}</p> : null}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
    </section>
  );
}
