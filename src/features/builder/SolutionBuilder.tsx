'use client';
import { useRef, useState } from 'react';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { builderCopy as copy, businessTypes, capabilities, suggestedCapabilities } from '@/content/catalog/capabilities';
import { capabilityLabel, EMPTY_SELECTION, formatBrief, selectionToQuery, toggleCapability, businessLabel, type BuilderSelection } from './selection';
import { setSelection, useBuilderSelection } from './store';
import styles from './SolutionBuilder.module.css';

type Notice = { text: string; undo?: BuilderSelection } | null;

/** Homepage §07 builder (spec §10). Native radios/checkboxes in fieldsets; no silent selection. */
export function SolutionBuilder({ headingId }: { headingId: string }) {
  const sel = useBuilderSelection();
  const [notice, setNotice] = useState<Notice>(null);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const suggested = sel.businessType ? suggestedCapabilities[sel.businessType] : [];
  const count = sel.capabilities.length;
  const canExport = count > 0;

  const reset = () => {
    const previous = sel;
    setSelection(EMPTY_SELECTION);
    setFallbackText(null);
    setNotice({ text: copy.resetDone, undo: previous });
  };

  const copyBrief = async () => {
    const text = formatBrief(sel);
    try {
      await navigator.clipboard.writeText(text);
      setFallbackText(null);
      setNotice({ text: copy.copied });
    } catch {
      setFallbackText(text);
      setNotice({ text: copy.copyFallback });
      requestAnimationFrame(() => fallbackRef.current?.select());
    }
  };

  const download = () => {
    const blob = new Blob([formatBrief(sel)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = copy.briefFilename;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <div className={styles.builder}>
      <form className={styles.controls} onSubmit={(e) => e.preventDefault()} aria-labelledby={headingId}>
        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>{copy.businessLegend}</legend>
          <div className={styles.business}>
            {businessTypes.map((b) => (
              <label key={b.id} className={styles.radio}>
                <input
                  type="radio"
                  name="businessType"
                  value={b.id}
                  checked={sel.businessType === b.id}
                  onChange={() => setSelection((s) => ({ ...s, businessType: b.id }))}
                />
                <span>{b.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className={styles.fieldset}>
          <legend className={styles.legend}>{copy.capabilitiesLegend}</legend>
          <div className={styles.caps}>
            {capabilities.map((c) => {
              const checked = sel.capabilities.includes(c.id);
              const isSuggested = suggested.includes(c.id);
              return (
                <label key={c.id} className={styles.cap} data-checked={checked || undefined}>
                  <input type="checkbox" name="capabilities" value={c.id} checked={checked} onChange={() => setSelection((s) => toggleCapability(s, c.id))} />
                  <span className={styles.box} aria-hidden="true"><Icon name="check" size={16} /></span>
                  <span className={styles.capLabel}>{c.label}</span>
                  {isSuggested ? <span className={styles.suggested}>{copy.suggested}</span> : null}
                </label>
              );
            })}
          </div>
        </fieldset>
      </form>

      <aside className={styles.summary} aria-labelledby="builder-summary-title">
        <div className={styles.summaryHead}>
          <h3 id="builder-summary-title" className="t-h3">{copy.summaryTitle}</h3>
          <p className={styles.count} aria-live="polite">{copy.count(count)}</p>
        </div>
        <dl className={styles.brief}>
          <div>
            <dt className="t-label">{copy.briefBusiness}</dt>
            <dd>{businessLabel(sel.businessType)}</dd>
          </div>
          <div>
            <dt className="t-label">{copy.briefCapabilities}</dt>
            <dd>
              {canExport ? (
                <ul role="list" className={styles.chips}>
                  {sel.capabilities.map((id) => <li key={id}>{capabilityLabel(id)}</li>)}
                </ul>
              ) : (
                <span className={styles.empty}>{copy.empty}</span>
              )}
            </dd>
          </div>
        </dl>

        <div className={styles.actions}>
          <ButtonLink href={`/contact${selectionToQuery(sel)}`} size="lg">{canExport ? copy.discuss : copy.contactAnyway}</ButtonLink>
          <div className={styles.secondary}>
            <Button variant="secondary" onClick={copyBrief} disabled={!canExport}>{copy.copy}</Button>
            <Button variant="secondary" onClick={download} disabled={!canExport}>{copy.download}</Button>
            <Button variant="ghost" onClick={reset} disabled={!canExport && !sel.businessType}>{copy.reset}</Button>
          </div>
        </div>

        <p className={styles.notice} role="status">
          {notice?.text}
          {notice?.undo ? (
            <>
              {' '}
              <button type="button" className={styles.undo} onClick={() => { setSelection(notice.undo!); setNotice(null); }}>{copy.undo}</button>
            </>
          ) : null}
        </p>
        {fallbackText ? (
          <textarea ref={fallbackRef} className={styles.fallback} readOnly value={fallbackText} rows={8} aria-label={copy.summaryTitle} />
        ) : null}
      </aside>
    </div>
  );
}
