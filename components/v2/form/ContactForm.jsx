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
} from '@/lib/contact/fields';

// Modulo contatti a domande. Un solo componente in tre forme: pagina /contatti,
// finestra al centro dello schermo, scheda della CTA finale.
// - Tre domande, una per schermata: settore, obiettivo, tempistica. Quelle a cui
//   ha già risposto la pagina (settore o servizio) si saltano e restano
//   modificabili prima dell'invio.
// - Recapiti, messaggio, privacy. Invio a /api/contact con reCAPTCHA v3.
// - cta: identificatore della CTA, in un campo nascosto del corpo, mai nell'URL.
// - Niente si salva finché il modulo non è inviato.
// - Eventi senza dati personali: modulo_passo1 (finite le domande), modulo_inviato
//   (solo con 200).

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

// Scelta tra due opzioni nei recapiti: radio nativi con l'aspetto di pulsanti.
function Preference({ id, name, legend, options, value, onChange }) {
  return (
    <fieldset id={id} className="min-w-0">
      <legend className={LABEL}>{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((item) => {
          const checked = value === item.value;
          return (
            <label
              key={item.value}
              className={`relative flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-v2-tile border px-3.5 py-2 text-[0.9375rem] font-medium leading-snug transition-colors focus-within:ring-2 focus-within:ring-agria-green-dark focus-within:ring-offset-1 ${
                checked ? 'border-agria-green-dark bg-agria-green-bright/15' : 'border-agria-border bg-agria-white hover:border-agria-green-dark'
              }`}
            >
              <input type="radio" name={name} value={item.value} checked={checked} onChange={() => onChange(item.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
              <Dot on={checked} />
              {item.value}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

// Cerchio di selezione: vuoto, si riempie con la spunta
function Dot({ on }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${
        on ? 'border-agria-green-dark bg-agria-green-dark text-agria-white' : 'border-agria-grey/45 bg-agria-white text-transparent group-hover:border-agria-green-dark'
      }`}
    >
      <Icon name="check" size={14} strokeWidth={2.4} />
    </span>
  );
}

// Una domanda per schermata. Ogni risposta è un pulsante: il cerchio a destra
// dice che si può scegliere, il tocco seleziona e porta alla domanda successiva.
function Question({ options, value, onPick, labelledBy, single }) {
  return (
    <div role="group" aria-labelledby={labelledBy} className={`grid gap-2 ${single ? '' : 'sm:grid-cols-2'}`}>
      {options.map((option) => {
        const item = typeof option === 'string' ? { value: option } : option;
        const on = value === item.value;
        return (
          <button
            key={item.value}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(item.value)}
            className={`v2-focus group flex min-h-[60px] w-full items-center gap-3 rounded-v2-card border p-2.5 pr-3.5 text-left ${single ? '' : 'sm:last:odd:col-span-2'} transition-[border-color,background-color,box-shadow] duration-150 ${
              on ? 'border-agria-green-dark bg-agria-green-bright/15' : 'border-agria-border bg-agria-white hover:border-agria-green-dark'
            }`}
          >
            {item.icon && (
              <span aria-hidden="true" className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile transition-colors ${on ? 'bg-agria-green-dark text-agria-white' : 'bg-agria-offwhite text-agria-green-dark'}`}>
                <Icon name={item.icon} size={22} />
              </span>
            )}
            <span className={`min-w-0 flex-1 ${item.icon ? '' : 'pl-1.5'}`}>
              <span className="block text-[0.9375rem] font-medium leading-snug text-agria-graphite sm:text-base">{item.label || item.value}</span>
              {item.hint && <span className="block text-[0.8125rem] leading-snug text-agria-grey">{item.hint}</span>}
            </span>
            <Dot on={on} />
          </button>
        );
      })}
    </div>
  );
}

