import type { SolutionGlyph as GlyphName } from '@/content/catalog/solutions';
import { SolutionGlyph } from './SolutionGlyph';
import styles from './ConnectionMap.module.css';

type Props = { glyph: GlyphName; label: string; satellites: readonly string[] };

/**
 * Hub-and-spoke illustration for a solution page: the solution at the centre, the systems it
 * connects around it. Labels are real text (from the catalog); connectors are decorative SVG.
 * The whole figure is aria-hidden because the same list is rendered as content further down.
 */
export function ConnectionMap({ glyph, label, satellites }: Props) {
  const n = satellites.length;
  const pos = satellites.map((_, i) => {
    const a = (-90 + (360 / n) * i) * (Math.PI / 180);
    return { x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 36 };
  });
  return (
    <div className={styles.map} aria-hidden="true">
      <svg className={styles.lines} viewBox="0 0 100 100" preserveAspectRatio="none">
        {pos.map((p, i) => (
          <line key={i} x1={50} y1={50} x2={p.x} y2={p.y} className={styles.line} style={{ animationDelay: `${i * 90}ms` }} />
        ))}
      </svg>
      <div className={styles.hub}>
        <SolutionGlyph name={glyph} size={40} />
        <span>{label}</span>
      </div>
      {satellites.map((s, i) => (
        <span key={s} className={styles.node} style={{ left: `${pos[i]!.x}%`, top: `${pos[i]!.y}%` }}>
          {s}
        </span>
      ))}
    </div>
  );
}
