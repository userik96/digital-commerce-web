import { ui } from '@/content/ui';
import styles from './SkipLink.module.css';

export function SkipLink() {
  return (
    <a href="#main" className={styles.skip}>
      {ui.skipLink}
    </a>
  );
}
