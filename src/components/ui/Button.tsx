import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import styles from './Button.module.css';

type Variant = 'primary' | 'secondary' | 'ghost';
type Common = { variant?: Variant; icon?: IconName | null; children: ReactNode; className?: string; size?: 'md' | 'lg' };

function classes(variant: Variant, size: 'md' | 'lg', extra?: string) {
  return [styles.button, styles[variant], size === 'lg' ? styles.lg : '', extra].filter(Boolean).join(' ');
}

function Inner({ children, icon }: { children: ReactNode; icon: IconName | null }) {
  return (
    <>
      <span className={styles.label}>{children}</span>
      {icon ? <Icon name={icon} size={18} className={styles.icon} /> : null}
    </>
  );
}

/** Navigation styled as a button. Internal hrefs use next/link. */
export function ButtonLink({ href, variant = 'primary', icon = 'arrow-right', size = 'md', children, className, ...rest }: Common & { href: string } & Omit<ComponentProps<'a'>, 'href' | 'className' | 'children'>) {
  const cls = classes(variant, size, className);
  if (href.startsWith('/') && !href.startsWith('//')) {
    return (
      <Link href={href} className={cls} {...rest}>
        <Inner icon={icon}>{children}</Inner>
      </Link>
    );
  }
  return (
    <a href={href} className={cls} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </a>
  );
}

/** An action. Defaults to type="button" so it never submits a form by accident. */
export function Button({ variant = 'primary', icon = null, size = 'md', children, className, type = 'button', ...rest }: Common & Omit<ComponentProps<'button'>, 'className' | 'children'>) {
  return (
    <button type={type} className={classes(variant, size, className)} {...rest}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}
