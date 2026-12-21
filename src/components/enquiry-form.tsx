'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  categories,
  categoryLabels,
  sectors,
  site,
  type Category,
} from '@/lib/content';
import { fields } from '@/lib/fields';
type Props = {
  initialCategory: Category;
  sourcePath: string;
  initialSector?: string;
  initialFocus?: string;
  selector?: boolean;
};
export function EnquiryForm({
  initialCategory,
  sourcePath,
  initialSector = '',
  initialFocus = '',
  selector = false,
}: Props) {
  const [category, setCategory] = useState(initialCategory);
  const [prefill, setPrefill] = useState({
    sector: initialSector,
    focus: initialFocus,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState('');
  const summary = useRef<HTMLDivElement>(null);
  const success = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (error) summary.current?.focus();
  }, [error]);
  useEffect(() => {
    if (reference) success.current?.focus();
  }, [reference]);
  const attempt = useRef<{ body: string; id: string } | null>(null);
  function changeCategory(value: string) {
    if (!categories.includes(value as Category)) return;
    setCategory(value as Category);
    setPrefill({ sector: '', focus: '' });
    setErrors({});
    setError('');
    setReference('');
    attempt.current = null;
    if (selector) {
      const url = new URL(window.location.href);
      url.searchParams.set('type', value);
      url.searchParams.delete('sector');
      url.searchParams.delete('focus');
      window.history.replaceState(null, '', url);
    }
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = new FormData(event.currentTarget);
    const details = Object.fromEntries(
      fields[category].map((f) => [
        f.key,
        f.kind === 'checkbox'
          ? form.get(`details.${f.key}`) === 'on'
          : String(form.get(`details.${f.key}`) ?? ''),
      ]),
    );
    const payload = {
      category,
      sourcePath,
      details,
      ...Object.fromEntries(
        [
          'name',
          'email',
          'phone',
          'organisation',
          'city',
          'country',
          'message',
          'website',
        ].map((k) => [k, String(form.get(k) ?? '')]),
      ),
      privacyAcknowledged: form.get('privacyAcknowledged') === 'on',
    };
    const body = JSON.stringify(payload);
    if (!attempt.current || attempt.current.body !== body)
      attempt.current = { body, id: crypto.randomUUID() };
    setPending(true);
    setError('');
    setErrors({});
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, submissionId: attempt.current.id }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(
          typeof result.error === 'string' ? result.error : 'Please try again.',
        );
        setErrors(result.fields ?? {});
        return;
      }
      if (
        typeof result.reference !== 'string' ||
        !/^PS-[A-F0-9]{24}$/.test(result.reference)
      )
        throw new Error('Invalid response');
      setReference(result.reference);
    } catch {
      setError(
        'The connection was interrupted. Your entries are still here. Please retry the same enquiry.',
      );
    } finally {
      setPending(false);
    }
  }
  const inputProps = (name: string) => ({
    id: name,
    name,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const fieldError = (name: string) =>
    errors[name] ? (
      <span className="field-error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null;
  return (
    <section
      className="enquiry-section"
      id="enquiry"
      aria-labelledby="enquiry-title"
    >
      <div className="form-intro">
        <p className="eyebrow">Let’s start with what you know</p>
        <h2 id="enquiry-title">
          {categoryLabels[category]}
          {category === 'general' ? '' : ' enquiry'}
        </h2>
        <p>
          Tell us what you need and where. Estimates are welcome. Leave any
          optional field blank if you do not have the information. Required
          fields are marked with an asterisk.
        </p>
        <p>
          Prefer to discuss another project?{' '}
          <Link href="/contact">Choose an enquiry category</Link>.
        </p>
      </div>
      <div className="form-panel">
        {selector && (
          <div className="category-select">
            <label htmlFor="category">What would you like to discuss?</label>
            <select
              id="category"
              value={category}
              disabled={pending}
              onChange={(e) => changeCategory(e.target.value)}
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {categoryLabels[c]}
                </option>
              ))}
            </select>
          </div>
        )}
        {category === 'aviation' && (
          <aside className="notice" aria-label="Aviation enquiry information">
            <strong>Coordination, with clarity.</strong>
            <p>{site.aviationDisclosure}</p>
          </aside>
        )}
        {reference ? (
          <div className="success" role="status" tabIndex={-1} ref={success}>
            <h3>Enquiry received.</h3>
            <p>{site.thanks}</p>
            <p>
              Your reference is <strong>{reference}</strong>. Please keep it for
              follow-up.
            </p>
            {category === 'aviation' && <p>{site.aviationThanks}</p>}
            <button
              className="button"
              onClick={() => {
                setReference('');
                attempt.current = null;
              }}
            >
              Start a new enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate aria-busy={pending}>
            {error && (
              <div
                className="error-summary"
                role="alert"
                aria-labelledby="enquiry-errors"
                tabIndex={-1}
                ref={summary}
              >
                <h3 id="enquiry-errors">Please check your enquiry</h3>
                <p>{error}</p>
                {Object.keys(errors).length > 0 && (
                  <ul>
                    {Object.entries(errors).map(([key, value]) => (
                      <li key={key}>
                        <a
                          href={`#${key}`}
                          onClick={() => document.getElementById(key)?.focus()}
                        >
                          {value}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
            <fieldset disabled={pending}>
              <legend>Your details</legend>
              <div className="form-grid">
                {[
                  { name: 'name', label: 'Full name *', auto: 'name' },
                  { name: 'email', label: 'Email address *', auto: 'email' },
                  {
                    name: 'organisation',
                    label: 'Organisation (optional)',
                    auto: 'organization',
                  },
                  { name: 'phone', label: 'Phone (optional)', auto: 'tel' },
                  {
                    name: 'city',
                    label: 'City / state (optional)',
                    auto: 'address-level2',
                  },
                  {
                    name: 'country',
                    label: 'Country (optional)',
                    auto: 'country-name',
                  },
                ].map((f) => (
                  <div className="field" key={f.name}>
                    <label htmlFor={f.name}>{f.label}</label>
                    <input
                      {...inputProps(f.name)}
                      type={
                        f.name === 'email'
                          ? 'email'
                          : f.name === 'phone'
                            ? 'tel'
                            : 'text'
                      }
                      autoComplete={f.auto}
                      maxLength={
                        f.name === 'email' ? 254 : f.name === 'phone' ? 50 : 160
                      }
                      required={['name', 'email'].includes(f.name)}
                    />
                    {fieldError(f.name)}
                  </div>
                ))}
              </div>
            </fieldset>
            <details
              className="optional-details"
              key={category}
              open={
                category === 'aviation' ||
                category === 'general' ||
                !!prefill.sector ||
                !!prefill.focus ||
                Object.keys(errors).some((key) => key.startsWith('details.'))
              }
            >
              <summary>
                Add{' '}
                {category === 'aviation'
                  ? 'travel details and sharing preference'
                  : 'project details'}{' '}
                (optional)
              </summary>
              <fieldset disabled={pending}>
                <legend>
                  About your {category === 'aviation' ? 'journey' : 'project'}{' '}
                  <span>(optional)</span>
                </legend>
                <div className="form-grid">
                  {fields[category].map((f) => {
                    const name = `details.${f.key}`;
                    return (
                      <div
                        key={name}
                        className={`field ${f.kind === 'checkbox' ? 'full checkbox-field' : ''}`}
                      >
                        {f.kind === 'checkbox' ? (
                          <label>
                            <input {...inputProps(name)} type="checkbox" />
                            {f.label}
                          </label>
                        ) : (
                          <>
                            <label htmlFor={name}>{f.label}</label>
                            {f.kind === 'select' ? (
                              <select
                                {...inputProps(name)}
                                defaultValue={
                                  f.key === 'sector'
                                    ? prefill.sector
                                    : f.key === 'focus'
                                      ? prefill.focus
                                      : ''
                                }
                              >
                                <option value="">Select if known</option>
                                {f.options?.map((o) => (
                                  <option value={o} key={o}>
                                    {f.key === 'sector'
                                      ? (sectors.find((s) => s.slug === o)
                                          ?.title ??
                                        (
                                          {
                                            minerals: 'Minerals projects',
                                            trade:
                                              'Manufacturing, packaging and trade',
                                            ventures: 'Joint ventures',
                                            agriculture:
                                              'Agriculture and food distribution',
                                            aviation:
                                              'Aviation and travel coordination',
                                          } as Record<string, string>
                                        )[o] ??
                                        o)
                                      : o}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                {...inputProps(name)}
                                type={f.kind === 'number' ? 'number' : 'text'}
                                maxLength={400}
                                min={
                                  f.kind === 'number'
                                    ? f.allowZero
                                      ? 0
                                      : f.integer
                                        ? 1
                                        : 0.001
                                    : undefined
                                }
                                max={f.max ?? 10000000}
                                step={f.integer ? 1 : 'any'}
                              />
                            )}
                          </>
                        )}
                        {f.hint && <small>{f.hint}</small>}
                        {fieldError(name)}
                      </div>
                    );
                  })}
                </div>
              </fieldset>
            </details>
            <div className="field">
              <label htmlFor="message">Message *</label>
              <textarea
                {...inputProps('message')}
                rows={5}
                minLength={20}
                maxLength={4000}
                required
                disabled={pending}
              />
              <small>
                Tell us what you need and how Purple Spider can help. At least
                20 characters. Please leave out sensitive personal information.
              </small>
              {fieldError('message')}
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="website">Leave this field empty</label>
              <input
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>
            <div className="checkbox-field">
              <label>
                <input
                  {...inputProps('privacyAcknowledged')}
                  type="checkbox"
                  required
                  disabled={pending}
                />
                <span>
                  {site.acknowledgement}{' '}
                  <Link href="/privacy" target="_blank">
                    Read the privacy notice (opens a new tab)
                  </Link>
                  .
                </span>
              </label>
              {fieldError('privacyAcknowledged')}
            </div>
            <button className="button submit" type="submit" disabled={pending}>
              {pending
                ? 'Sending your enquiry…'
                : error
                  ? 'Retry enquiry'
                  : 'Send enquiry'}
            </button>
            <span className="sr-only" role="status">
              {pending ? 'Submitting. Please wait.' : ''}
            </span>
          </form>
        )}
      </div>
    </section>
  );
}
