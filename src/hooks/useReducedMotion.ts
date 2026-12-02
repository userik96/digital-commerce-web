'use client';
import { useSyncExternalStore } from 'react';
import { isMotionReduced, subscribeMotion, systemPrefersReduced, userPrefersReduced } from '@/lib/motion';

/** Effective reduced-motion flag. Server snapshot = true (static first; enhance after hydrate). */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeMotion, isMotionReduced, () => true);
}

/** Separate sources, for the toggle UI. */
export function useMotionSources(): { system: boolean; user: boolean } {
  const system = useSyncExternalStore(subscribeMotion, systemPrefersReduced, () => false);
  const user = useSyncExternalStore(subscribeMotion, userPrefersReduced, () => false);
  return { system, user };
}
