import type { ReactNode } from 'react';
import { Breadcrumbs, type Crumb } from './Breadcrumbs';
import styles from './PageHero.module.css';

type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  breadcrumbs?: readonly Crumb[];
  actions?: ReactNode;
  /** Optional visual on the right (desktop) / below (mobile). */
  aside?: ReactNode;
};

/** Dark intro band for inner pages: one H1 per page (spec §14). */
export function PageHero({ eyebrow, title, intro, breadcrumbs, actions, aside }: Props) {
  return (
    <section className={styles.hero} data-theme="dark" aria-labelledby="page-title">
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
