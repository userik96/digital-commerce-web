import { ButtonLink } from '@/components/ui/Button';
import { homeHero } from '@/content/pages/home';
import { heroPoster } from '@/content/media';
import { HeroSequence } from './HeroSequence';
import styles from './Hero.module.css';

/**
 * Hero (spec §5 #01, §7.3): the poster in the initial HTML is the likely LCP element; copy and
 * CTAs are real HTML. <HeroSequence> layers the canvas scroll story on eligible desktops only.
 */
export function HeroStatic() {
  const { desktop, mobile } = heroPoster;
  return (
    <section className={styles.hero} data-theme="dark" aria-labelledby="hero-title">
      <div className={styles.stage}>
        <div className={styles.media}>
        <picture className={styles.picture}>
          <source media="(max-width: 47.99rem)" type="image/avif" srcSet={mobile.avif} sizes="100vw" />
          <source media="(max-width: 47.99rem)" type="image/webp" srcSet={mobile.webp} sizes="100vw" />
          <source type="image/avif" srcSet={desktop.avif} sizes="100vw" />
          <source type="image/webp" srcSet={desktop.webp} sizes="100vw" />
          <img
            src={desktop.jpg}
            width={desktop.width}
            height={desktop.height}
            alt={homeHero.posterAlt}
            fetchPriority="high"
            decoding="async"
            className={styles.poster}
          />
        </picture>
          <HeroSequence manifestUrl={heroPoster.manifest} chapterLabels={homeHero.chapters} />
        </div>
        <div className={styles.scrim} aria-hidden="true" />
        <div className={`container ${styles.content}`}>
          <p className={`t-label eyebrow ${styles.eyebrow}`}>{homeHero.eyebrow}</p>
          <h1 id="hero-title" className={`t-hero ${styles.title}`}>
            {homeHero.titleLines.map((line, i) => (
              <span key={line} className={styles.titleLine}>
                {line}
                {i < homeHero.titleLines.length - 1 ? ' ' : null}
              </span>
            ))}
          </h1>
          <p className={`t-lead ${styles.lead}`}>{homeHero.lead}</p>
          <div className={styles.actions}>
            <ButtonLink href={homeHero.primaryCta.href} size="lg">{homeHero.primaryCta.label}</ButtonLink>
            <ButtonLink href={homeHero.secondaryCta.href} variant="secondary" size="lg" icon="arrow-down-right">
              {homeHero.secondaryCta.label}
            </ButtonLink>
          </div>
          {/* Shown only while the scroll sequence is active (CSS); outside the animated layer. */}
          <a href={homeHero.skip.href} className={styles.skip}>{homeHero.skip.label}</a>
        </div>
      </div>
    </section>
  );
}
