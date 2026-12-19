'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import Icon from '../Icon';
import { form as copy } from '@/content/v2/contact';
import { whatsappHref } from '@/content/v2/site';
import {
  EMPTY_VALUES,
  HONEYPOT,
  LIMITS,
  PHONE_PREFIXES,
  PREFERENCES,
  SECTORS,
  SERVICES,
  STEPS,
  TIMINGS,
  validateAll,
  validateStep,
} from '@/lib/contact/fields';

// Modulo contatti in due passi (Prompt 38, punto 9). Un solo componente in tre
// forme: pagina /contatti, pannello laterale, scheda della CTA finale.
// - Passo 1 a tessere: settore, obiettivo, tempistica (precompilati dalla pagina).
// - Passo 2: recapiti, messaggio, privacy. Invio a /api/contact con reCAPTCHA v3.
// - cta: identificatore della CTA, in un campo nascosto del corpo, mai nell'URL.
// - Niente si salva finché il modulo non è inviato.
// - Eventi senza dati personali: modulo_passo1, modulo_inviato (solo con 200).

const ENDPOINT = '/api/contact';
const RECAPTCHA_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
const RECAPTCHA_ACTION = 'contact_form';

// Carica reCAPTCHA v3 una sola volta, alla prima interazione con il modulo.
let recaptchaLoading = null;
function loadRecaptcha() {
  if (!RECAPTCHA_KEY || typeof window === 'undefined') return Promise.resolve(null);
  if (window.grecaptcha?.execute) return Promise.resolve(window.grecaptcha);
  if (!recaptchaLoading) {
    recaptchaLoading = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_KEY)}`;
      script.async = true;
      script.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
      script.onerror = () => {
        recaptchaLoading = null;
        resolve(null);
      };
      document.head.appendChild(script);
    });
  }
  return recaptchaLoading;
}

// Token appena generato (due minuti, un solo uso). Senza token il server rifiuta.
async function recaptchaToken() {
  const timeout = new Promise((resolve) => setTimeout(() => resolve(''), 8000));
  const token = (async () => {
    const grecaptcha = await loadRecaptcha();
    if (!grecaptcha) return '';
    return grecaptcha.execute(RECAPTCHA_KEY, { action: RECAPTCHA_ACTION });
  })().catch(() => '');
  return Promise.race([token, timeout]);
}

const pagePath = () => (typeof window === 'undefined' ? '' : window.location.pathname);

const FIELD =
  'block w-full min-h-[46px] rounded-v2-tile border border-agria-border bg-agria-white px-3.5 py-2.5 text-base text-agria-graphite placeholder:text-agria-grey/70 focus:border-agria-green-dark focus:outline-none focus:ring-2 focus:ring-agria-green-dark/25 aria-[invalid=true]:border-[#b42318]';
const LABEL = 'mb-1.5 block text-sm font-medium text-agria-graphite';
const ERROR = 'mt-1.5 text-sm text-[#b42318]';

// Scelte esclusive con radio nativi: frecce per cambiare, Tab per uscire.
function Choices({ id, name, legend, options, value, onChange, error, pills = false }) {
  return (
    <fieldset id={id} aria-describedby={error ? `${id}-error` : undefined} className="min-w-0">
      <legend className="mb-2.5 text-base font-medium text-agria-graphite">{legend}</legend>
      <div className={pills ? 'flex flex-wrap gap-2' : 'grid grid-cols-2 gap-2 sm:grid-cols-3'}>
        {options.map((option) => {
          const item = typeof option === 'string' ? { value: option } : option;
          const checked = value === item.value;
          return (
            <label
              key={item.value}
              className={`relative flex cursor-pointer items-center gap-2.5 rounded-v2-tile border text-sm leading-snug transition-colors focus-within:ring-2 focus-within:ring-agria-green-dark focus-within:ring-offset-1 ${
                pills ? 'min-h-[44px] px-3.5 py-2' : 'min-h-[56px] px-3 py-2.5'
              } ${
                checked
                  ? 'border-agria-green-dark bg-agria-green-bright/25 text-agria-ink'
                  : 'border-agria-border bg-agria-white text-agria-graphite hover:border-agria-grey/60'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={item.value}
                checked={checked}
                onChange={() => onChange(item.value)}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
              {item.icon && !pills && (
                <span aria-hidden="true" className="shrink-0 text-agria-green-dark">
                  <Icon name={item.icon} size={20} />
                </span>
              )}
              <span className="min-w-0">
                <span className="block font-medium">{item.label || item.value}</span>
                {item.hint && <span className="mt-0.5 hidden text-xs text-agria-grey sm:block">{item.hint}</span>}
              </span>
            </label>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className={ERROR}>
          {error}
        </p>
      )}
    </fieldset>
  );
}

