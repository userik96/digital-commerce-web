'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { ui } from '@/content/copy';
import type { NavLink, solutionsNav as SolutionsNavType } from '@/content/navigation';
import styles from './Header.module.css';

type Props = { solutions: typeof SolutionsNavType; links: readonly NavLink[]; cta: NavLink };

const isCurrent = (pathname: string, href: string) => pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

/**
 * Desktop navigation. "Solutions" is a real link to the overview, with an adjacent disclosure
 * button for the categorised menu (spec §4). Click/Enter/Space opens; Escape closes and returns
 * focus; clicking outside or tabbing away closes; navigating closes. Hover is not required.
 */
export function DesktopNav({ solutions, links, cta }: Props) {
  const pathname = usePathname();
  // Store the path the menu was opened on: a route change closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpenOn(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation();
      setOpenOn(null);
      buttonRef.current?.focus();
    }
  };
  const onBlur = (e: FocusEvent) => {
    if (open && wrapRef.current && !wrapRef.current.contains(e.relatedTarget as Node | null)) setOpenOn(null);
  };

  const solutionsActive = isCurrent(pathname, solutions.overview.href);

  return (
    <nav className={styles.desktopNav} aria-label={ui.primaryNavLabel}>
      <ul role="list" className={styles.navList}>
        <li className={styles.solutionsItem}>
          <div ref={wrapRef} onKeyDown={onKeyDown} onBlur={onBlur} className={styles.disclosure}>
            <span className={styles.splitLink}>
              <Link href={solutions.overview.href} className={styles.navLink} aria-current={solutionsActive ? 'page' : undefined}>
                {solutions.label}
              </Link>
              <button
                ref={buttonRef}
                type="button"
                className={styles.chevronButton}
                aria-expanded={open}
                aria-controls={panelId}
                aria-label={`${solutions.label} menu`}
                onClick={() => setOpenOn(open ? null : pathname)}
              >
                <Icon name="chevron-down" size={16} className={styles.chevron} />
              </button>
            </span>
            <div id={panelId} className={styles.panel} data-open={open}>
              <div className={`container ${styles.panelInner}`}>
                {solutions.groups.map((group) => (
                  <div key={group.id} className={styles.panelGroup}>
                    <p className={`t-label ${styles.panelHeading}`}>{group.label}</p>
                    <ul role="list" className={styles.panelLinks}>
                      {group.links.map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className={styles.panelLink} aria-current={pathname === l.href ? 'page' : undefined}>
                            <span className={styles.panelLinkTitle}>{l.label}</span>
                            <span className={styles.panelLinkDesc}>{l.description}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className={styles.panelAside}>
                  <Link href={solutions.overview.href} className={styles.panelOverview}>
                    <span className={styles.panelLinkTitle}>{solutions.overview.label}</span>
                    <span className={styles.panelLinkDesc}>{solutions.overview.description}</span>
                    <Icon name="arrow-right" size={18} />
                  </Link>
                  <div className={styles.panelPromo}>
                    <p className={styles.panelLinkDesc}>{ui.solutionsMenuHint}</p>
                    <ButtonLink href="/#solution-builder" variant="secondary">{ui.solutionsMenuCta}</ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={styles.navLink} aria-current={isCurrent(pathname, l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <ButtonLink href={cta.href} variant="primary" icon={null} className={styles.cta}>
        {cta.label}
      </ButtonLink>
    </nav>
  );
}
