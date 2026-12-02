/**
 * Transaction simulator state machine (spec §9.2). Pure and deterministic — unit tested in
 * tests/unit/simulator.test.ts. All fixture values are derived from the number of completed
 * steps, so Reset/Replay can never leave stale mutations behind.
 *
 *   idle → running(0..5) → complete;  running ↔ paused;  any → idle (RESET);
 *   complete → running(0) (REPLAY);  SHOW_ALL → complete (reduced-motion shortcut)
 */
import { simulatorFixture as F, simulatorSteps, type Channel } from '@/content/catalog/simulator';

export type SimStatus = 'idle' | 'running' | 'paused' | 'complete';

export type SimState = {
  status: SimStatus;
  /** Number of completed steps (0–6). The active step index equals `done` while running/paused. */
  done: number;
  /** Remaining delay for the active step when paused (ms); null = full duration. */
  remainingMs: number | null;
  /** Incremented on every start/reset so stale timer callbacks are ignored. */
  runToken: number;
  channel: Channel;
};

export type SimAction =
  | { type: 'START' }
  | { type: 'STEP_DONE'; token: number }
  | { type: 'PAUSE'; remainingMs: number }
  | { type: 'RESUME' }
  | { type: 'RESET' }
  | { type: 'REPLAY' }
  | { type: 'SHOW_ALL' }
  | { type: 'SET_CHANNEL'; channel: Channel };

export const STEP_COUNT = simulatorSteps.length;
export const initialSimState: SimState = { status: 'idle', done: 0, remainingMs: null, runToken: 0, channel: 'online' };

export function simReducer(s: SimState, a: SimAction): SimState {
  switch (a.type) {
    case 'START':
      if (s.status !== 'idle') return s; // duplicate starts ignored while running
      return { ...s, status: 'running', done: 0, remainingMs: null, runToken: s.runToken + 1 };
    case 'STEP_DONE': {
      if (s.status !== 'running' || a.token !== s.runToken) return s; // stale callback
      const done = s.done + 1;
      return { ...s, done, remainingMs: null, status: done >= STEP_COUNT ? 'complete' : 'running' };
    }
    case 'PAUSE':
      return s.status === 'running' ? { ...s, status: 'paused', remainingMs: Math.max(0, a.remainingMs) } : s;
    case 'RESUME':
      return s.status === 'paused' ? { ...s, status: 'running', runToken: s.runToken + 1 } : s;
    case 'RESET':
      return { ...initialSimState, channel: s.channel, runToken: s.runToken + 1 };
    case 'REPLAY':
      if (s.status !== 'complete') return s;
      return { ...s, status: 'running', done: 0, remainingMs: null, runToken: s.runToken + 1 };
    case 'SHOW_ALL':
      return { ...s, status: 'complete', done: STEP_COUNT, remainingMs: null, runToken: s.runToken + 1 };
    case 'SET_CHANNEL':
      return s.status === 'idle' || s.status === 'complete' ? { ...initialSimState, channel: a.channel, runToken: s.runToken + 1 } : s;
  }
}

export type StepState = 'pending' | 'active' | 'done';
export const stepState = (s: SimState, i: number): StepState =>
  i < s.done ? 'done' : i === s.done && (s.status === 'running' || s.status === 'paused') ? 'active' : 'pending';

/** Fixture view derived from progress (spec §9.2 table). */
export function deriveFixture(s: SimState) {
  const reached = (stepId: (typeof simulatorSteps)[number]['id']) => s.done > simulatorSteps.findIndex((x) => x.id === stepId);
  return {
    order: reached('order') ? { number: F.orderNumber, totalCents: F.product.priceCents * F.product.quantity } : null,
    paymentAuthorized: reached('payment'),
    stock: reached('inventory') ? F.stockBefore - F.product.quantity : F.stockBefore,
    fiscalRef: reached('fiscal') ? F.fiscalRef : null,
    points: reached('loyalty') ? F.loyaltyPoints : 0,
    shipmentRef: reached('shipping') ? F.shipmentRef : null,
  };
}

export const formatPrice = (cents: number, currency: string) =>
  new Intl.NumberFormat('en-IE', { style: 'currency', currency }).format(cents / 100);
