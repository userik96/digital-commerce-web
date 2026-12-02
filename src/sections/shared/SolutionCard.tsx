import Link from 'next/link';
import { SolutionGlyph } from '@/components/illustrations/SolutionGlyph';
import { Icon } from '@/components/ui/Icon';
import { solutionHref, type Solution } from '@/content/catalog/solutions';
import styles from './SolutionCard.module.css';

export type CardSize = 'feature' | 'wide' | 'compact';

/** Whole-card link (one tab stop, heading as accessible name source). */
export function SolutionCard({ solution, size = 'compact', headingLevel = 'h3' }: { solution: Solution; size?: CardSize; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <article className={`${styles.card} ${styles[size]} reveal`}>
      <div className={styles.glyph}>
        <SolutionGlyph name={solution.glyph} size={size === 'feature' ? 44 : 32} />
      </div>
      {size === 'feature' ? <FeatureArt /> : null}
      <div className={styles.text}>
        <H className={styles.title}>
          <Link href={solutionHref(solution.slug)} className={styles.link}>{solution.name}</Link>
        </H>
        <p className={styles.summary}>{solution.summary}</p>
      </div>
      <Icon name="arrow-right" size={20} className={styles.arrow} />
    </article>
  );
}

/** Decorative lattice for the featured card: the core with orbiting connection dots. */
function FeatureArt() {
  const dots = [
    [70, 22], [92, 48], [84, 80], [52, 92], [20, 74], [14, 40], [38, 14],
  ] as const;
  return (
    <svg className={styles.art} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <circle cx="52" cy="52" r="34" className={styles.orbit} />
      <circle cx="52" cy="52" r="20" className={styles.orbit} />
      {dots.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1="52" y1="52" x2={x} y2={y} className={styles.spoke} />
          <rect x={x - 2} y={y - 2} width="4" height="4" className={styles.dot} />
        </g>
      ))}
      <rect x="45" y="45" width="14" height="14" rx="3" className={styles.core} />
    </svg>
  );
}
