'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { builderCopy, businessTypes, capabilities } from '@/content/catalog/capabilities';
import { inquiryFormCopy as copy } from '@/content/pages/contact';
import { formatBrief, selectionFromQuery, toggleCapability } from '@/features/builder/selection';
import { setSelection, useBuilderSelection } from '@/features/builder/store';
import { INQUIRY_SCHEMA_VERSION, limits, primaryInterestOptions, PRIVACY_NOTICE_VERSION, validateInquiry, type InquiryFieldKey, type InquiryPayload } from '@/lib/inquiry-contract';
import styles from './InquiryForm.module.css';

type Status = 'idle' | 'pending' | 'error' | 'throttled';
const ERROR_ORDER: InquiryFieldKey[] = ['name', 'company', 'email', 'phone', 'primaryInterest', 'builderSelection', 'message', 'privacyAcknowledged'];
const fieldId = (k: InquiryFieldKey) => `inquiry-${k}`;

/**
 * Contact form (spec §11). Works without JavaScript (native POST to the same endpoint, 303 to
 * the thank-you page); with JavaScript it validates inline, keeps every value on failure and
 * reuses the idempotency key when the same content is retried after a network error.
 */
export function InquiryForm({ preview }: { preview: boolean }) {
  const router = useRouter();
  const selection = useBuilderSelection();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<InquiryFieldKey[]>([]);
  const summaryRef = useRef<HTMLDivElement>(null);
  const lastAttempt = useRef<{ fingerprint: string; requestId: string } | null>(null);

  // Builder handoff: a valid explicit query selection wins over stored state (spec §10.2).
  useEffect(() => {
    const fromQuery = selectionFromQuery(window.location.search);
    if (fromQuery) setSelection(fromQuery);
  }, []);

  const has = (k: InquiryFieldKey) => errors.includes(k);
  const describedBy = (k: InquiryFieldKey, hint?: boolean) => [hint ? `${fieldId(k)}-hint` : '', has(k) ? `${fieldId(k)}-error` : ''].filter(Boolean).join(' ') || undefined;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'pending') return;
    const fd = new FormData(e.currentTarget);
    const str = (k: string) => String(fd.get(k) ?? '');
    const fields = {
      name: str('name'),
      company: str('company'),
      email: str('email'),
      phone: str('phone'),
      primaryInterest: str('primaryInterest'),
      message: str('message'),
      privacyAcknowledged: fd.get('privacyAcknowledged') === 'true',
    };
    const invalid = validateInquiry(fields);
    setErrors(invalid);
    if (invalid.length) {
      setStatus('idle');
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const builderSelection = selection.businessType || selection.capabilities.length ? { ...selection } : null;
    const fingerprint = JSON.stringify([fields, builderSelection]);
    const requestId = lastAttempt.current?.fingerprint === fingerprint ? lastAttempt.current.requestId : crypto.randomUUID();
    lastAttempt.current = { fingerprint, requestId };
    const payload: InquiryPayload = {
      schemaVersion: INQUIRY_SCHEMA_VERSION,
      requestId,
      ...fields,
      builderSelection,
      privacyNoticeVersion: PRIVACY_NOTICE_VERSION,
      website: str('website'),
    };

    setStatus('pending');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.status === 202) {
        router.push('/contact/thank-you');
        return;
      }
      if (res.status === 422) {
        const body = (await res.json().catch(() => null)) as { fields?: InquiryFieldKey[] } | null;
        setErrors(body?.fields?.length ? body.fields : []);
        setStatus(body?.fields?.length ? 'idle' : 'error');
        lastAttempt.current = null;
        requestAnimationFrame(() => summaryRef.current?.focus());
        return;
      }
      setStatus(res.status === 429 ? 'throttled' : 'error');
      if (res.status !== 503) lastAttempt.current = null; // only retry-safe failures keep the key
    } catch {
      setStatus('error'); // network failure: same content retries with the same key
    }
  }

  const sortedErrors = ERROR_ORDER.filter(has);

  return (
    <form action="/api/inquiries" method="post" noValidate onSubmit={onSubmit} className={styles.form} aria-describedby={preview ? 'inquiry-preview' : undefined}>
      {preview ? <p id="inquiry-preview" className={styles.preview}>{copy.previewNotice}</p> : null}

      <div ref={summaryRef} tabIndex={-1} className={styles.summary} hidden={sortedErrors.length === 0} aria-labelledby="inquiry-error-title">
        <p id="inquiry-error-title" className={styles.summaryTitle}>{copy.errorSummaryTitle}</p>
        <ul>
          {sortedErrors.map((k) => (
            <li key={k}><a href={`#${fieldId(k)}`}>{copy.errors[k]}</a></li>
          ))}
        </ul>
      </div>

      <input type="hidden" name="schemaVersion" value={INQUIRY_SCHEMA_VERSION} />
      <input type="hidden" name="privacyNoticeVersion" value={PRIVACY_NOTICE_VERSION} />

      <fieldset className={styles.fieldset}>
        <legend className="visually-hidden">{copy.legend}</legend>
        <div className={styles.row}>
          <Field id="name" label={copy.fields.name.label} required error={has('name') ? copy.errors.name : null}>
            <input id={fieldId('name')} name="name" type="text" autoComplete="name" required maxLength={limits.name.max} aria-invalid={has('name') || undefined} aria-describedby={describedBy('name')} />
          </Field>
          <Field id="company" label={copy.fields.company.label} hint={copy.fields.company.hint} error={has('company') ? copy.errors.company : null}>
            <input id={fieldId('company')} name="company" type="text" autoComplete="organization" maxLength={limits.company.max} aria-invalid={has('company') || undefined} aria-describedby={describedBy('company', true)} />
          </Field>
        </div>
        <div className={styles.row}>
          <Field id="email" label={copy.fields.email.label} required error={has('email') ? copy.errors.email : null}>
            <input id={fieldId('email')} name="email" type="email" autoComplete="email" inputMode="email" required maxLength={limits.email.max} aria-invalid={has('email') || undefined} aria-describedby={describedBy('email')} />
          </Field>
          <Field id="phone" label={copy.fields.phone.label} hint={copy.fields.phone.hint} error={has('phone') ? copy.errors.phone : null}>
            <input id={fieldId('phone')} name="phone" type="tel" autoComplete="tel" maxLength={limits.phone.max} aria-invalid={has('phone') || undefined} aria-describedby={describedBy('phone', true)} />
          </Field>
        </div>
        <Field id="primaryInterest" label={copy.fields.primaryInterest.label} hint={copy.fields.primaryInterest.hint} error={has('primaryInterest') ? copy.errors.primaryInterest : null}>
          <select id={fieldId('primaryInterest')} name="primaryInterest" defaultValue="" aria-invalid={has('primaryInterest') || undefined} aria-describedby={describedBy('primaryInterest', true)}>
            <option value="">{copy.fields.primaryInterest.placeholder}</option>
            {primaryInterestOptions.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
        </Field>
      </fieldset>

      <fieldset className={styles.requirements} id={fieldId('builderSelection')}>
        <legend className={styles.legend}>{copy.requirementsTitle}</legend>
        <div className={styles.reqGroup}>
          <p className={styles.reqLabel} id="inquiry-business-label">{copy.businessTypeLabel}</p>
          <div className={styles.pills} role="radiogroup" aria-labelledby="inquiry-business-label">
            {businessTypes.map((b) => (
              <label key={b.id} className={styles.pill}>
                <input type="radio" name="businessType" value={b.id} checked={selection.businessType === b.id} onChange={() => setSelection((s) => ({ ...s, businessType: b.id }))} />
                <span>{b.label}</span>
              </label>
            ))}
          </div>
        </div>
        <div className={styles.reqGroup}>
          <p className={styles.reqLabel}>{builderCopy.capabilitiesLegend}</p>
          <div className={styles.pills}>
            {capabilities.map((c) => (
              <label key={c.id} className={styles.pill}>
                <input type="checkbox" name="capabilities" value={c.id} checked={selection.capabilities.includes(c.id)} onChange={() => setSelection((s) => toggleCapability(s, c.id))} />
                <span>{c.label}</span>
              </label>
            ))}
          </div>
        </div>
        {selection.capabilities.length ? (
          <details className={styles.briefPreview}>
            <summary>{builderCopy.summaryTitle}</summary>
            <pre>{formatBrief(selection)}</pre>
          </details>
        ) : (
          <p className={styles.hint}>{copy.requirementsEmpty}</p>
        )}
        {has('builderSelection') ? <p className={styles.error} id={`${fieldId('builderSelection')}-error`}>{copy.errors.builderSelection}</p> : null}
      </fieldset>

      <Field id="message" label={copy.fields.message.label} required hint={copy.fields.message.hint} error={has('message') ? copy.errors.message : null}>
        <textarea id={fieldId('message')} name="message" rows={7} required maxLength={limits.message.max} aria-invalid={has('message') || undefined} aria-describedby={describedBy('message', true)} />
      </Field>

      {/* Honeypot: off-screen, not focusable, hidden from assistive technology. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="inquiry-website">{copy.fields.honeypot.label}</label>
        <input id="inquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className={styles.consent}>
        <label className={styles.check}>
          <input id={fieldId('privacyAcknowledged')} type="checkbox" name="privacyAcknowledged" value="true" required aria-invalid={has('privacyAcknowledged') || undefined} aria-describedby={describedBy('privacyAcknowledged')} />
          <span className={styles.box} aria-hidden="true"><Icon name="check" size={16} /></span>
          <span>
            {copy.fields.privacy.label} <Link href="/privacy">{copy.fields.privacy.link}</Link>
          </span>
        </label>
        {has('privacyAcknowledged') ? <p className={styles.error} id={`${fieldId('privacyAcknowledged')}-error`}>{copy.errors.privacyAcknowledged}</p> : null}
      </div>

      <div className={styles.submitRow}>
        <Button type="submit" size="lg" icon={status === 'pending' ? null : 'arrow-right'} aria-disabled={status === 'pending' || undefined}>
          {status === 'pending' ? copy.pending : copy.submit}
        </Button>
        <p className={styles.status} role="status" aria-live="polite">
          {status === 'error' ? copy.error : status === 'throttled' ? copy.throttled : status === 'pending' ? copy.pending : ''}
        </p>
      </div>
    </form>
  );
}

function Field({ id, label, hint, required, error, children }: { id: InquiryFieldKey; label: string; hint?: string; required?: boolean; error: string | null; children: ReactNode }) {
  return (
    <div className={styles.field} data-invalid={error ? true : undefined}>
      <label htmlFor={fieldId(id)} className={styles.label}>
        {label}
        {required ? <span className={styles.required}> ({copy.required.toLowerCase()})</span> : null}
      </label>
      {hint ? <p className={styles.hint} id={`${fieldId(id)}-hint`}>{hint}</p> : null}
      {children}
      {error ? <p className={styles.error} id={`${fieldId(id)}-error`}>{error}</p> : null}
    </div>
  );
}
