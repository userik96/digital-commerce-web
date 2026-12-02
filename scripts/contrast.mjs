#!/usr/bin/env node
/** WCAG 2.x contrast audit of the token palette. Prints a markdown table (used in docs/design-system.md). */
const c = {
  obsidian: '#0B0C0D', carbon: '#111614', graphite: '#18201C', forest: '#0A2A20',
  teal: '#22E5B5', green: '#22E58D', turquoise: '#22E5D2', deepTeal: '#087A61',
  porcelain: '#F4F6F3', white: '#FFFFFF', ink: '#0E1412',
  mutedDark: '#A9B8B1', mutedLight: '#45534D', borderDark: '#2A3832', borderLight: '#CDD6D0',
  errorDark: '#FFB4AB', errorLight: '#A32020',
};
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(c[a]), lum(c[b])].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
// [foreground, background, use, required]
const pairs = [
  ['white', 'obsidian', 'Body/headings on dark', 4.5], ['white', 'graphite', 'Text on dark cards', 4.5], ['white', 'forest', 'Text on forest panels', 4.5],
  ['mutedDark', 'obsidian', 'Secondary text on dark', 4.5], ['mutedDark', 'graphite', 'Secondary text on dark cards', 4.5],
  ['teal', 'obsidian', 'Accent text/links/focus ring on dark', 4.5], ['teal', 'graphite', 'Accent on dark cards', 4.5],
  ['obsidian', 'teal', 'Primary button label', 4.5], ['obsidian', 'green', 'Label on green gradient end', 4.5], ['obsidian', 'turquoise', 'Label on turquoise gradient end', 4.5],
  ['ink', 'porcelain', 'Body/headings on porcelain', 4.5], ['ink', 'white', 'Body on white cards', 4.5],
  ['mutedLight', 'porcelain', 'Secondary text on porcelain', 4.5], ['mutedLight', 'white', 'Secondary text on white', 4.5],
  ['deepTeal', 'porcelain', 'Links/focus ring on porcelain', 4.5], ['deepTeal', 'white', 'Links on white', 4.5],
  ['teal', 'porcelain', 'Bright teal on light: BANNED for text and UI (decorative fills only)', 0], ['borderDark', 'obsidian', 'Card border on dark (non-essential)', 1.2],
  ['borderLight', 'porcelain', 'Card border on light (non-essential)', 1.2], ['mutedDark', 'borderDark', 'Control boundary check', 3],
  ['errorDark', 'obsidian', 'Error text on dark', 4.5], ['errorLight', 'porcelain', 'Error text on porcelain', 4.5], ['errorLight', 'white', 'Error text on white', 4.5],
];
console.log('| Foreground | Background | Use | Ratio | Needed | Result |\n|---|---|---|---|---|---|');
let fails = 0;
for (const [f, b, use, need] of pairs) {
  const r = ratio(f, b); const ok = need === 0 || r >= need; if (!ok) fails++;
  console.log(`| ${f} \`${c[f]}\` | ${b} \`${c[b]}\` | ${use} | ${r.toFixed(2)}:1 | ${need}:1 | ${need === 0 ? 'rule: never essential' : ok ? 'pass' : '**FAIL**'} |`);
}
process.exitCode = fails ? 1 : 0;
