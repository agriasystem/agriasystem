import { createHmac } from 'node:crypto';
import { SECTORS, SERVICES } from './fields';
import { log } from './http';
import { legalPages } from '@/content/agria/legale';
import { ORIGINS } from '@/lib/origin';

// =====================================================================
//  Invio di ogni richiesta del modulo ad Agria Commercial (documento
//  docs/modulo-sito.md del repository di Agria Commercial). Solo lato
//  server, dopo il controllo reCAPTCHA: è l'unica destinazione del modulo
//  (Prompt 38). POST JSON firmato: X-Agria-Firma: t=<secondi>,v1=<HMAC-SHA256
//  esadecimale di "<secondi>.<corpo>" con MODULO_SITO_SEGRETO>. Si firma la
//  stringa JSON e si manda quella stessa stringa. Nei log solo id e stato:
//  mai il corpo (dati personali) né il segreto. Variabili d'ambiente:
//  AGRIA_COMMERCIAL_MODULO_URL e MODULO_SITO_SEGRETO (Vercel, Production e
//  Preview); senza, l'invio non parte e la richiesta non è registrata.
// =====================================================================

// Indirizzo e segreto devono avere la forma giusta: solo HTTPS (HTTP è ammesso
// verso il proprio computer, per le prove) e almeno 32 caratteri di segreto, il
// minimo accettato da Agria Commercial.
export function destination() {
  const secret = process.env.MODULO_SITO_SEGRETO || '';
  try {
    const url = new URL(process.env.AGRIA_COMMERCIAL_MODULO_URL || '');
    const local = url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname);
    if ((url.protocol !== 'https:' && !local) || secret.length < 32) return null;
    return { url: url.href, secret };
  } catch {
    return null;
  }
}

// Quale testo dell'informativa aveva davanti chi ha scritto (art. 5, par. 2 GDPR)
export const PRIVACY_NOTE = `Informativa privacy: versione del ${legalPages.privacy.updated}, confermata`;

const label = (list, value) => list.find((item) => item.value === value)?.label || value;

// La descrizione è obbligatoria per Agria Commercial, il messaggio del modulo è
// facoltativo: servizio, obiettivo, tempistica e preferenza scelti vanno in testa,
// poi il messaggio, così la descrizione non è mai vuota e niente si perde.
// dettaglioProvenienza: "<percorso pagina> · <id CTA>", al massimo 200 caratteri.
export function agriaCommercialPayload(lead, submissionId) {
  const descrizione = [
    `Servizio: ${lead.servizio}`,
    `Obiettivo: ${label(SERVICES, lead.servizio)}`,
    `Tempistica: ${lead.tempistica}`,
    `Preferenza: ${lead.preferenza}`,
    lead.messaggio ? `\n${lead.messaggio}\n` : null,
    PRIVACY_NOTE,
  ]
    .filter(Boolean)
    .join('\n')
    .slice(0, 5000);
  return {
    id: submissionId,
    settore: SECTORS.find((sector) => sector.value === lead.settore)?.agria || 'altro',
    azienda: lead.azienda,
    sitoWeb: null,
    descrizione,
    nome: lead.nome,
    cognome: lead.cognome,
    email: lead.email,
    telefono: `${lead.prefisso} ${lead.telefono}`.trim(),
    privacy: lead.privacy === true,
    pagina: lead.pageUri || null,
    dettaglioProvenienza: provenance(lead),
  };
}

// Percorso della pagina, CTA da cui è partito il modulo e canale di arrivo
// (lib/origin.js: solo le voci previste).
export function provenance(lead) {
  let path = '';
  try {
    path = lead.pageUri ? new URL(lead.pageUri).pathname : '';
  } catch {
    path = '';
  }
  const origin = ORIGINS.includes(lead.origine) ? `da ${lead.origine}` : null;
  const value = [path, lead.cta, origin].filter(Boolean).join(' · ').slice(0, 200);
  return value || null;
}

// true se Agria Commercial ha registrato la richiesta (anche se l'aveva già).
export async function sendToAgriaCommercial(data) {
  const target = destination();
  if (!target) {
    log('warn', 'agria_commercial_not_configured', { submissionId: data.id });
    return false;
  }
  const { url, secret } = target;
  const body = JSON.stringify(data);
  const t = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-agria-firma': `t=${t},v1=${signature}` },
        body,
        // i dati firmati vanno solo all'indirizzo configurato: mai dietro a un rinvio
        redirect: 'error',
        cache: 'no-store',
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) {
        const json = await res.json().catch(() => ({}));
        log('info', 'agria_commercial_ok', { submissionId: data.id, status: res.status, already: json?.giaRicevuta === true });
        return true;
      }
      // 400 (dati), 401 (firma o segreto) e 413 (troppo grande) non migliorano riprovando
      if (res.status === 400 || res.status === 401 || res.status === 413) {
        log('error', 'agria_commercial_rejected', { submissionId: data.id, status: res.status });
        return false;
      }
      log('warn', 'agria_commercial_retry', { submissionId: data.id, status: res.status, attempt });
    } catch {
      // rete o timeout: si riprova una volta
      log('warn', 'agria_commercial_retry', { submissionId: data.id, status: 0, attempt });
    }
    if (attempt === 1) await new Promise((resolve) => setTimeout(resolve, 2000));
  }
  log('error', 'agria_commercial_unreachable', { submissionId: data.id });
  return false;
}
