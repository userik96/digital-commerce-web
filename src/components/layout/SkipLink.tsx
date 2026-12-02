import { ui } from '@/content/copy';
import styles from './SkipLink.module.css';

export function SkipLink() {
  return (
    <a href="#main" className={styles.skip}>
      {ui.skipLink}
    </a>
  );
}
