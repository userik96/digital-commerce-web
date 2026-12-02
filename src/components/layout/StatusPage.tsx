import type { ReactNode } from 'react';
import styles from './StatusPage.module.css';

/** Shared layout for 404 / error states: square-node motif, one H1, clear next steps. */
export function StatusPage({ code, title, body, children, connected = false }: { code?: string; title: string; body?: string; children: ReactNode; connected?: boolean }) {
  return (
    <section className={`section ${styles.wrap}`} data-theme="dark" aria-labelledby="status-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.motif} aria-hidden="true">
          <span className={styles.node} />
          <span className={styles.line} />
          <span className={connected ? styles.node : `${styles.node} ${styles.nodeOff}`} />
        </div>
        {code ? <p className="t-label t-muted">{code}</p> : null}
        <h1 id="status-title" className={`t-display ${styles.title}`}>{title}</h1>
        {body ? <p className="t-lead">{body}</p> : null}
        <div className={styles.actions}>{children}</div>
      </div>
    </section>
  );
}
