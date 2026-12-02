import { Icon } from './Icon';
import styles from './Faq.module.css';

/** FAQ list on native <details>/<summary>: keyboard + screen reader support without JS. */
export function Faq({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className={styles.list}>
      {items.map((f) => (
        <details key={f.question} className={styles.item}>
          <summary className={styles.summary}>
            <span>{f.question}</span>
            <Icon name="plus" size={20} className={styles.icon} />
          </summary>
          <p className={styles.answer}>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
