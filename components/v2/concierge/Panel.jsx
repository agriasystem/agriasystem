'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import Icon from '../Icon';
import PreChat from './PreChat';
import { concierge as copy } from '@/content/v2/concierge';
import { contact, whatsappHref } from '@/content/v2/site';
import { find, prepare } from '@/lib/concierge/match';
import { newId, recaptchaToken } from '@/lib/contact/recaptcha-client';
import { visitOrigin } from '@/lib/origin';
import { lockScroll, trapTab } from '@/lib/scrollLock';

const ANSWERS = '/concierge/risposte.json';
const ENDPOINT = '/api/concierge';
const TYPING_MS = 420;

// Archivio delle risposte: si scarica una volta, alla prima apertura. Da lì in poi
// la ricerca avviene nel browser e le domande non escono dal dispositivo.
let archive = null;
const loadArchive = () => {
  archive ||= fetch(ANSWERS)
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
    .then(({ entries, suggested }) => ({ index: prepare(entries), entries, suggested }))
    .catch((error) => {
      archive = null;
      throw error;
    });
  return archive;
};

const suggestionsFor = (data, path) => {
  const key = Object.keys(data.suggested)
    .filter((prefix) => prefix === '/' || path === prefix || path.startsWith(`${prefix}/`))
    .sort((a, b) => b.length - a.length)[0];
  // le pagine di dettaglio con risposte proprie propongono le proprie
  const own = data.entries.filter((entry) => entry.l && entry.p === path).map((entry) => entry.q);
  return own.length >= 3 && key !== path ? own.slice(0, 4) : data.suggested[key];
};

const Bubble = ({ me = false, children }) => (
  <div
    className={`w-fit max-w-[88%] rounded-[14px] px-3.5 py-2.5 text-[0.9375rem] leading-[1.5] [overflow-wrap:anywhere] ${
      me ? 'ml-auto rounded-br-[4px] bg-agria-green-dark text-agria-white' : 'rounded-bl-[4px] bg-agria-offwhite text-agria-graphite'
    }`}
  >
    {children}
  </div>
);

const CHIP =
  'v2-focus min-h-[44px] rounded-v2-btn border border-agria-border bg-agria-white px-3.5 py-2 text-left text-[0.9375rem] font-medium leading-snug text-agria-graphite transition-colors hover:border-agria-green-dark hover:text-agria-green-dark';

