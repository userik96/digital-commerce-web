import { processSteps } from '@/content/catalog/services';
import styles from './ProcessTimeline.module.css';

/** Six-step delivery path: horizontal timeline on desktop, vertical list on mobile (spec §5 #08). */
export function ProcessTimeline() {
  return (
    <ol role="list" className={styles.timeline}>
      {processSteps.map((s, i) => (
        <li key={s.id} className={`${styles.step} reveal`}>
          <span className={styles.marker} aria-hidden="true" />
          <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
          <h3 className={styles.name}>{s.name}</h3>
          <p className={styles.body}>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}
