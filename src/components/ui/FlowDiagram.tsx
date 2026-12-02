import styles from './FlowDiagram.module.css';

type Step = { system: string; data: string };

/** Ordered, illustrative information flow (solution pages). Real list semantics; arrows are CSS. */
export function FlowDiagram({ steps, caption }: { steps: readonly Step[]; caption: string }) {
  return (
    <figure className={styles.figure}>
      <ol role="list" className={styles.flow}>
        {steps.map((s, i) => (
          <li key={s.system + i} className={styles.step}>
            <span className={`t-label ${styles.index}`}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.system}>{s.system}</span>
            <span className={styles.data}>{s.data}</span>
          </li>
        ))}
      </ol>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
