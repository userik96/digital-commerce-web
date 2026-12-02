import { homePrinciples as copy } from '@/content/pages/home';
import styles from './PrinciplesSection.module.css';

/** §09 Differentiators: compact editorial band, no statistics. */
export function PrinciplesSection() {
  return (
    <section id="why-dc" className={`section ${styles.band}`} data-theme="light" aria-labelledby="why-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <p className="t-label eyebrow">{copy.eyebrow}</p>
          <h2 id="why-title" className="t-display">{copy.title}</h2>
        </div>
        <ol role="list" className={styles.list}>
          {copy.items.map((p, i) => (
            <li key={p.title} className={`${styles.item} reveal`}>
              <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className="t-h3">{p.title}</h3>
              <p className="t-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
