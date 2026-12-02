'use client';
import { useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { simulatorCopy as copy, simulatorFixture as F, simulatorSteps, type Channel } from '@/content/catalog/simulator';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { deriveFixture, formatPrice, stepState, STEP_COUNT } from './machine';
import { SneakerIllustration } from './SneakerIllustration';
import { useSimulator } from './useSimulator';
import styles from './CommerceSimulator.module.css';

/** Omnichannel transaction simulator (spec §9). Synthetic, deterministic, zero network calls. */
export function CommerceSimulator() {
  const { state, dispatch, pause } = useSimulator();
  const reduced = useReducedMotion();
  const placeRef = useRef<HTMLButtonElement>(null);
  const fx = deriveFixture(state);
  const last = state.done > 0 ? simulatorSteps[state.done - 1] : null;
  const announcement = state.status === 'complete' ? copy.complete : last && state.status !== 'idle' ? `${last.label} — ${last.result}` : '';
  const running = state.status === 'running' || state.status === 'paused';

  const reset = () => {
    dispatch({ type: 'RESET' });
    requestAnimationFrame(() => placeRef.current?.focus());
  };

  return (
    <div className={styles.sim} data-status={state.status} data-reduced={reduced || undefined}>
      <p className={styles.disclaimer}>
        <span className={styles.disclaimerMark} aria-hidden="true">i</span>
        {copy.disclaimer}
      </p>

      <div className={styles.layout}>
        <div className={styles.store}>
          <fieldset className={styles.channels} disabled={running}>
            <legend className="visually-hidden">{copy.channelLabel}</legend>
            {(Object.keys(copy.channels) as Channel[]).map((c) => (
              <label key={c} className={styles.channel}>
                <input type="radio" name="sim-channel" value={c} checked={state.channel === c} onChange={() => dispatch({ type: 'SET_CHANNEL', channel: c })} />
                <span>{copy.channels[c]}</span>
              </label>
            ))}
          </fieldset>
          <p className={styles.intro}>{copy.channelIntro[state.channel]}</p>

          <figure className={styles.product}>
            <SneakerIllustration title={copy.productAlt} />
            <figcaption className={styles.caption}>{copy.productCaption}</figcaption>
          </figure>
          <div className={styles.productInfo}>
            <p className={styles.productName}>{F.product.name}</p>
            <p className={styles.price}>{formatPrice(F.product.priceCents, F.product.currency)}</p>
            <p className={styles.qty}>{copy.quantity}</p>
          </div>

          <dl className={styles.stats}>
            <div><dt>{copy.stock}</dt><dd data-changed={fx.stock !== F.stockBefore || undefined}>{fx.stock}</dd></div>
            <div><dt>{copy.points}</dt><dd data-changed={fx.points > 0 || undefined}>{fx.points}</dd></div>
            <div><dt>{copy.orderSummary}</dt><dd>{fx.order ? fx.order.number : '—'}</dd></div>
          </dl>

          <div className={styles.controls}>
            {/* Place stays in the same slot (aria-disabled while running) so a double-click can never hit Pause. */}
            {state.status !== 'complete' ? (
              <Button ref={placeRef} size="lg" icon="arrow-right" aria-disabled={running || undefined} onClick={() => dispatch({ type: 'START' })}>{copy.place}</Button>
            ) : null}
            {state.status === 'running' ? <Button variant="secondary" onClick={pause}>{copy.pause}</Button> : null}
            {state.status === 'paused' ? <Button onClick={() => dispatch({ type: 'RESUME' })}>{copy.resume}</Button> : null}
            {state.status === 'complete' ? <Button size="lg" onClick={() => dispatch({ type: 'REPLAY' })}>{copy.replay}</Button> : null}
            {state.status !== 'idle' ? <Button variant="ghost" onClick={reset}>{copy.reset}</Button> : null}
            {state.status !== 'complete' ? <Button variant="ghost" onClick={() => dispatch({ type: 'SHOW_ALL' })}>{copy.showAll}</Button> : null}
          </div>
          {state.status === 'paused' ? <p className={styles.paused}>{copy.paused}</p> : null}
        </div>

        <div className={styles.timelineWrap}>
          <div className={styles.progress} aria-hidden="true">
            <span style={{ transform: `scaleX(${state.done / STEP_COUNT})` }} />
          </div>
          <ol className={styles.timeline} aria-label={copy.timelineLabel}>
            {simulatorSteps.map((step, i) => {
              const st = stepState(state, i);
              return (
                <li key={step.id} className={styles.step} data-state={st}>
                  <span className={styles.marker} aria-hidden="true">
                    {st === 'done' ? <Icon name="check" size={16} /> : <span className={styles.markerDot} />}
                  </span>
                  <div className={styles.stepBody}>
                    <p className={styles.system}>{step.system}</p>
                    <p className={styles.label}>
                      {step.label}
                      {st === 'done' ? <span className={styles.result}> — {step.result}</span> : null}
                    </p>
                    {st === 'done' && step.id === 'fiscal' ? <p className={styles.note}>{fx.fiscalRef} · {copy.fiscalNote}</p> : null}
                    {st === 'done' && step.id === 'shipping' ? <p className={styles.note}>{fx.shipmentRef} · {copy.trackingNote}</p> : null}
                  </div>
                  <span className={styles.status}>{copy.status[st]}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
      <p className="visually-hidden" aria-live="polite">{announcement}</p>
    </div>
  );
}
