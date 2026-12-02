import { services } from '@/content/catalog/services';
import styles from './ServiceGrid.module.css';

/** Six service cards (home §06 3×2 / 2 / 1; /services with details + outputs). */
export function ServiceGrid({ detailed = false, outputLabel }: { detailed?: boolean; outputLabel?: string }) {
  return (
    <ol role="list" className={styles.grid}>
      {services.map((s, i) => (
        <li key={s.id} id={detailed ? s.id : undefined} className={`${styles.card} reveal`}>
          <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
          <h3 className={styles.title}>{s.name}</h3>
          <p className={styles.summary}>{s.summary}</p>
          {detailed ? (
            <>
              <ul className={styles.details}>
                {s.details.map((d) => <li key={d}>{d}</li>)}
              </ul>
              {outputLabel ? (
                <p className={styles.output}>
                  <span className="t-label">{outputLabel}</span>
                  <span>{s.output}</span>
                </p>
              ) : null}
            </>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
