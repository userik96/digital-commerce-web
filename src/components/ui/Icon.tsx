/**
 * One icon family: 24px grid, 1.75px stroke, square caps/joins (echoes the logo's square dots).
 * Icons are decorative (aria-hidden); the adjacent text carries meaning.
 */
const paths = {
  'arrow-right': <path d="M4 12h15M13 6l6 6-6 6" />,
  'arrow-up': <path d="M12 20V5M6 11l6-6 6 6" />,
  'arrow-down-right': <path d="M7 7l10 10M17 9v8H9" />,
  'chevron-down': <path d="M6 9l6 6 6-6" />,
  menu: <path d="M4 8h16M4 16h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
