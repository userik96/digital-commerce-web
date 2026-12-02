import type { ReactNode } from 'react';
import styles from './LegalArticle.module.css';

/** Readable single-column layout for legal/text pages (light theme, measure-limited). */
export function LegalArticle({ eyebrow, title, banner, children }: { eyebrow: string; title: string; banner?: string | null; children: ReactNode }) {
  return (
    <article className={`section ${styles.page}`} data-theme="light" aria-labelledby="page-title">
      <div className={`container ${styles.inner}`}>
        <p className="t-label eyebrow">{eyebrow}</p>
        <h1 id="page-title" className="t-display">{title}</h1>
        {banner ? <p className={styles.banner} role="note">{banner}</p> : null}
        <div className={styles.body}>{children}</div>
      </div>
    </article>
  );
}
