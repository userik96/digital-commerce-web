/**
 * Motion preference (spec §3.3): effective "reduce" = OS preference OR the site toggle.
 * The site toggle persists in localStorage ('dc-motion' = 'reduce') when storage is available.
 * <html data-motion="reduce"> is set before first paint by MOTION_BOOT_SCRIPT.
 */
export const MOTION_STORAGE_KEY = 'dc-motion';
export const MOTION_EVENT = 'dc:motionchange';
const QUERY = '(prefers-reduced-motion: reduce)';

/** Inline, render-blocking, tiny. Must stay in sync with the CSP hash added in Phase 5. */
export const MOTION_BOOT_SCRIPT = `try{if(localStorage.getItem('${MOTION_STORAGE_KEY}')==='reduce')document.documentElement.dataset.motion='reduce'}catch(e){}`;

export function systemPrefersReduced(): boolean {
  return typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(QUERY).matches;
}

export function userPrefersReduced(): boolean {
  return typeof document !== 'undefined' && document.documentElement.dataset.motion === 'reduce';
}

export function isMotionReduced(): boolean {
  return systemPrefersReduced() || userPrefersReduced();
}

export function setUserReducedMotion(reduce: boolean): void {
  const root = document.documentElement;
  if (reduce) root.dataset.motion = 'reduce';
  else delete root.dataset.motion;
  try {
    if (reduce) localStorage.setItem(MOTION_STORAGE_KEY, 'reduce');
    else localStorage.removeItem(MOTION_STORAGE_KEY);
  } catch {
    /* storage blocked: preference lasts for this page view only */
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
}

/** Subscribe to either source changing. Returns an unsubscribe function. */
export function subscribeMotion(onChange: () => void): () => void {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  window.addEventListener(MOTION_EVENT, onChange);
  return () => {
    mq.removeEventListener('change', onChange);
    window.removeEventListener(MOTION_EVENT, onChange);
  };
}
