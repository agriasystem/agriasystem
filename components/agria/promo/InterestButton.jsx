'use client';

import { useSyncExternalStore } from 'react';
import { Button } from '@/components/agria/ui';
import { interest } from '@/content/agria/promo';
import { PROMO_INTEREST_URL, promoCode } from './code';

// Stato unico per i due pulsanti della pagina (copertina e chiusura): chi ha già
// chiesto di essere ricontattato lo vede confermato in tutti e due.
const IDLE = { step: 'idle', email: null };
let state = IDLE;
const listeners = new Set();
const set = (next) => {
  state = next;
  listeners.forEach((listener) => listener());
};
const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// Codice valido → conferma; senza codice, con un codice non valido o se la
// richiesta non arriva → solo l'email a cui scrivere.
async function send(fallbackEmail) {
  if (state.step !== 'idle') return;
  set({ step: 'sending', email: null });
  try {
    const res = await fetch(PROMO_INTEREST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ t: promoCode() }),
      credentials: 'omit',
      signal: AbortSignal.timeout?.(15000),
    });
    const json = await res.json();
    set(json.ok === true ? { step: 'done', email: null } : { step: 'email', email: json.email || fallbackEmail });
  } catch {
    set({ step: 'email', email: fallbackEmail });
  }
}

export default function InterestButton({ email, onDark = false }) {
  const { step, email: replyTo } = useSyncExternalStore(subscribe, () => state, () => IDLE);
  const waiting = step === 'idle' || step === 'sending';

  return (
    <div>
      {waiting && (
        <Button
          variant={onDark ? 'line' : 'primary'}
          className={`min-h-[56px] w-full !rounded-v2-btn !text-[1.0625rem] sm:w-auto sm:px-8 ${onDark ? '' : '!bg-agria-green-bright !text-agria-ink shadow-v2-btn before:!bg-white/40'}`}
          aria-disabled={step === 'sending'}
          onClick={() => send(email)}
        >
          {step === 'sending' ? interest.sending : interest.button}
        </Button>
      )}
      <div role="status" className={`text-agria-body ${onDark ? 'text-agria-on-dark' : 'text-agria-graphite'}`}>
        {step === 'done' && (
          <p className={`rounded-v2-card border px-6 py-4 font-medium ${onDark ? 'border-white/20' : 'border-agria-green-dark/30 bg-agria-offwhite'}`}>
            {interest.done}
          </p>
        )}
        {step === 'email' && (
          <p className={`rounded-v2-card border px-6 py-4 ${onDark ? 'border-white/20' : 'border-agria-border bg-agria-offwhite'}`}>
            {interest.email}{' '}
            <a
              href={`mailto:${replyTo}`}
              className={`break-words font-medium underline underline-offset-4 ${onDark ? 'text-agria-green-bright' : 'text-agria-green-dark'}`}
            >
              {replyTo}
            </a>
          </p>
        )}
      </div>
    </div>
  );
}
