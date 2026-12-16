'use client';

import { useEffect } from 'react';
import { PROMO_VISIT_URL, promoCode } from './code';

const VISIBLE_MS = 4000;
let sent = false; // una sola volta per caricamento

// Segnala la visita ad Agria Commercial dopo 4 secondi di pagina visibile: in
// una scheda in secondo piano il conto si ferma. Senza codice non c'è niente da
// segnalare. I controlli anti-spam che aprono il link non arrivano fin qui.
export default function VisitBeacon() {
  useEffect(() => {
    const t = promoCode();
    if (!t) return undefined;
    let left = VISIBLE_MS;
    let startedAt = 0;
    let timer = null;

    const pause = () => {
      if (!timer) return;
      clearTimeout(timer);
      timer = null;
      left -= Date.now() - startedAt;
    };
    const update = () => {
      if (document.visibilityState !== 'visible') return pause();
      if (timer || sent) return undefined;
      startedAt = Date.now();
      timer = setTimeout(() => {
        sent = true;
        navigator.sendBeacon?.(PROMO_VISIT_URL, JSON.stringify({ t }));
      }, Math.max(left, 0));
      return undefined;
    };

    update();
    document.addEventListener('visibilitychange', update);
    return () => {
      document.removeEventListener('visibilitychange', update);
      pause();
    };
  }, []);
  return null;
}
