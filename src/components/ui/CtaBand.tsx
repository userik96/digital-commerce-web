import { ctaBackdrop } from '@/content/media';
import { ButtonLink } from './Button';
import { ResponsiveImage } from './ResponsiveImage';
import styles from './CtaBand.module.css';

type Props = { id: string; anchor?: string; title: string; body?: string; cta: { label: string; href: string }; secondary?: { label: string; href: string } };

/** Dark closing call-to-action band: horizon still (IMG-01, decorative) under a scrim (spec §5 #10). */
export function CtaBand({ id, anchor, title, body, cta, secondary }: Props) {
  return (
    <section id={anchor} className={`section ${styles.band}`} data-theme="dark" aria-labelledby={id}>
      <ResponsiveImage image={ctaBackdrop} sizes="100vw" className={styles.backdrop} imgClassName={styles.backdropImg} />
      <div className={`container ${styles.inner}`}>
        <h2 id={id} className={`t-display ${styles.title}`}>{title}</h2>
        {body ? <p className="t-lead">{body}</p> : null}
        <div className={styles.actions}>
          <ButtonLink href={cta.href} size="lg">{cta.label}</ButtonLink>
          {secondary ? <ButtonLink href={secondary.href} variant="secondary" size="lg">{secondary.label}</ButtonLink> : null}
        </div>
      </div>
    </section>
  );
}
