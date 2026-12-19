import { NextResponse } from 'next/server';
import { CTA_ID, HONEYPOT, fullPhone, validateAll } from '@/lib/contact/fields';
import { agriaCommercialPayload, provenance, sendToAgriaCommercial } from '@/lib/contact/agria-commercial';
import { serverMessages as MESSAGES } from '@/content/v2/contact';
import { clientIp, forget, once, rateLimited } from '@/lib/contact/guards';
import { log } from '@/lib/contact/http';
import { verifyRecaptcha } from '@/lib/contact/recaptcha';
import { alertTeam, notifyNewLead } from '@/lib/contact/notify';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// caso peggiore con Agria Commercial che non risponde: 10 s + 2 s + 10 s
export const maxDuration = 30;

const MAX_BODY = 20_000; // byte
const SUBMISSION_ID = /^[a-z0-9-]{8,64}$/i;

// Al frontend solo l'esito, mai dettagli tecnici.
const reply = (body, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// Percorso: validazione → antispam (trappola, limite per IP, reCAPTCHA v3) →
// Agria Commercial (invio firmato), unica destinazione del modulo.
export async function POST(request) {
  const started = Date.now();
  const raw = await request.text().catch(() => '');
  if (!raw || raw.length > MAX_BODY) return reply({ ok: false, message: MESSAGES.generic }, 400);

  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return reply({ ok: false, message: MESSAGES.generic }, 400);
  }
  if (!input || typeof input !== 'object') return reply({ ok: false, message: MESSAGES.generic }, 400);

  const submissionId = SUBMISSION_ID.test(String(input.submissionId || '')) ? input.submissionId : null;
  const ip = clientIp(request.headers);

  // 1. campo trappola compilato: risposta di successo, nessuna chiamata esterna
  if (typeof input[HONEYPOT] === 'string' && input[HONEYPOT].trim() !== '') {
    log('warn', 'honeypot', { submissionId });
    return reply({ ok: true });
  }

  // 2. limite di richieste per IP
  if (rateLimited(ip)) {
    log('warn', 'rate_limited', { submissionId });
    return reply({ ok: false, message: MESSAGES.rate }, 429);
  }

  // 3. validazione di tutti i campi e dei valori ammessi (stesse regole del browser)
  const str = (value) => (typeof value === 'string' ? value : '');
  const values = {
    settore: str(input.settore),
    azienda: str(input.azienda).replace(/\s+/g, ' ').trim(),
    servizio: str(input.servizio),
    tempistica: str(input.tempistica),
    messaggio: str(input.messaggio).trim(),
    nome: str(input.nome).trim(),
    cognome: str(input.cognome).trim(),
    email: str(input.email).trim().toLowerCase(),
    prefisso: str(input.prefisso),
    telefono: str(input.telefono).trim(),
    preferenza: str(input.preferenza),
    privacy: input.privacy === true,
  };
  const errors = validateAll(values);
  if (!submissionId) errors.submissionId = 'Richiesta non valida.';
  if (Object.keys(errors).length) {
    log('warn', 'invalid', { submissionId, fields: Object.keys(errors) });
    const { submissionId: _ignored, ...fieldErrors } = errors;
    return reply({ ok: false, errors: fieldErrors, message: MESSAGES.generic }, 400);
  }

  const pageUri = str(input.pageUri).slice(0, 500);
  const cta = str(input.cta);
  const lead = {
    ...values,
    phone: fullPhone(values),
    ip,
    pageUri: /^https?:\/\//.test(pageUri) ? pageUri : undefined,
    // identificatore della CTA da cui è partito il modulo (campo nascosto)
    cta: CTA_ID.test(cta) ? cta : undefined,
  };
  lead.provenienza = provenance(lead);

  // 4. doppio invio: stessa richiesta, stessa risposta, nessuna nuova chiamata
  const { duplicate, promise } = once(submissionId, () => handleLead(lead, str(input.recaptchaToken), submissionId));
  if (duplicate) log('info', 'duplicate', { submissionId });
  try {
    const result = await promise;
    log('info', 'done', { submissionId, outcome: result.ok ? 'ok' : result.reason, ms: Date.now() - started });
    if (!result.ok) forget(submissionId);
    if (!result.ok) return reply({ ok: false, message: result.reason === 'recaptcha' ? MESSAGES.recaptcha : MESSAGES.generic }, 400);
    return reply({ ok: true });
  } catch (error) {
    log('error', 'failed', { submissionId, reason: error?.message?.slice(0, 200), ms: Date.now() - started });
    return reply({ ok: false, message: MESSAGES.generic }, 502);
  }
}

// reCAPTCHA prima di tutto: se non passa non si manda niente. Poi Agria
// Commercial (docs/modulo-sito.md del suo repository). Se non registra la
// richiesta, il team riceve la segnalazione con i dati, per inserirla a mano,
// e il visitatore l'errore di sempre.
async function handleLead(lead, recaptchaToken, submissionId) {
  const captcha = await verifyRecaptcha(recaptchaToken, lead.ip, submissionId);
  if (!captcha.ok) return { ok: false, reason: 'recaptcha' };

  const registered = await sendToAgriaCommercial(agriaCommercialPayload(lead, submissionId));
  log('info', 'destinations', { submissionId, agriaCommercial: registered });
  if (!registered) {
    await alertTeam({ submissionId, stage: 'Agria Commercial non ha registrato la richiesta', lead });
    throw new Error('Richiesta non registrata su Agria Commercial');
  }
  await notifyNewLead({ submissionId, lead });
  return { ok: true };
}