const QUESTIONS = { settore: SECTORS, servizio: SERVICES, tempistica: TIMINGS };
const LAST = STEPS.length - 1;
const labelOf = (name, value) => {
  const item = QUESTIONS[name].find((option) => (option.value || option) === value);
  return item?.label || item?.value || item;
};
// primo passo ancora senza risposta a partire da un passo dato
const firstOpen = (values, from = 0) => {
  const index = STEPS.findIndex((s, i) => i >= from && i < LAST && !values[s.key]);
  return index === -1 ? LAST : index;
};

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
 * @param {'page'|'dialog'|'card'} [props.variant]
 * @param {string} [props.cta]      identificatore della CTA di partenza
 * @param {string} [props.sector]   valore di SECTORS precompilato
 * @param {string} [props.goal]     valore di SERVICES precompilato
 * @param {boolean} [props.autoFocus] porta il focus al titolo all'apertura (finestra)
 */
export default function ContactForm({ variant = 'page', cta = '', sector = '', goal = '', autoFocus = false }) {
  const baseId = useId();
  const fid = (name) => `${baseId}-${name}`;
  const [values, setValues] = useState(() => ({
    ...EMPTY_VALUES,
    settore: SECTORS.some((s) => s.value === sector) ? sector : '',
    servizio: SERVICES.some((s) => s.value === goal) ? goal : '',
  }));
  const [step, setStep] = useState(() => firstOpen(values));
  // passi da mostrare: le risposte già date dalla pagina non si contano
  const [flow] = useState(() => STEPS.map((_, i) => i).filter((i) => i === LAST || !values[STEPS[i].key]));
  const position = flow.indexOf(step);
  const [writing, setWriting] = useState(false); // messaggio facoltativo aperto
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error | done
  const [serverMessage, setServerMessage] = useState(null);
  const sendingRef = useRef(false);
  const submissionIdRef = useRef(null);
  const titleRef = useRef(null);
  const successRef = useRef(null);
  const movedRef = useRef(autoFocus);
  const pickTimer = useRef(null);
  const passedRef = useRef(false);

  useEffect(() => () => clearTimeout(pickTimer.current), []);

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

  // il tocco segna la risposta, poi si passa avanti: un attimo per vedere la spunta
  function pick(name, value) {
    set(name, value);
    clearTimeout(pickTimer.current);
    pickTimer.current = setTimeout(() => {
      const index = firstOpen({ ...values, [name]: value }, 0);
      if (index === LAST && !passedRef.current) {
        passedRef.current = true;
        track('modulo_passo1', eventProps());
      }
      goTo(index);
    }, 220);
  }

  async function submit(event) {
    event.preventDefault();
    if (step !== LAST) return;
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
  const shell = variant === 'dialog' ? '' : 'h-full rounded-v2-panel border border-agria-border bg-agria-white p-5 sm:p-8';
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
              sizes="56px"
              className="h-14 w-14 shrink-0 rounded-full object-cover"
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

  const s2 = copy.step2;
  const name = STEPS[step].key;
  const question = step === LAST ? null : copy.questions[name];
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
        {variant === 'card' && <p className="mb-4 text-[1.0625rem] font-medium text-agria-green-dark">{copy.title}</p>}
        <div className="flex items-center gap-4">
          <div aria-hidden="true" className="flex flex-1 gap-1.5">
            {flow.map((index) => (
              <span key={index} className={`h-1 flex-1 rounded-full transition-colors duration-300 ${index <= step ? 'bg-agria-green-dark' : 'bg-agria-border'}`} />
            ))}
          </div>
          <p className="shrink-0 font-agria-mono text-xs text-agria-grey" aria-live="polite">
            {position === -1 ? copy.change : copy.progress(position + 1, flow.length)}
          </p>
        </div>
        {variant !== 'page' && position === 0 && step !== LAST && <p className="mt-5 text-[0.9375rem] leading-relaxed text-agria-grey">{copy.intro}</p>}
        <TitleTag id={fid('title')} ref={titleRef} tabIndex={-1} className="mt-5 scroll-mt-28 text-[1.5rem] font-medium leading-tight tracking-[-0.012em] text-agria-graphite outline-none sm:text-[1.75rem]">
          {question ? question.title : s2.title}
        </TitleTag>
        {question && <p className="mt-1.5 text-[0.9375rem] text-agria-grey">{question.hint}</p>}

        <noscript>
          <p className="mt-5 rounded-v2-tile bg-agria-offwhite p-4 text-sm text-agria-graphite">{copy.noScript}</p>
        </noscript>

        {hasErrors && (
          <p role="alert" className="mt-5 text-sm font-medium text-[#b42318]">
            {copy.errorSummary}
          </p>
        )}

        {question && (
          <div key={name} className="v2-question mt-5">
            <Question options={QUESTIONS[name]} value={values[name]} onPick={(value) => pick(name, value)} labelledBy={fid('title')} single={name === 'tempistica'} />
            {position > 0 && (
              <button type="button" onClick={() => goTo(flow[position - 1])} className="v2-focus mt-5 inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-[0.9375rem] font-medium text-agria-grey hover:text-agria-graphite">
                <span aria-hidden="true">←</span> {s2.back}
              </button>
            )}
          </div>
        )}

        {step === LAST && (
          <div className="v2-question mt-4">
            {/* riepilogo: ogni risposta riporta alla sua domanda */}
            <ul aria-label={copy.answers} className="mb-6 flex flex-wrap gap-1.5">
              {STEPS.slice(0, LAST).map((item, i) => (
                <li key={item.key}>
                  <button type="button" onClick={() => goTo(i)} className="v2-focus inline-flex min-h-[44px] items-center gap-2 rounded-full bg-agria-offwhite sm:min-h-[36px] px-3.5 text-sm font-medium text-agria-graphite hover:bg-agria-border">
                    <span className="text-agria-green-dark">
                      <Icon name="check" size={14} strokeWidth={2.2} />
                    </span>
                    {labelOf(item.key, values[item.key])}
                    <span className="sr-only">, {copy.change}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {input('nome', { autoComplete: 'given-name' })}
              {input('cognome', { autoComplete: 'family-name' })}
              {input('azienda', { autoComplete: 'organization', half: false })}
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

            <div className="mt-5">
              <Preference id={fid('preferenza')} name="preferenza" legend={s2.labels.preferenza} options={PREFERENCES} value={values.preferenza} onChange={(v) => set('preferenza', v)} />
            </div>

            <div className="mt-5">
              {writing || values.messaggio || errors.messaggio ? (
                <>
                  <label htmlFor={fid('messaggio')} className={LABEL}>
                    {s2.labels.messaggio} <span className="font-normal text-agria-grey">· {s2.optional}</span>
                  </label>
                  <textarea
                    id={fid('messaggio')}
                    name="messaggio"
                    rows={3}
                    autoFocus={writing}
                    value={values.messaggio}
                    onChange={(event) => set('messaggio', event.target.value)}
                    maxLength={LIMITS.messaggio}
                    placeholder={s2.placeholders.messaggio}
                    aria-invalid={errors.messaggio ? 'true' : undefined}
                    className={FIELD}
                  />
                  {errors.messaggio && <p className={ERROR}>{errors.messaggio}</p>}
                </>
              ) : (
                <button type="button" onClick={() => setWriting(true)} className="v2-focus inline-flex min-h-[44px] items-center gap-2 rounded-sm text-[0.9375rem] font-medium text-agria-green-dark hover:underline hover:underline-offset-4">
                  <Icon name="plus" size={18} /> {s2.addMessage}
                </button>
              )}
            </div>

            {/* campo trappola per i bot: nascosto a persone e tecnologie assistive */}
            <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
              <label>
                Sito web
                <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" value={values[HONEYPOT]} onChange={(event) => set(HONEYPOT, event.target.value)} />
              </label>
            </div>

            <div className="mt-3" id={fid('privacy')}>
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

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="submit" disabled={sending} className="v2-btn v2-btn-primary disabled:cursor-wait disabled:opacity-70">
                {sending ? s2.sending : s2.submit}
                {!sending && <span aria-hidden="true" className="v2-arrow">→</span>}
              </button>
              <button type="button" onClick={() => goTo(flow[position - 1] ?? LAST - 1)} disabled={sending} className="v2-btn v2-btn-secondary">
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
