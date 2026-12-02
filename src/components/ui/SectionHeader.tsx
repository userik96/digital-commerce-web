import type { ReactNode } from 'react';
import styles from './SectionHeader.module.css';

type Props = {
  eyebrow?: string;
  title: string;
  lead?: string;
  /** Heading id for aria-labelledby on the section. */
  id: string;
  level?: 'h1' | 'h2';
  size?: 'display' | 'hero';
  align?: 'start' | 'split';
  action?: ReactNode;
};

/** Eyebrow + heading + lead. `split` puts the lead/action in a right column on desktop. */
export function SectionHeader({ eyebrow, title, lead, id, level = 'h2', size = 'display', align = 'start', action }: Props) {
  const H = level;
  return (
    <header className={`${styles.header} ${align === 'split' ? styles.split : ''}`}>
      <div className={styles.titles}>
        {eyebrow ? <p className={`t-label eyebrow ${styles.eyebrow}`}>{eyebrow}</p> : null}
        <H id={id} className={size === 'hero' ? 't-hero' : 't-display'}>{title}</H>
      </div>
      {lead || action ? (
        <div className={styles.aside}>
          {lead ? <p className="t-lead">{lead}</p> : null}
          {action}
        </div>
      ) : null}
    </header>
  );
}
