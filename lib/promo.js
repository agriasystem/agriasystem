import { cache } from 'react';
import { fallbackContact } from '@/content/agria/promo';

// =====================================================================
//  Dati della pagina /promo da Agria Commercial (sola lettura, lato server):
//  la promo attiva con il contatto, e l'email di chi segue le risposte. La
//  pagina è statica e si rigenera ogni 5 minuti.
//  Se il gestionale non risponde: in produzione l'errore fa tenere a Next
//  l'ultima versione buona; durante la build esce la versione di cortesia,
//  sostituita alla prima rigenerazione riuscita.
// =====================================================================

export const PROMO_API = 'https://commercial.agriasystem.com/api/promo';

const text = (value) => (typeof value === 'string' && value.trim() ? value.trim() : null);
// immagini e PDF solo dal gestionale, il pulsante solo verso WhatsApp: un indirizzo
// diverso non si mostra e non si scarica (la brochure passa dal nostro server)
const from = (hosts) => (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && hosts.includes(url.hostname) ? url.href : null;
  } catch {
    return null;
  }
};
const own = from([new URL(PROMO_API).hostname]);
const whatsapp = from(['wa.me', 'api.whatsapp.com']);

async function getJson(path) {
  const res = await fetch(`${PROMO_API}/${path}`, { next: { revalidate: 300 }, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`Agria Commercial ${path}: ${res.status}`);
  return res.json();
}

export const getPromo = cache(async () => {
  let data = {};
  try {
    data = await getJson('contenuti');
  } catch (error) {
    if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.warn(`[promo] versione di cortesia: ${error.message}`);
  }
  // senza codice l'indirizzo restituisce solo l'email e non registra niente
  const email = await getJson('interesse').then((json) => text(json?.email), () => null);

  const { promo, contatto } = data ?? {};
  return {
    promo: text(promo?.titolo)
      ? {
          titolo: text(promo.titolo),
          sottotitolo: text(promo.sottotitolo),
          aree: Array.isArray(promo.aree) ? promo.aree.map(text).filter(Boolean) : [],
          immagine: own(promo.immagine),
          pdf: own(promo.pdf),
          invito: text(promo.invito),
        }
      : null,
    contatto: text(contatto?.nome)
      ? {
          nome: text(contatto.nome),
          ruolo: text(contatto.ruolo),
          foto: own(contatto.foto),
          whatsapp: text(contatto.whatsapp),
          linkWhatsapp: whatsapp(contatto.linkWhatsapp),
          email: email ?? fallbackContact.email,
        }
      : { ...fallbackContact, email: email ?? fallbackContact.email },
  };
});
