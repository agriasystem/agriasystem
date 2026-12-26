import { NextResponse } from 'next/server';
import { HONEYPOT } from '@/lib/contact/fields';
import { sendToAgriaCommercial } from '@/lib/contact/agria-commercial';
import { RECAPTCHA } from '@/lib/contact/config';
import { clientIp, forget, once, rateLimited } from '@/lib/contact/guards';
import { log } from '@/lib/contact/http';
import { alertTeam } from '@/lib/contact/notify';
import { verifyRecaptcha } from '@/lib/contact/recaptcha';
import { SUBMISSION_ID, readJson } from '@/lib/contact/request';
import { conciergePayload, conciergeRows, readLead } from '@/lib/concierge/lead';
import { concierge } from '@/content/v2/concierge';
import { serverMessages as MESSAGES } from '@/content/v2/contact';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

const reply = (body, status = 200) => NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

// Recapiti lasciati nel concierge: stesse protezioni del modulo contatti
// (provenienza, trappola, limite per IP, reCAPTCHA v3, invio firmato), con una
// azione reCAPTCHA propria. Arriva qui solo quando il visitatore lascia i
// recapiti (tipo "domanda") o chiede una persona (tipo "persona"): le altre
// domande restano nel suo browser. L'email al team parte solo se Agria
// Commercial non registra, che avvisa già da sé chi segue i clienti.
export async function POST(request) {
  const started = Date.now();
  const { input, status } = await readJson(request);
  if (!input) return reply({ ok: false, message: concierge.prechat.error }, status);

  const submissionId = SUBMISSION_ID.test(String(input.submissionId || '')) ? input.submissionId : null;
  if (typeof input[HONEYPOT] === 'string' && input[HONEYPOT].trim() !== '') {
    log('warn', 'honeypot', { submissionId });
    return reply({ ok: true });
  }
  const ip = clientIp(request.headers);
  if (rateLimited(ip)) {
    log('warn', 'rate_limited', { submissionId });
    return reply({ ok: false, message: MESSAGES.rate }, 429);
  }

  const { errors, lead } = readLead(input);
  if (!submissionId) errors.submissionId = 'Richiesta non valida.';
  if (Object.keys(errors).length) {
    log('warn', 'invalid', { submissionId, fields: Object.keys(errors) });
    return reply({ ok: false, errors, message: concierge.prechat.error }, 400);
  }

  const { promise } = once(submissionId, () => handle(lead, input.recaptchaToken, ip, submissionId));
  try {
    const result = await promise;
    log('info', 'done', { submissionId, canale: 'concierge', outcome: result.ok ? 'ok' : result.reason, ms: Date.now() - started });
    if (result.ok) return reply({ ok: true });
    forget(submissionId);
    return reply({ ok: false, message: MESSAGES.recaptcha }, 400);
  } catch (error) {
    log('error', 'failed', { submissionId, canale: 'concierge', reason: error?.message?.slice(0, 200), ms: Date.now() - started });
    return reply({ ok: false, message: concierge.prechat.error }, 502);
  }
}

async function handle(lead, token, ip, submissionId) {
  const captcha = await verifyRecaptcha(token, ip, submissionId, RECAPTCHA.actions.concierge);
  if (!captcha.ok) return { ok: false, reason: 'recaptcha' };
  if (await sendToAgriaCommercial(conciergePayload(lead, submissionId))) return { ok: true };
  // il recapito non si perde: se l'email al team parte, per il visitatore è fatta
  const told = await alertTeam({ submissionId, stage: 'Agria Commercial non ha registrato i recapiti del concierge', lead: { ...lead, rows: conciergeRows(lead) } });
  if (!told) throw new Error('Recapiti del concierge non registrati');
  return { ok: true };
}
