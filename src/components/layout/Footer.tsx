import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { MotionToggle } from '@/components/motion/MotionToggle';
import { Icon } from '@/components/ui/Icon';
import { footerCopy, ui } from '@/content/copy';
import { footerNav } from '@/content/navigation';
import { site } from '@/content/site';
import { CurrentYear } from './CurrentYear';
import styles from './Footer.module.css';

/** Footer (spec §4): confirmed contact/social links only — currently none, so none render. */
export function Footer() {
  const hasContact = Boolean(site.publicEmail || site.publicPhone || site.socialLinks.length);
  return (
    <footer className={styles.footer} data-theme="dark">
      <div className={`container ${styles.top}`}>
        <div className={styles.brand}>
          <Logo on="dark" height={56} />
          <p className={styles.positioning}>{site.positioning}</p>
        </div>
        <nav className={styles.columns} aria-label={ui.footerNavLabel}>
          <div>
            <p className={`t-label ${styles.heading}`}>{footerCopy.solutionsHeading}</p>
            <ul role="list" className={styles.links}>
              {footerNav.solutions.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={`t-label ${styles.heading}`}>{footerCopy.companyHeading}</p>
            <ul role="list" className={styles.links}>
              {footerNav.company.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={`t-label ${styles.heading}`}>{footerCopy.legalHeading}</p>
            <ul role="list" className={styles.links}>
              {footerNav.legal.map((l) => (
                <li key={l.href}><Link href={l.href}>{l.label}</Link></li>
              ))}
              {hasContact && site.publicEmail ? (
                <li><a href={`mailto:${site.publicEmail}`}>{site.publicEmail}</a></li>
              ) : null}
              {site.socialLinks.map((s) => (
                <li key={s.href}><a href={s.href} rel="noopener noreferrer">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
      <div className={`container ${styles.bottom}`}>
        <p className={styles.copyright}>
          © <CurrentYear buildYear={new Date().getFullYear()} /> {site.copyrightHolder}. {footerCopy.rights}
        </p>
        <MotionToggle />
        <a href="#top" className={styles.toTop}>
          {ui.backToTop}
          <Icon name="arrow-up" size={16} />
        </a>
      </div>
    </footer>
  );
}
