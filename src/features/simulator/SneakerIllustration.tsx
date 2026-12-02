/** Neutral line illustration of a sneaker (synthetic demo product, no merchant imagery). */
export function SneakerIllustration({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 320 180" role="img" aria-label={title} width="320" height="180">
      <defs>
        <linearGradient id="sneaker-sole" x1="0" x2="1">
          <stop offset="0" stopColor="var(--dc-green)" />
          <stop offset="0.5" stopColor="var(--dc-teal)" />
          <stop offset="1" stopColor="var(--dc-turquoise)" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="160" rx="130" ry="8" fill="var(--dc-teal)" opacity="0.12" />
      <path
        d="M36 128c0-14 6-24 18-30l46-22 22-30c4-6 12-7 18-3l20 14c10 7 22 10 34 10h10c26 0 54 10 72 28 10 10 12 22 12 33H36z"
        fill="var(--dc-graphite)"
        stroke="var(--dc-muted-dark)"
        strokeWidth="2"
      />
      <path d="M100 76l18 24M118 62l18 22M136 52l16 20" stroke="var(--dc-muted-dark)" strokeWidth="2" strokeLinecap="square" />
      <path d="M190 118c18-2 40 0 62 8" stroke="var(--dc-teal)" strokeWidth="3" fill="none" strokeLinecap="square" />
      <rect x="32" y="126" width="260" height="16" rx="6" fill="url(#sneaker-sole)" />
      <rect x="56" y="104" width="6" height="6" fill="var(--dc-teal)" />
    </svg>
  );
}
