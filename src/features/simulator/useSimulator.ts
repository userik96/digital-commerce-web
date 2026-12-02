'use client';
import { useEffect, useReducer, useRef } from 'react';
import { simulatorSteps } from '@/content/catalog/simulator';
import { initialSimState, simReducer } from './machine';

/**
 * One scheduler for the simulator (spec §9.2): a single timeout per active step, keyed by the
 * run token. Pause keeps the remaining delay; a hidden tab pauses; unmount clears everything.
 * Progress never depends on animation events.
 */
export function useSimulator() {
  const [state, dispatch] = useReducer(simReducer, initialSimState);
  const timing = useRef<{ startedAt: number; duration: number } | null>(null);

  useEffect(() => {
    if (state.status !== 'running') return;
    const step = simulatorSteps[state.done];
    if (!step) return;
    const duration = state.remainingMs ?? step.durationMs;
    const token = state.runToken;
    timing.current = { startedAt: performance.now(), duration };
    const id = window.setTimeout(() => dispatch({ type: 'STEP_DONE', token }), duration);
    return () => window.clearTimeout(id);
  }, [state.status, state.done, state.runToken, state.remainingMs]);

  const pause = () => {
    const t = timing.current;
    const remaining = t ? t.duration - (performance.now() - t.startedAt) : 0;
    dispatch({ type: 'PAUSE', remainingMs: remaining });
  };

  // Hidden tab pauses execution; returning shows a clear Resume control (no auto-resume).
  const statusRef = useRef(state.status);
  useEffect(() => {
    statusRef.current = state.status;
  });
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && statusRef.current === 'running') {
        const t = timing.current;
        dispatch({ type: 'PAUSE', remainingMs: t ? t.duration - (performance.now() - t.startedAt) : 0 });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  return { state, dispatch, pause };
}