export default function Panel({ open, pathname, onClose }) {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [turns, setTurns] = useState([]); // { id, me, entry, near, kind }
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const [step, setStep] = useState(null); // null: conversazione; { kind, question }: recapiti
  const [guest, setGuest] = useState(null); // recapiti già inviati in questa visita
  const [person, setPerson] = useState('idle'); // idle | sending | sent
  const rootRef = useRef(null);
  const panelRef = useRef(null);
  const logRef = useRef(null);
  const inputRef = useRef(null);
  const timer = useRef(null);
  const sending = useRef(null); // id della richiesta "persona" in corso: chi riprova usa lo stesso

  useEffect(() => () => clearTimeout(timer.current), []);

  const load = () => {
    setFailed(false);
    loadArchive().then(setData, () => setFailed(true));
  };
  useEffect(() => {
    if (open && !data) load();
  }, [open, data]);

  // aperto: focus dentro, Esc chiude. Sul telefono è una finestra a tutto schermo
  // (pagina ferma, focus trattenuto, altezza della tastiera); al computer la
  // pagina accanto resta utilizzabile.
  useEffect(() => {
    if (!open) return undefined;
    const small = window.matchMedia('(max-width: 767px)').matches;
    panelRef.current?.focus({ preventScroll: true });
    const unlock = small ? lockScroll() : null;
    const onKey = (event) => {
      if (event.key === 'Escape' && (small || panelRef.current?.contains(document.activeElement))) {
        event.preventDefault();
        onClose();
      } else if (small) trapTab(event, panelRef.current);
    };
    document.addEventListener('keydown', onKey);
    const view = small ? window.visualViewport : null;
    const fit = () => {
      if (!rootRef.current || view.scale > 1.01) return;
      rootRef.current.style.top = `${view.offsetTop}px`;
      rootRef.current.style.height = `${view.height}px`;
    };
    if (view) {
      fit();
      view.addEventListener('resize', fit);
      view.addEventListener('scroll', fit);
    }
    const root = rootRef.current;
    return () => {
      unlock?.();
      document.removeEventListener('keydown', onKey);
      view?.removeEventListener('resize', fit);
      view?.removeEventListener('scroll', fit);
      root?.removeAttribute('style');
    };
  }, [open, onClose]);

  // sul telefono, aprendo una pagina dal concierge, la finestra si chiude
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (window.matchMedia('(max-width: 767px)').matches) onClose(false);
  }, [pathname, onClose]);

  useEffect(() => {
    const log = logRef.current;
    if (!log || !turns.length) return;
    // la domanda in cima, così la risposta si legge dall'inizio
    const last = log.querySelector('[data-last]');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    log.scrollTo({ top: last ? last.offsetTop - 12 : log.scrollHeight, behavior: calm ? 'auto' : 'smooth' });
  }, [turns, typing]);

  const add = (turn) => setTurns((list) => [...list, { id: newId(), ...turn }]);

  // risposta a una domanda scritta o proposta
  const answer = (question, result) => {
    add({ me: question, ...result });
    if (result.kind === 'none') track('concierge_senza_risposta', { pagina: pathname });
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (calm) return;
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setTyping(false), TYPING_MS);
  };
  const reply = (question) => {
    const { type, entry, near } = find(data.index, question, pathname);
    if (type === 'person') return askPerson(question);
    return answer(question, { kind: type, entry, near });
  };
  const pick = (question) => {
    const entry = data.entries.find((item) => item.q === question);
    if (entry && !typing) answer(question, { kind: 'answer', entry, near: [] });
  };

  const submit = (event) => {
    event.preventDefault();
    const question = text.replace(/\s+/g, ' ').trim();
    if (!question || !data || typing) return;
    if (!guest) {
      setStep({ kind: 'domanda', question });
      return;
    }
    setText('');
    reply(question);
  };

  const conversation = (extra) =>
    [...turns.filter((turn) => turn.me), ...(extra ? [{ me: extra }] : [])].map((turn) => ({ d: turn.me, r: turn.kind === 'answer' ? turn.entry.q : '' }));

  // invio dei recapiti: con la prima domanda scritta o per farsi ricontattare
  const send = async (values, tipo, id, question) => {
    const response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...values,
        tipo,
        domanda: question || turns.filter((turn) => turn.me).at(-1)?.me || '',
        ...(tipo === 'persona' ? { conversazione: conversation(question) } : {}),
        submissionId: id,
        pageUri: window.location.pathname,
        origine: visitOrigin(),
        recaptchaToken: await recaptchaToken('concierge'),
      }),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok || !body.ok) throw Object.assign(new Error('concierge'), { errors: body.errors, text: body.message });
  };

  const onGuest = async (values, id) => {
    const { kind, question } = step;
    await send(values, kind, id, question);
    track(kind === 'persona' ? 'concierge_persona' : 'concierge_recapiti', { pagina: pathname });
    setGuest(values);
    setStep(null);
    setText('');
    if (kind === 'persona') {
      setPerson('sent');
      add({ me: question || undefined, kind: 'note', note: copy.personSent });
    } else {
      add({ kind: 'note', note: copy.started(values.nome.trim().split(/\s+/)[0]) });
      reply(question);
    }
    requestAnimationFrame(() => (window.matchMedia('(min-width: 768px)').matches ? inputRef : panelRef).current?.focus({ preventScroll: true }));
  };

  // "Parlate con una persona": con i recapiti già dati basta un tocco
  async function askPerson(question = '') {
    if (person !== 'idle') {
      if (question) add({ me: question, kind: 'note', note: copy.personSent });
      return;
    }
    if (!guest) {
      setStep({ kind: 'persona', question });
      return;
    }
    setPerson('sending');
    sending.current ||= newId();
    try {
      await send(guest, 'persona', sending.current, question);
      track('concierge_persona', { pagina: pathname });
      setPerson('sent');
      add({ me: question || undefined, kind: 'note', note: copy.personSent });
    } catch (error) {
      setPerson('idle');
      add({ me: question || undefined, kind: 'error', note: error.text || copy.prechat.error });
    }
  }

  const restart = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setTurns([]);
    setGuest(null);
    setPerson('idle');
    setText('');
    sending.current = null;
    panelRef.current?.focus({ preventScroll: true });
  };

  const back = () => {
    setStep(null);
    requestAnimationFrame(() => inputRef.current?.focus({ preventScroll: true }));
  };

  const asked = new Set(turns.flatMap((turn) => [turn.me, turn.entry?.q]));
  const proposals = data ? suggestionsFor(data, pathname).filter((q) => !asked.has(q)) : [];
  const last = turns.at(-1);
  const near = last?.kind === 'answer' ? (last.near || []).map((entry) => entry.q).filter((q) => !asked.has(q)) : [];
  const next = [...new Set([...near.slice(0, 1), ...proposals])].slice(0, turns.length ? 2 : 4);

  const actions = (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <button type="button" onClick={() => askPerson()} disabled={person !== 'idle'} className="v2-btn v2-btn-dark !min-h-[44px] !px-4 text-[0.9375rem] disabled:opacity-60">
        {person === 'sent' ? copy.personDone : person === 'sending' ? copy.prechat.sending : copy.personSend}
      </button>
      <a href={contact.phoneHref} data-cta="concierge" className="v2-btn v2-btn-secondary !min-h-[44px] !px-4 text-[0.9375rem]">
        <Icon name="phone" size={18} /> {copy.call}
      </a>
      <a href={whatsappHref(pathname)} target="_blank" rel="noopener noreferrer" data-kind="whatsapp" data-cta="concierge" className="v2-link inline-flex min-h-[44px] items-center px-1 text-[0.9375rem]">
        {copy.whatsapp}
        <span className="sr-only"> {copy.newTab}</span>
      </a>
    </div>
  );

  const renderTurn = (turn, isLast) => {
    const waiting = isLast && typing;
    return (
      <div key={turn.id} data-last={isLast ? '' : undefined} className="space-y-2.5">
        {turn.me && <Bubble me>{turn.me}</Bubble>}
        {waiting ? (
          <p className="inline-flex gap-1 rounded-[14px] rounded-bl-[4px] bg-agria-offwhite px-4 py-3.5">
            <span className="sr-only">{copy.typing}</span>
            {[0, 1, 2].map((dot) => (
              <span key={dot} aria-hidden="true" style={{ animationDelay: `${dot * 140}ms` }} className="h-1.5 w-1.5 rounded-full bg-agria-grey motion-safe:animate-pulse" />
            ))}
          </p>
        ) : (
          <>
            {turn.kind === 'answer' && (
              <Bubble>
                {turn.entry.q !== turn.me && <p className="mb-1.5 font-medium">{turn.entry.q}</p>}
                <p>{turn.entry.a}</p>
                {turn.entry.p && turn.entry.p !== '/' && turn.entry.p !== pathname && (
                  <Link href={turn.entry.p} className="v2-link mt-2 inline-flex text-[0.9375rem]">
                    {copy.openPage}
                    {turn.entry.l ? ` ${turn.entry.l}` : ''} <span aria-hidden="true" className="v2-arrow">→</span>
                  </Link>
                )}
              </Bubble>
            )}
            {turn.kind === 'maybe' && (
              <Bubble>
                <p>{copy.maybe}</p>
                <ul className="mt-2.5 grid gap-1.5">
                  {turn.near.map((entry) => (
                    <li key={entry.q}>
                      <button type="button" onClick={() => pick(entry.q)} className={`${CHIP} w-full`}>
                        {entry.q}
                      </button>
                    </li>
                  ))}
                </ul>
                {isLast && actions}
              </Bubble>
            )}
            {turn.kind === 'none' && (
              <Bubble>
                <p>{copy.fallback}</p>
                {isLast && actions}
              </Bubble>
            )}
            {(turn.kind === 'note' || turn.kind === 'error') && (
              <Bubble>
                <p>{turn.note}</p>
                {turn.kind === 'error' && isLast && actions}
              </Bubble>
            )}
          </>
        )}
      </div>
    );
  };

  return (
    <div className={`fixed inset-0 z-[65] md:pointer-events-none ${open ? '' : 'pointer-events-none'}`} aria-hidden={open ? undefined : 'true'}>
      <div onClick={() => onClose()} className={`absolute inset-0 bg-agria-ink/55 transition-opacity duration-200 md:hidden ${open ? 'opacity-100' : 'opacity-0'}`} />
      <div ref={rootRef} className="pointer-events-none fixed inset-x-0 top-0 flex h-[100dvh] items-end pt-[max(0.75rem,env(safe-area-inset-top))] md:inset-auto md:bottom-6 md:right-6 md:h-auto md:pt-0">
        <section
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-label={copy.title}
          data-open={open ? '' : undefined}
          className={`v2-dialog flex h-full max-h-[46rem] w-full flex-col overflow-hidden rounded-t-v2-panel bg-agria-white shadow-v2-pop outline-none md:h-[min(40rem,calc(100dvh-7.5rem))] md:w-[25.5rem] md:rounded-v2-panel md:border md:border-agria-border ${open ? 'pointer-events-auto' : ''}`}
        >
          <div className="flex shrink-0 items-center gap-3 bg-agria-ink py-2.5 pl-4 pr-2 text-agria-white">
            <span aria-hidden="true" className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile bg-white/10 text-agria-green-bright">
              <Icon name="chat" size={22} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-medium leading-snug">{copy.title}</h2>
              <p className="text-[0.8125rem] leading-snug text-white/70">{copy.subtitle}</p>
            </div>
            <button type="button" onClick={() => onClose()} aria-label={copy.close} className="v2-focus-dark inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-white/10">
              <Icon name="close" size={22} />
            </button>
          </div>

          {step ? (
            <PreChat kind={step.kind} question={step.question} onSend={onGuest} onBack={back} />
          ) : (
            <>
              <div ref={logRef} role="log" aria-live="polite" aria-label={copy.log} tabIndex={0} className="v2-focus v2-scroll relative min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-4 py-4">
                <Bubble>{copy.welcome}</Bubble>
                {turns.map((turn, i) => renderTurn(turn, i === turns.length - 1))}
                {failed && (
                  <Bubble>
                    <p>{copy.unavailable}</p>
                    {actions}
                  </Bubble>
                )}
                {!typing && next.length > 0 && !['none', 'maybe', 'error'].includes(last?.kind) && (
                  <div>
                    <p className="v2-label">{turns.length ? copy.more : copy.suggestions}</p>
                    <ul className="mt-2.5 flex flex-wrap gap-2">
                      {next.map((q) => (
                        <li key={q}>
                          <button type="button" onClick={() => pick(q)} className={CHIP}>
                            {q}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div className="shrink-0 border-t border-agria-border px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
                <form onSubmit={submit} className="flex items-center gap-2">
                  <input
                    ref={inputRef}
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    maxLength={500}
                    aria-label={copy.composer.label}
                    aria-describedby="concierge-nota"
                    placeholder={copy.composer.placeholder}
                    autoComplete="off"
                    enterKeyHint="send"
                    className="block min-h-[48px] w-full min-w-0 rounded-v2-tile border border-agria-border bg-agria-white px-3.5 text-base text-agria-graphite placeholder:text-agria-grey/80 focus:border-agria-green-dark focus:outline-none focus:ring-2 focus:ring-agria-green-dark/25"
                  />
                  <button type="submit" aria-label={copy.composer.send} disabled={!text.trim() || !data} className="v2-focus inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-v2-tile bg-agria-ink text-agria-white transition-opacity disabled:opacity-40">
                    <Icon name="chevron" size={22} className="-rotate-90" strokeWidth={2} />
                  </button>
                </form>
                <p id="concierge-nota" className="mt-2 text-[0.8125rem] leading-snug text-agria-grey">
                  {guest ? copy.composer.hintAfter : copy.composer.hint}
                </p>
                <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4">
                  <button type="button" onClick={() => askPerson()} disabled={person !== 'idle'} className="v2-focus inline-flex min-h-[44px] items-center gap-2 rounded-sm text-[0.9375rem] font-medium text-agria-green-dark hover:underline hover:underline-offset-4 disabled:text-agria-grey disabled:no-underline">
                    <Icon name={person === 'sent' ? 'check' : 'users'} size={18} />
                    {person === 'sent' ? copy.personDone : person === 'sending' ? copy.prechat.sending : copy.person}
                  </button>
                  {turns.length > 0 && (
                    <button type="button" onClick={restart} className="v2-focus min-h-[44px] rounded-sm text-[0.8125rem] text-agria-grey underline-offset-4 hover:underline">
                      {copy.restart}
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
