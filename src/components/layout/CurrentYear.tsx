'use client';
import { useSyncExternalStore } from 'react';

const noop = () => () => {};

/**
 * Current year, rendered on the client so a statically built page never shows a stale year
 * (spec §1.3). The server snapshot is the build year, so there is no empty flash.
 */
export function CurrentYear({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => buildYear);
  return <>{year}</>;
}