function Steps({ items }) {
  return (
    <ol className="space-y-3">
      {items.map((item, i) => (
        <li key={item.title} className="flex gap-3">
          <span className="mt-0.5 font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
          <span className="text-[0.9375rem] leading-snug text-agria-grey">
            <span className="font-medium text-agria-graphite">{item.title}</span> {item.text}
          </span>
        </li>
      ))}
    </ol>
  );
}

/**
 * @param {Object} props
 * @param {'page'|'drawer'|'card'} [props.variant]
 * @param {string} [props.cta]      identificatore della CTA di partenza
 * @param {string} [props.sector]   valore di SECTORS precompilato
 * @param {string} [props.goal]     valore di SERVICES precompilato
 * @param {boolean} [props.autoFocus] porta il focus al titolo all'apertura (pannello)
 */
export default function ContactForm({ variant = 'page', cta = '', sector = '', goal = '', autoFocus = false }) {
  const baseId = useId();
  const fid = (name) => `${baseId}-${name}`;
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(() => ({
    ...EMPTY_VALUES,
    settore: SECTORS.some((s) => s.value === sector) ? sector : '',
    servizio: SERVICES.some((s) => s.value === goal) ? goal : '',
  }));
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error | done
  const [serverMessage, setServerMessage] = useState(null);
  const sendingRef = useRef(false);
  const submissionIdRef = useRef(null);
  const titleRef = useRef(null);
  const successRef = useRef(null);
  const movedRef = useRef(autoFocus);

  // identificativo della richiesta: il server lo usa per scartare i doppi invii
  useEffect(() => {
    submissionIdRef.current =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  }, []);

  useEffect(() => {
    if (!movedRef.current) return;
    // il titolo del passo torna in vista sotto la barra fissa (pagina o pannello)
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: 'nearest' });
  }, [step, variant]);

  useEffect(() => {
    if (status === 'done') successRef.current?.focus();
  }, [status]);

  const eventProps = () => ({ ...(cta ? { cta } : {}), pagina: pagePath() });

  function set(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }
    if (status === 'error') setStatus('idle');
  }

  function focusFirstError(found) {
    const first = STEPS.flatMap((s) => s.fields).find((field) => found[field]);
    if (!first) return;
    const target = document.getElementById(fid(first));
    const focusable = target?.matches('input, select, textarea') ? target : target?.querySelector('input, select, textarea');
    focusable?.focus();
  }

  function goTo(index) {
    movedRef.current = true;
    setStep(index);
  }

  function next() {
    const found = validateStep(values, 0);
    setErrors(found);
    if (Object.keys(found).length) {
      focusFirstError(found);
      return;
    }
    track('modulo_passo1', eventProps());
    goTo(1);
  }

  async function submit(event) {
    event.preventDefault();
    if (step === 0) {
      next();
      return;
    }
    if (sendingRef.current || status === 'done') return;

    const found = validateAll(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const firstStep = STEPS.findIndex((s) => s.fields.some((field) => found[field]));
      if (firstStep !== step) goTo(firstStep);
      else focusFirstError(found);
      return;
    }

    sendingRef.current = true;
    setStatus('sending');
    try {
      const token = await recaptchaToken();
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          cta,
          submissionId: submissionIdRef.current,
          pageUri: window.location.origin + window.location.pathname,
          recaptchaToken: token,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerMessage(data.message || null);
        setStatus('error');
        sendingRef.current = false;
        return;
      }
      track('modulo_inviato', eventProps());
      setStatus('done');
    } catch {
      setServerMessage(null);
      setStatus('error');
      sendingRef.current = false;
    }
  }

  const sending = status === 'sending';
  const hasErrors = Object.keys(errors).length > 0;
  const shell = variant === 'drawer' ? '' : 'rounded-v2-panel border border-agria-border bg-agria-white p-5 sm:p-8';
  const TitleTag = variant === 'page' ? 'h2' : 'h3';

  if (status === 'done') {
    const done = copy.success;
    const project = done.project[values.settore] || done.project.default;
    return (
      <div className={shell}>
        <div ref={successRef} tabIndex={-1} role="status" className="outline-none">
          <span aria-hidden="true" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-agria-green-bright text-agria-ink">
            <Icon name="check" size={22} />
          </span>
          <TitleTag className="mt-4 text-v2-h3 text-agria-graphite">{done.title(values.nome.trim())}</TitleTag>
          <p className="mt-4 flex items-center gap-3 text-base text-agria-graphite">
            <Image
              src={done.callerPhoto.src}
              alt={done.callerPhoto.alt}
              width={done.callerPhoto.width}
              height={done.callerPhoto.height}
              sizes="48px"
              className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
            />
            {done.caller}
          </p>
          <div className="mt-6 border-t border-agria-border pt-6">
            <Steps items={done.steps} />
          </div>
          <div className="mt-7 flex flex-col items-start gap-4">
            <a
              href={whatsappHref(pagePath())}
              target="_blank"
              rel="noopener noreferrer"
              data-kind="whatsapp"
              data-cta="modulo-inviato"
              className="v2-btn v2-btn-secondary"
            >
              {done.whatsapp}
            </a>
            <Link href={project.href} className="v2-link">
              {project.label} <span aria-hidden="true" className="v2-arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const s1 = copy.step1;
  const s2 = copy.step2;
  const input = (name, { type = 'text', autoComplete, inputMode, placeholder, half = true } = {}) => (
    <div className={half ? '' : 'sm:col-span-2'}>
      <label htmlFor={fid(name)} className={LABEL}>
        {s2.labels[name]}
      </label>
      <input
        id={fid(name)}
        name={name}
        type={type}
        value={values[name]}
        onChange={(event) => set(name, event.target.value)}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        maxLength={LIMITS[name]}
        required
        aria-invalid={errors[name] ? 'true' : undefined}
        aria-describedby={errors[name] ? `${fid(name)}-error` : undefined}
        className={FIELD}
      />
      {errors[name] && (
        <p id={`${fid(name)}-error`} className={ERROR}>
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <div className={shell}>
      <form noValidate onSubmit={submit} onFocusCapture={loadRecaptcha} onPointerDownCapture={loadRecaptcha} aria-labelledby={fid('title')}>
        <div className="flex items-baseline justify-between gap-4">
          <TitleTag id={fid('title')} ref={titleRef} tabIndex={-1} className="scroll-mt-28 text-v2-h3 text-agria-graphite outline-none">
            {step === 0 ? s1.title : s2.title}
          </TitleTag>
          <p className="shrink-0 font-agria-mono text-xs uppercase tracking-[0.08em] text-agria-grey" aria-live="polite">
            {copy.progress(step + 1)}
          </p>
        </div>
        <div aria-hidden="true" className="mt-4 grid grid-cols-2 gap-1.5">
          <span className="h-1 rounded-full bg-agria-green-dark" />
          <span className={`h-1 rounded-full ${step === 1 ? 'bg-agria-green-dark' : 'bg-agria-border'}`} />
        </div>

        <noscript>
          <p className="mt-5 rounded-v2-tile bg-agria-offwhite p-4 text-sm text-agria-graphite">{copy.noScript}</p>
        </noscript>

        {hasErrors && (
          <p role="alert" className="mt-5 text-sm font-medium text-[#b42318]">
            {copy.errorSummary}
          </p>
        )}

        {step === 0 && (
          <div className="mt-6 space-y-7">
            <Choices id={fid('settore')} name="settore" legend={s1.settore} options={SECTORS} value={values.settore} onChange={(v) => set('settore', v)} error={errors.settore} />
            <Choices id={fid('servizio')} name="servizio" legend={s1.servizio} options={SERVICES} value={values.servizio} onChange={(v) => set('servizio', v)} error={errors.servizio} />
            <Choices id={fid('tempistica')} name="tempistica" legend={s1.tempistica} options={TIMINGS} value={values.tempistica} onChange={(v) => set('tempistica', v)} error={errors.tempistica} pills />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" className="v2-btn v2-btn-primary">
                {s1.next}
                <span aria-hidden="true" className="v2-arrow">→</span>
              </button>
              <p className="text-sm text-agria-grey">{s1.note}</p>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="mt-6">
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {input('nome', { autoComplete: 'given-name' })}
              {input('cognome', { autoComplete: 'family-name' })}
              {input('azienda', { autoComplete: 'organization', placeholder: s2.placeholders.azienda, half: false })}
              {input('email', { type: 'email', autoComplete: 'email', inputMode: 'email' })}
              <div>
                <label htmlFor={fid('telefono')} className={LABEL}>
                  {s2.labels.telefono}
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label={s2.labels.prefisso}
                    name="prefisso"
                    value={values.prefisso}
                    onChange={(event) => set('prefisso', event.target.value)}
                    autoComplete="tel-country-code"
                    className={`${FIELD} !w-[6.75rem] shrink-0 !px-2`}
                  >
                    {PHONE_PREFIXES.map((prefix) => (
                      <option key={prefix.value} value={prefix.value} label={prefix.label}>
                        {prefix.value}
                      </option>
                    ))}
                  </select>
                  <input
                    id={fid('telefono')}
                    name="telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel-national"
                    value={values.telefono}
                    onChange={(event) => set('telefono', event.target.value)}
                    required
                    aria-invalid={errors.telefono ? 'true' : undefined}
                    aria-describedby={errors.telefono ? `${fid('telefono')}-error` : undefined}
                    className={FIELD}
                  />
                </div>
                {errors.telefono && (
                  <p id={`${fid('telefono')}-error`} className={ERROR}>
                    {errors.telefono}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6">
              <Choices
                id={fid('preferenza')}
                name="preferenza"
                legend={s2.labels.preferenza}
                options={PREFERENCES}
                value={values.preferenza}
                onChange={(v) => set('preferenza', v)}
                error={errors.preferenza}
                pills
              />
            </div>

            <div className="mt-6">
              <label htmlFor={fid('messaggio')} className={LABEL}>
                {s2.labels.messaggio} <span className="font-normal text-agria-grey">· {s2.optional}</span>
              </label>
              <textarea
                id={fid('messaggio')}
                name="messaggio"
                rows={3}
                value={values.messaggio}
                onChange={(event) => set('messaggio', event.target.value)}
                maxLength={LIMITS.messaggio}
                placeholder={s2.placeholders.messaggio}
                aria-invalid={errors.messaggio ? 'true' : undefined}
                className={FIELD}
              />
              {errors.messaggio && <p className={ERROR}>{errors.messaggio}</p>}
            </div>

            {/* campo trappola per i bot: nascosto a persone e tecnologie assistive */}
            <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label>
                Sito web
                <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" value={values[HONEYPOT]} onChange={(event) => set(HONEYPOT, event.target.value)} />
              </label>
            </div>

            <div className="mt-6" id={fid('privacy')}>
              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-agria-graphite">
                <input
                  type="checkbox"
                  name="privacy"
                  checked={values.privacy}
                  onChange={(event) => set('privacy', event.target.checked)}
                  required
                  aria-invalid={errors.privacy ? 'true' : undefined}
                  aria-describedby={errors.privacy ? `${fid('privacy')}-error` : undefined}
                  className="mt-0.5 h-5 w-5 shrink-0 rounded border-agria-border accent-[#3A6E44]"
                />
                <span>
                  {s2.privacy.before}
                  <Link href={s2.privacy.href} target="_blank" className="font-medium text-agria-green-dark underline underline-offset-2">
                    {s2.privacy.link}
                  </Link>
                  {s2.privacy.after}
                </span>
              </label>
              {errors.privacy && (
                <p id={`${fid('privacy')}-error`} className={ERROR}>
                  {errors.privacy}
                </p>
              )}
            </div>

            {status === 'error' && (
              <p role="alert" className="mt-5 rounded-v2-tile bg-[#fdf1f0] p-4 text-sm text-[#8f1d13]">
                {serverMessage || copy.sendError}
              </p>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button type="submit" disabled={sending} className="v2-btn v2-btn-primary disabled:cursor-wait disabled:opacity-70">
                {sending ? s2.sending : s2.submit}
                {!sending && <span aria-hidden="true" className="v2-arrow">→</span>}
              </button>
              <button type="button" onClick={() => goTo(0)} disabled={sending} className="v2-btn v2-btn-secondary">
                {s2.back}
              </button>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-agria-grey">
              {copy.recaptcha.before}
              <a href={copy.recaptcha.privacyHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {copy.recaptcha.privacy}
              </a>
              {copy.recaptcha.middle}
              <a href={copy.recaptcha.termsHref} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                {copy.recaptcha.terms}
              </a>
              {copy.recaptcha.after}
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
