'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import Film from '../Film';
import Icon from '../Icon';
import { cx } from '../ui';

// Il modello 3D di Villa Relax. All'arrivo si vede una ripresa del modello, che
// pesa poco; il modello vero (public/villa-3d/villa-3d.js, circa 175 KB
// compressi) si scarica solo quando il visitatore chiede di esplorarlo. Se il
// dispositivo non può disegnarlo, resta la ripresa.
// Sorgenti e istruzioni per rigenerarlo: docs/villa-3d.md
const FILE = '/villa-3d/villa-3d.js';

export default function VillaStage({ copy, className = '' }) {
  const stage = useRef(null);
  const model = useRef(null);
  const [state, setState] = useState('film'); // film, carica, pronto, errore
  const [view, setView] = useState('esterni');
  const [picked, setPicked] = useState(null);

  useEffect(() => () => model.current?.smonta(), []);

  const open = useCallback(async () => {
    setState('carica');
    track('modello3d_aperto', { pagina: window.location.pathname });
    try {
      const { monta } = await import(/* webpackIgnore: true */ FILE);
      const viste = Object.fromEntries(copy.views.map((item) => [item.key, item.spots.map(([id, nome]) => ({ id, nome }))]));
      const tall = stage.current.clientHeight > stage.current.clientWidth;
      model.current = monta(stage.current, { viste, classe: 'v2-spot', margini: tall ? { su: 70, giu: 130 } : { su: 64, giu: 84 }, onScelta: setPicked });
      model.current.saluta();
      setState('pronto');
    } catch {
      setState('errore');
    }
  }, [copy.views]);

  const go = (key) => {
    setView(key);
    model.current?.vai(key);
  };

  const spot = picked && copy.views.flatMap((item) => item.spots).find(([id]) => id === picked);
  const live = state === 'pronto';

  return (
    <div className={cx('v2-ritaglio relative isolate rounded-v2-card bg-[#EAE2D2]', 'aspect-[72/87] sm:aspect-[16/10]', className)}>
      {!live && <Film film={copy.film} loop ratio="" play={copy.play} className="!absolute inset-0 !rounded-none !bg-[#EAE2D2]" />}
      <div ref={stage} className={cx('absolute inset-0', !live && 'pointer-events-none opacity-0')} />
      {!live && (
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-4 sm:p-6">
          <button type="button" onClick={open} disabled={state === 'carica'} className="v2-btn v2-btn-lg v2-btn-dark v2-focus shadow-v2-pop disabled:opacity-80">
            <Icon name="cube" size={20} /> {state === 'carica' ? copy.loading : copy.open}
          </button>
          {state === 'errore' && <p className="rounded-v2-tile bg-agria-white px-3 py-2 text-center text-sm text-agria-graphite">{copy.error}</p>}
        </div>
      )}
      {live && (
        <>
          <div role="group" aria-label={copy.viewsLabel} className="v2-noscroll absolute inset-x-0 top-0 flex justify-between gap-1 overflow-x-auto p-2 sm:justify-center sm:gap-2 sm:p-4">
            {copy.views.map((item) => (
              <button
                key={item.key}
                type="button"
                aria-pressed={view === item.key}
                onClick={() => go(item.key)}
                className={cx('v2-focus v2-press min-h-[44px] shrink-0 rounded-v2-btn px-2 text-[0.8125rem] font-medium shadow-v2-btn sm:px-4 sm:text-[0.9375rem]', view === item.key ? 'bg-agria-ink text-agria-white' : 'bg-agria-white text-agria-graphite hover:bg-agria-offwhite')}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center p-3 sm:p-5">
            <p className="flex max-w-[34rem] items-center gap-2.5 rounded-v2-card bg-agria-white/95 px-4 py-2.5 text-sm leading-snug text-agria-graphite shadow-v2-pop sm:text-[0.9375rem]">
              {spot ? (
                <span>
                  <span className="font-medium">{spot[1]}.</span> {spot[2]}
                </span>
              ) : (
                <>
                  <span aria-hidden="true" className="text-agria-green-dark">
                    <Icon name="hand" size={20} />
                  </span>
                  {copy.hint}
                </>
              )}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
