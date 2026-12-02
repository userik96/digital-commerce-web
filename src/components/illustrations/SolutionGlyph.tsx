import type { SolutionGlyph as GlyphName } from '@/content/catalog/solutions';

/**
 * Programmatic solution glyphs (no raster, no third-party logos). Same grammar as the UI icon
 * family: 24px grid, square caps, plus the logo's square "data dot" as an accent.
 * Decorative: always paired with a visible text label.
 */
const glyphs: Record<GlyphName, { path: string; dot: [number, number] }> = {
  storefront: { path: 'M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5V20h16V9.5M9.5 20v-5h5v5', dot: [12, 6.75] },
  pos: { path: 'M6 3h12v18H6zM9 7h6v4H9zM9 14h1.5M13.5 14H15M9 17h1.5M13.5 17H15', dot: [12, 9] },
  erp: { path: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM16.5 13v7M13 16.5h7', dot: [16.5, 16.5] },
  card: { path: 'M3 6h18v12H3zM3 10h18M6.5 14.5h4', dot: [17, 14.5] },
  receipt: { path: 'M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21zM9 8h6M9 11.5h6M9 15h3', dot: [15, 15] },
  loyalty: { path: 'M12 20.5 4.2 12.7a4.6 4.6 0 0 1 6.5-6.5L12 7.5l1.3-1.3a4.6 4.6 0 0 1 6.5 6.5z', dot: [12, 12] },
  installments: { path: 'M3 6h18v12H3zM8 6v12M13 6v12M18 6v12', dot: [5.5, 12] },
  automation: { path: 'M5 6h5v5H5zM14 13h5v5h-5zM7.5 11v4.5H14M16.5 13V8.5H10', dot: [16.5, 8.5] },
};

export function SolutionGlyph({ name, size = 32, className }: { name: GlyphName; size?: number; className?: string }) {
  const g = glyphs[name];
  return (
    <svg aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
      <path d={g.path} stroke="currentColor" strokeWidth={1.5} strokeLinecap="square" strokeLinejoin="miter" />
      <rect x={g.dot[0] - 1.25} y={g.dot[1] - 1.25} width={2.5} height={2.5} fill="var(--accent-strong)" />
    </svg>
  );
}
