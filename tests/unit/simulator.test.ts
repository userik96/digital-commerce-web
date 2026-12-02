import { describe, expect, it } from 'vitest';
import { deriveFixture, formatPrice, initialSimState, simReducer, stepState, STEP_COUNT, type SimAction, type SimState } from '@/features/simulator/machine';

const run = (actions: SimAction[], from: SimState = initialSimState) => actions.reduce(simReducer, from);
const completeAll = (s: SimState) => {
  let st = s;
  for (let i = 0; i < STEP_COUNT; i++) st = simReducer(st, { type: 'STEP_DONE', token: st.runToken });
  return st;
};

describe('simulator state machine (spec §9.2)', () => {
  it('runs idle → six steps → complete with the fixture mutations', () => {
    const started = run([{ type: 'START' }]);
    expect(started.status).toBe('running');
    expect(stepState(started, 0)).toBe('active');
    expect(deriveFixture(started)).toMatchObject({ stock: 24, points: 0, order: null });
    const done = completeAll(started);
    expect(done.status).toBe('complete');
    expect(deriveFixture(done)).toEqual({
      order: { number: '#1001', totalCents: 12900 },
      paymentAuthorized: true,
      stock: 23,
      fiscalRef: 'DEMO-FISCAL-1001',
      points: 129,
      shipmentRef: 'DEMO-SHIP-1001',
    });
  });

  it('ignores duplicate starts and stale timer callbacks', () => {
    const s = run([{ type: 'START' }]);
    expect(simReducer(s, { type: 'START' })).toBe(s);
    expect(simReducer(s, { type: 'STEP_DONE', token: s.runToken - 1 })).toBe(s);
  });

  it('pauses with the remaining delay and resumes with a new token', () => {
    const s = run([{ type: 'START' }, { type: 'PAUSE', remainingMs: 312 }]);
    expect(s.status).toBe('paused');
    expect(s.remainingMs).toBe(312);
    expect(simReducer(s, { type: 'STEP_DONE', token: s.runToken })).toBe(s);
    const resumed = simReducer(s, { type: 'RESUME' });
    expect(resumed.status).toBe('running');
    expect(resumed.runToken).toBe(s.runToken + 1);
  });

  it('reset restores the fixture from any state and invalidates timers', () => {
    const mid = run([{ type: 'START' }]);
    const advanced = simReducer(simReducer(mid, { type: 'STEP_DONE', token: mid.runToken }), { type: 'STEP_DONE', token: mid.runToken });
    const reset = simReducer(advanced, { type: 'RESET' });
    expect(reset.status).toBe('idle');
    expect(reset.done).toBe(0);
    expect(reset.runToken).toBeGreaterThan(advanced.runToken);
    expect(deriveFixture(reset)).toMatchObject({ stock: 24, points: 0, fiscalRef: null });
  });

  it('replay is only possible after completion and restarts from a clean fixture', () => {
    const done = completeAll(run([{ type: 'START' }]));
    const replay = simReducer(done, { type: 'REPLAY' });
    expect(replay.status).toBe('running');
    expect(replay.done).toBe(0);
    expect(deriveFixture(replay).stock).toBe(24);
    expect(simReducer(initialSimState, { type: 'REPLAY' })).toBe(initialSimState);
  });

  it('show-all reaches the final state immediately (reduced-motion shortcut)', () => {
    const s = run([{ type: 'SHOW_ALL' }]);
    expect(s.status).toBe('complete');
    expect(deriveFixture(s).stock).toBe(23);
  });

  it('formats the synthetic price as €129.00', () => {
    expect(formatPrice(12900, 'EUR')).toBe('€129.00');
  });
});
