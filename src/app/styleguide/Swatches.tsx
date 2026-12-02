'use client';
import { useSyncExternalStore } from 'react';
import styles from './styleguide.module.css';

const tokens = [
  ['obsidian', 'white'], ['carbon', 'white'], ['graphite', 'white'], ['forest', 'white'],
  ['teal', 'obsidian'], ['green', 'obsidian'], ['turquoise', 'obsidian'], ['deep-teal', 'white'],
  ['porcelain', 'ink'], ['white', 'ink'], ['ink', 'white'], ['muted-dark', 'obsidian'],
  ['muted-light', 'white'], ['border-dark', 'white'], ['border-light', 'ink'], ['error-light', 'white'],
] as const;

/** Expand #rgb (minifiers shorten #ffffff → #fff) to #rrggbb. */
const full = (hex: string) => (hex.length === 4 ? `#${[...hex.slice(1)].map((c) => c + c).join('')}` : hex);

function lum(input: string) {
  const hex = full(input);
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (v[0] ?? 0) + 0.7152 * (v[1] ?? 0) + 0.0722 * (v[2] ?? 0);
}
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
};

const read = () => {
  const cs = getComputedStyle(document.documentElement);
  return JSON.stringify(Object.fromEntries(tokens.flatMap(([t, on]) => [[t, cs.getPropertyValue(`--dc-${t}`).trim()], [on, cs.getPropertyValue(`--dc-${on}`).trim()]])));
};

export function Swatches() {
  const raw = useSyncExternalStore(() => () => {}, read, () => '{}');
  const hex = JSON.parse(raw) as Record<string, string>;
  return (
    <ul role="list" className={styles.swatches}>
      {tokens.map(([t, on]) => {
        const bg = hex[t];
        const fg = hex[on];
        return (
          <li key={t} className={styles.swatch} style={{ background: `var(--dc-${t})`, color: `var(--dc-${on})` }}>
            <code>--dc-{t}</code>
            <span>{bg ? full(bg).toUpperCase() : null}</span>
            {bg && fg ? <span>{contrast(bg, fg).toFixed(2)}:1 vs {on}</span> : null}
          </li>
        );
      })}
    </ul>
  );
}
