'use client';

import { useId, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { FormButton, cx } from '../ui';

// Calcolatore delle commissioni (articolo /blog/commissioni-booking). Conta
// tutto nel browser: nessun dato viene inviato o salvato. L'unico evento di
// Vercel Web Analytics parte al primo uso e non contiene i numeri inseriti.
// Percentuali: provvedimento A558 dell'Antitrust, fonte citata nell'articolo.
const RATES = [
  { value: 15, name: 'Base' },
  { value: 18, name: 'Preferiti o zone richieste' },
  { value: 23, name: 'Preferiti Plus' },
];
const LIMIT = { min: 10000, max: 500000, step: 5000, top: 20000000 };
const number = new Intl.NumberFormat('it-IT', { useGrouping: 'always', maximumFractionDigits: 0 });
const euro = (value) => `${number.format(Math.round(value))} €`;

export default function CommissionCalculator({ cta, sector, goal }) {
  const id = useId();
  const [total, setTotal] = useState(100000);
  const [rate, setRate] = useState(18);
  const [share, setShare] = useState(20);
  const used = useRef(false);

  const touch = (set) => (value) => {
    set(value);
    if (used.current) return;
    used.current = true;
    track('strumento_usato', { cta: 'calcolatore-commissioni', pagina: window.location.pathname });
  };
  const changeTotal = touch(setTotal);
  const changeRate = touch(setRate);
  const changeShare = touch(setShare);

  const cost = (total * rate) / 100;
  const saved = (cost * share) / 100;
  const label = 'text-base font-medium leading-snug text-agria-graphite';

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-v2-panel border border-agria-border bg-agria-white lg:grid-cols-[1.15fr_1fr]">
      <div className="flex min-w-0 flex-col gap-8 p-5 sm:p-8">
        <div>
          <label htmlFor={`${id}-totale`} className={label}>
            Prenotazioni ricevute da Booking in un anno
          </label>
          <div className="mt-3 flex min-h-[52px] items-center rounded-v2-btn border border-agria-grey/60 bg-agria-white px-4 focus-within:border-agria-green-dark focus-within:ring-2 focus-within:ring-agria-green-dark/40">
            <input
              id={`${id}-totale`}
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={total ? number.format(total) : ''}
              onChange={(event) => changeTotal(Math.min(LIMIT.top, Number(event.target.value.replace(/\D/g, '')) || 0))}
              className="min-w-0 flex-1 bg-transparent py-2 text-xl font-medium tabular-nums text-agria-graphite outline-none"
            />
            <span aria-hidden="true" className="pl-3 text-lg text-agria-grey">€</span>
          </div>
          <input
            type="range"
            aria-label="Prenotazioni in un anno, con il cursore"
            min={LIMIT.min}
            max={LIMIT.max}
            step={LIMIT.step}
            value={Math.min(LIMIT.max, Math.max(LIMIT.min, total))}
            aria-valuetext={euro(total)}
            onChange={(event) => changeTotal(Number(event.target.value))}
            className="v2-range mt-2"
          />
        </div>

        <fieldset className="min-w-0">
          <legend className={label}>La vostra commissione</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {RATES.map((option) => (
              <label
                key={option.value}
                className={cx(
                  'relative flex min-w-0 cursor-pointer flex-col rounded-v2-tile border px-2.5 py-3 sm:px-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-agria-green-dark has-[:focus-visible]:ring-offset-2',
                  rate === option.value ? 'border-agria-green-dark bg-agria-green-dark text-agria-white' : 'border-agria-border bg-agria-white text-agria-graphite hover:border-agria-grey/60'
                )}
              >
                <input type="radio" name={`${id}-percentuale`} value={option.value} checked={rate === option.value} onChange={() => changeRate(option.value)} className="sr-only" />
                <span className="text-xl font-medium leading-none">{option.value}%</span>
                <span className={cx('mt-1.5 text-[0.8125rem] leading-snug', rate === option.value ? 'text-agria-white' : 'text-agria-grey')}>{option.name}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor={`${id}-quota`} className={cx(label, 'flex items-baseline justify-between gap-4')}>
            Quota che potrebbe prenotare da voi
            <span className="text-xl tabular-nums text-agria-green-dark">{share}%</span>
          </label>
          <input id={`${id}-quota`} type="range" min={5} max={60} step={5} value={share} aria-valuetext={`${share} per cento`} onChange={(event) => changeShare(Number(event.target.value))} className="v2-range mt-2" />
        </div>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-8 bg-agria-ink p-5 text-agria-white sm:p-8">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-base text-agria-white/75">In un anno pagate a Booking</p>
          <p className="mt-1.5 text-[clamp(2.25rem,9vw,3rem)] font-medium leading-none tracking-[-0.02em] tabular-nums">{euro(cost)}</p>
          <p className="mt-2 text-base text-agria-white/75">circa {euro(cost / 12)} al mese</p>
          <div className="mt-7 border-t border-agria-white/15 pt-6">
            <p className="text-base text-agria-white/75">Commissioni evitate se il {share}% prenota dal vostro sito</p>
            <p className="mt-1.5 text-[clamp(1.75rem,7vw,2.25rem)] font-medium leading-none tracking-[-0.02em] tabular-nums text-agria-green-bright">{euro(saved)}</p>
          </div>
        </div>
        <div>
          <FormButton cta={cta} sector={sector} goal={goal} className="w-full !whitespace-normal text-center">
            Parliamone con i vostri numeri
          </FormButton>
          <p className="mt-4 text-sm leading-relaxed text-agria-white/70">
            Il calcolo resta nel vostro browser. Dal risparmio vanno tolti i costi del canale diretto.
          </p>
        </div>
      </div>
    </div>
  );
}
