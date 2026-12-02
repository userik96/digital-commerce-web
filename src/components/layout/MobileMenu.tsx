'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ui } from '@/content/copy';
import type { NavLink, solutionsNav as SolutionsNavType } from '@/content/navigation';
import styles from './Header.module.css';

type Props = { solutions: typeof SolutionsNavType; links: readonly NavLink[]; cta: NavLink };

/**
 * Mobile menu on a native modal <dialog> (spec §4): focus containment and background inertness
 * come from showModal(); Escape closes natively. We add scroll lock, focus restoration to the
 * trigger, close-on-navigate and cleanup on unmount.
 */
export function MobileMenu({ solutions, links, cta }: Props) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  const show = () => {
    const d = dialogRef.current;
    if (!d || d.open) return;
    d.showModal();
    document.documentElement.classList.add('has-modal');
    setOpen(true);
  };
  const close = useCallback(() => dialogRef.current?.open && dialogRef.current.close(), []);

  // 'close' fires for Escape, the close button and link navigation alike.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      document.documentElement.classList.remove('has-modal');
      setOpen(false);
      triggerRef.current?.focus();
    };
    d.addEventListener('close', onClose);
    return () => {
      d.removeEventListener('close', onClose);
      document.documentElement.classList.remove('has-modal');
    };
  }, []);

  // Back/forward navigation while open closes the menu.
  useEffect(() => {
    close();
  }, [pathname, close]);

  // Never leave a modal open if the viewport grows to the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 64rem)');
    const onChange = () => mq.matches && close();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [close]);

  return (
    <div className={styles.mobileOnly}>
      <button ref={triggerRef} type="button" className={styles.menuButton} aria-haspopup="dialog" aria-expanded={open} onClick={show}>
        <span>{ui.menuOpen}</span>
        <Icon name="menu" size={20} />
      </button>

      <dialog ref={dialogRef} className={styles.dialog} aria-label={ui.menuLabel} data-theme="dark">
        <div className={styles.dialogBar}>
          <Link href="/" className={styles.home} aria-label={ui.homeLinkLabel} onClick={close}>
            <Logo on="dark" height={26} decorative />
          </Link>
          <button type="button" className={styles.menuButton} onClick={close} autoFocus>
            <span>{ui.menuClose}</span>
            <Icon name="close" size={20} />
          </button>
        </div>

        <nav className={styles.dialogNav} aria-label={ui.primaryNavLabel}>
          <ul role="list" className={styles.dialogList}>
            <li>
              <Link href={solutions.overview.href} className={styles.dialogLink} onClick={close} aria-current={pathname === solutions.overview.href ? 'page' : undefined}>
                {solutions.label}
              </Link>
              <ul role="list" className={styles.dialogSubList}>
                {solutions.groups.flatMap((g) => g.links).map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={styles.dialogSubLink} onClick={close} aria-current={pathname === l.href ? 'page' : undefined}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={styles.dialogLink} onClick={close} aria-current={pathname === l.href ? 'page' : undefined}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink href={cta.href} variant="primary" size="lg" className={styles.dialogCta} onClick={close}>
            {cta.label}
          </ButtonLink>
        </nav>
      </dialog>
    </div>
  );
}
