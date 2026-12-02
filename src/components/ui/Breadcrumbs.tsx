import Link from 'next/link';
import { ui } from '@/content/ui';
import styles from './Breadcrumbs.module.css';

export type Crumb = { label: string; href?: string };

/** Breadcrumb trail; the last item is the current page (spec §6.2). */
export function Breadcrumbs({ items }: { items: readonly Crumb[] }) {
  return (
    <nav aria-label={ui.breadcrumbLabel} className={styles.nav}>
      <ol role="list" className={styles.list}>
        {items.map((c, i) => (
          <li key={c.label} className={styles.item}>
            {c.href && i < items.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
