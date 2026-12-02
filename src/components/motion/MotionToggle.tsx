'use client';
import { useId } from 'react';
import { ui } from '@/content/ui';
import { setUserReducedMotion } from '@/lib/motion';
import { useMotionSources } from '@/hooks/useReducedMotion';
import styles from './MotionToggle.module.css';

/**
 * Visible "Reduce motion" switch (spec §3.3). Effective = OS preference OR this toggle.
 * When the OS already requests reduced motion the switch shows On and explains why.
 */
export function MotionToggle() {
  const { system, user } = useMotionSources();
  const pressed = system || user;
  const hintId = useId();
  return (
    <div className={styles.wrap}>
      <button
        type="button"
        role="switch"
        aria-checked={pressed}
        aria-disabled={system || undefined}
        aria-describedby={system ? hintId : undefined}
        className={styles.switch}
        onClick={() => !system && setUserReducedMotion(!user)}
      >
        <span className={styles.track} aria-hidden="true">
          <span className={styles.thumb} />
        </span>
        <span>{ui.reduceMotion}</span>
      </button>
      {system ? (
        <span id={hintId} className={styles.hint}>
          {ui.reduceMotionSystem}
        </span>
      ) : null}
    </div>
  );
}
