// Controlli comuni alle rotte che ricevono dati dal sito (/api/contact e
// /api/concierge), prima di leggere il contenuto. Solo lato server.
import { SITE_URL } from '@/lib/seo';

export const MAX_BODY = 20_000; // byte
export const SUBMISSION_ID = /^[a-z0-9-]{8,64}$/i;

// La richiesta deve partire da una pagina di questo stesso sito: il browser
// scrive da sé l'intestazione Origin e un altro sito non può cambiarla.
function sameSite(headers) {
  const origin = headers.get('origin');
  const host = headers.get('x-forwarded-host') || headers.get('host');
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

// { input } oppure { status } con il motivo del rifiuto
export async function readJson(request) {
  if (!sameSite(request.headers)) return { status: 403 };
  if (!/^application\/json\b/i.test(request.headers.get('content-type') || '')) return { status: 415 };
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) return { status: 413 };
  const raw = await request.text().catch(() => '');
  if (!raw) return { status: 400 };
  if (Buffer.byteLength(raw) > MAX_BODY) return { status: 413 };
  try {
    const input = JSON.parse(raw);
    return input && typeof input === 'object' && !Array.isArray(input) ? { input } : { status: 400 };
  } catch {
    return { status: 400 };
  }
}

// Testo scritto da un visitatore: via i caratteri di controllo e quelli che
// cambiano il verso di lettura o non si vedono. Su una riga, salvo multiline.
// L'escape per l'HTML si fa dove il testo si stampa (lib/contact/notify.js).
const HIDDEN = /[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g;
export function clean(value, { multiline = false, max } = {}) {
  if (typeof value !== 'string') return '';
  const text = value.normalize('NFC').replace(HIDDEN, '');
  const out = multiline
    ? text.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, ' ').replace(/\n{3,}/g, '\n\n').trim()
    : text.replace(/[\u0000-\u001F\u007F\s]+/g, ' ').trim();
  return max ? out.slice(0, max) : out;
}

// Pagina di partenza: dal browser si accetta solo il percorso, il dominio lo
// mette il server. Nel gestionale non arrivano mai collegamenti ad altri siti.
export function pageUrl(value) {
  if (typeof value !== 'string' || value.length > 500) return undefined;
  try {
    const { pathname } = new URL(value, SITE_URL);
    return /^\/[a-z0-9/_.-]*$/i.test(pathname) && pathname.length <= 200 ? `${SITE_URL}${pathname}` : undefined;
  } catch {
    return undefined;
  }
}
