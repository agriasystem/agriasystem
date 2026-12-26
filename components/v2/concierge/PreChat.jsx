'use client';

import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import Icon from '../Icon';
import { concierge } from '@/content/v2/concierge';
import { form as formCopy } from '@/content/v2/contact';
import { DEFAULT_PREFIX, HONEYPOT, LIMITS, PHONE_PREFIXES, SECTORS, validateFields } from '@/lib/contact/fields';
import { loadRecaptcha, newId } from '@/lib/contact/recaptcha-client';

const copy = concierge.prechat;
const FIELDS = ['nome', 'azienda', 'settore', 'email', 'telefono', 'privacy'];
const FIELD =
  'block w-full min-h-[46px] rounded-v2-tile border border-agria-border bg-agria-white px-3 py-2 text-base text-agria-graphite focus:border-agria-green-dark focus:outline-none focus:ring-2 focus:ring-agria-green-dark/25 aria-[invalid=true]:border-[#b42318]';
const LABEL = 'mb-1 block text-sm font-medium text-agria-graphite';

// Recapiti prima della conversazione libera: solo quelli che Agria Commercial
// pretende per aprire la scheda. Il settore non si chiede se lo dice la pagina.
// reCAPTCHA si carica al primo campo usato, con il suo avviso già in vista.
export default function PreChat({ kind, question, onSend, onBack }) {
  const base = useId();
  const id = (name) => `${base}-${name}`;
  const [known] = useState(() => {
    const value = document.querySelector('[data-form-defaults]')?.dataset.sector || '';
    return SECTORS.some((sector) => sector.value === value) ? value : '';
  });
  const [values, setValues] = useState({ nome: '', azienda: '', settore: known, email: '', prefisso: DEFAULT_PREFIX, telefono: '', privacy: false, [HONEYPOT]: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const titleRef = useRef(null);
  const request = useRef(null);
  const person = kind === 'persona';

  useEffect(() => titleRef.current?.focus({ preventScroll: true }), []);

  const set = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors(({ [name]: _gone, ...rest }) => rest);
    setMessage('');
  };

  const validate = () => {
    const found = validateFields(values, FIELDS);
    if (!/^\S+\s+\S+/.test(values.nome.trim())) found.nome = copy.errors.nome;
    return found;
  };

  const show = (found) => {
    setErrors(found);
    const first = FIELDS.find((name) => found[name]);
    requestAnimationFrame(() => first && document.getElementById(id(first))?.focus());
  };

  const submit = async (event) => {
    event.preventDefault();
    if (busy) return;
    const found = validate();
    if (Object.keys(found).length) {
      show(found);
      return;
    }
    setBusy(true);
    request.current ||= newId();
    try {
      await onSend(values, request.current);
    } catch (error) {
      setBusy(false);
      if (error.errors) show(error.errors);
      setMessage(error.text || copy.error);
    }
  };

  const describe = (name) => ({ 'aria-invalid': errors[name] ? 'true' : undefined, 'aria-describedby': errors[name] ? `${id(name)}-errore` : undefined });
  const error = (name) =>
    errors[name] && (
      <p id={`${id(name)}-errore`} className="mt-1 text-sm text-[#b42318]">
        {errors[name]}
      </p>
    );
  const input = (name, props) => (
    <div>
      <label htmlFor={id(name)} className={LABEL}>
        {copy.labels[name]}
      </label>
      <input id={id(name)} name={name} value={values[name]} onChange={(event) => set(name, event.target.value)} required {...describe(name)} {...props} className={FIELD} />
      {error(name)}
    </div>
  );
  const arm = (event) => event.target.closest?.('input, select') && loadRecaptcha();

  return (
    <form noValidate onSubmit={submit} onFocusCapture={arm} onPointerDownCapture={arm} aria-labelledby={id('titolo')} className="v2-scroll relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
      <button type="button" onClick={onBack} className="v2-focus inline-flex min-h-[44px] items-center gap-1.5 rounded-sm text-[0.9375rem] font-medium text-agria-grey hover:text-agria-graphite">
        <span aria-hidden="true">←</span> {copy.back}
      </button>
      {question && <p className="mb-4 ml-auto w-fit max-w-[88%] rounded-[14px] rounded-br-[4px] bg-agria-green-dark px-3.5 py-2.5 text-[0.9375rem] leading-[1.5] text-agria-white [overflow-wrap:anywhere]">{question}</p>}
      <h3 ref={titleRef} id={id('titolo')} tabIndex={-1} className="text-[1.25rem] font-medium leading-snug tracking-[-0.01em] text-agria-graphite outline-none">
        {person ? copy.titlePerson : copy.title}
      </h3>
      <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-agria-grey">{person ? copy.textPerson : copy.text}</p>

      <div className="mt-4 grid gap-3.5">
        {input('nome', { autoComplete: 'name', maxLength: 120 })}
        {input('azienda', { autoComplete: 'organization', maxLength: LIMITS.azienda })}
        {!known && (
          <div>
            <label htmlFor={id('settore')} className={LABEL}>
              {copy.labels.settore}
            </label>
            <select id={id('settore')} name="settore" value={values.settore} onChange={(event) => set('settore', event.target.value)} required {...describe('settore')} className={FIELD}>
              <option value="">{copy.choose}</option>
              {SECTORS.map((sector) => (
                <option key={sector.value} value={sector.value}>
                  {sector.label}
                </option>
              ))}
            </select>
            {error('settore')}
          </div>
        )}
        {input('email', { type: 'email', inputMode: 'email', autoComplete: 'email', maxLength: LIMITS.email })}
        <div>
          <label htmlFor={id('telefono')} className={LABEL}>
            {copy.labels.telefono}
          </label>
          <div className="flex gap-2">
            <select aria-label={copy.labels.prefisso} name="prefisso" value={values.prefisso} onChange={(event) => set('prefisso', event.target.value)} autoComplete="tel-country-code" className={`${FIELD} !w-[7rem] shrink-0 !px-2`}>
              {PHONE_PREFIXES.map((prefix) => (
                <option key={prefix.value} value={prefix.value} label={prefix.label}>
                  {prefix.value}
                </option>
              ))}
            </select>
            <input id={id('telefono')} name="telefono" type="tel" inputMode="tel" autoComplete="tel-national" value={values.telefono} onChange={(event) => set('telefono', event.target.value)} required {...describe('telefono')} className={FIELD} />
          </div>
          {error('telefono')}
        </div>
      </div>

      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Sito web
          <input type="text" name={HONEYPOT} tabIndex={-1} autoComplete="off" value={values[HONEYPOT]} onChange={(event) => set(HONEYPOT, event.target.value)} />
        </label>
      </div>

      <label className="mt-4 flex min-h-[44px] cursor-pointer items-start gap-3 text-sm leading-relaxed text-agria-graphite">
        <input id={id('privacy')} type="checkbox" name="privacy" checked={values.privacy} onChange={(event) => set('privacy', event.target.checked)} required {...describe('privacy')} className="mt-0.5 h-5 w-5 shrink-0 accent-[#3A6E44]" />
        <span>
          {formCopy.step2.privacy.before}
          <Link href={formCopy.step2.privacy.href} target="_blank" className="font-medium text-agria-green-dark underline underline-offset-2">
            {formCopy.step2.privacy.link}
          </Link>
          {formCopy.step2.privacy.after}
        </span>
      </label>
      {error('privacy')}

      {message && (
        <p role="alert" className="mt-4 rounded-v2-tile bg-[#fdf1f0] p-3.5 text-sm text-[#8f1d13]">
          {message}
        </p>
      )}
      <button type="submit" disabled={busy} className="v2-btn v2-btn-primary mt-4 w-full disabled:cursor-wait disabled:opacity-70">
        {busy ? copy.sending : person ? copy.submitPerson : copy.submit}
        {!busy && <Icon name="chevron" size={16} className="-rotate-90" />}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-agria-grey">
        {formCopy.recaptcha.text}{' '}
        <Link href={formCopy.recaptcha.href} target="_blank" className="underline underline-offset-2">
          {formCopy.recaptcha.link}
        </Link>
        .
      </p>
    </form>
  );
}
