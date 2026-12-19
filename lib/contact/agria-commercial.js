import { createHmac } from 'node:crypto';
import { SECTORS, SERVICES } from './fields';
import { log } from './http';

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
    lead.messaggio ? `\n${lead.messaggio}` : null,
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

// Percorso della pagina e identificatore della CTA da cui è partito il modulo.
export function provenance(lead) {
  let path = '';
  try {
    path = lead.pageUri ? new URL(lead.pageUri).pathname : '';
  } catch {
    path = '';
  }
  const value = [path, lead.cta].filter(Boolean).join(' · ').slice(0, 200);
  return value || null;
}

// true se Agria Commercial ha registrato la richiesta (anche se l'aveva già).
export async function sendToAgriaCommercial(data) {
  const url = process.env.AGRIA_COMMERCIAL_MODULO_URL;
  const secret = process.env.MODULO_SITO_SEGRETO;
  if (!url || !secret) {
    log('warn', 'agria_commercial_not_configured', { submissionId: data.id });
    return false;
  }
  const body = JSON.stringify(data);
  const t = Math.floor(Date.now() / 1000);
  const signature = createHmac('sha256', secret).update(`${t}.${body}`).digest('hex');
  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-agria-firma': `t=${t},v1=${signature}` },
        body,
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
