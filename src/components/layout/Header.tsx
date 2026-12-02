import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { ui } from '@/content/copy';
import { headerCta, primaryNav, solutionsNav } from '@/content/navigation';
import { isPreview } from '@/lib/config';
import { DesktopNav } from './DesktopNav';
import { MobileMenu } from './MobileMenu';
import styles from './Header.module.css';

/** Stable translucent-dark header over every section (spec §4: no colour inversion). */
export function Header() {
  return (
    <header id="top" className={styles.header} data-theme="dark">
      <div className={`container ${styles.bar}`}>
        <Link href="/" className={styles.home} aria-label={ui.homeLinkLabel}>
          <Logo on="dark" height={30} decorative priority className={styles.logo} />
        </Link>
        {isPreview ? <span className={`t-label ${styles.preview}`}>{ui.previewBadge}</span> : null}
        <DesktopNav solutions={solutionsNav} links={primaryNav} cta={headerCta} />
        <MobileMenu solutions={solutionsNav} links={primaryNav} cta={headerCta} />
      </div>
    </header>
  );
}
