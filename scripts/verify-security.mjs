// Controlla le protezioni del sito su un indirizzo vero: intestazioni, impronte
// degli script in linea, segreti nei file del browser, comportamento delle due
// rotte che ricevono dati. Non invia nessuna richiesta valida: ogni prova viene
// rifiutata prima di reCAPTCHA e di Agria Commercial.
//   node scripts/verify-security.mjs https://agriasystem.com
//   --limite prova anche il limite di richieste: per 10 minuti quel computer non
//   può più usare i moduli del sito
import { createHash } from 'node:crypto';

const base = (process.argv.find((arg) => /^https?:/.test(arg)) || 'http://localhost:3000').replace(/\/$/, '');
const limit = process.argv.includes('--limite');
const local = base.includes('localhost');
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? 'OK ' : 'NO '} ${name}${ok || !detail ? '' : `: ${detail}`}`);
};

// 1. intestazioni
const home = await fetch(`${base}/`);
const header = (name) => home.headers.get(name) || '';
const csp = header('content-security-policy');
["default-src 'self'", "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'self'", "script-src-attr 'none'"].forEach((rule) => check(`CSP: ${rule}`, csp.includes(rule), csp));
check("CSP: niente 'unsafe-eval', niente domini jolly", !/unsafe-eval|\s\*(\s|;|$)|https:(\s|;|$)/.test(csp), csp);
check('HSTS di almeno un anno', Number(/max-age=(\d+)/.exec(header('strict-transport-security'))?.[1]) >= 31536000, header('strict-transport-security'));
check('X-Content-Type-Options: nosniff', header('x-content-type-options') === 'nosniff');
check('X-Frame-Options', /SAMEORIGIN|DENY/.test(header('x-frame-options')));
check('Referrer-Policy', header('referrer-policy') === 'strict-origin-when-cross-origin');
check('Permissions-Policy: fotocamera, microfono e posizione spenti', /camera=\(\).*microphone=\(\).*geolocation=\(\)/.test(header('permissions-policy')));
check('Cross-Origin-Opener-Policy: same-origin', header('cross-origin-opener-policy') === 'same-origin');
check('X-Powered-By assente', !header('x-powered-by'));
if (!local) {
  const plain = await fetch(base.replace('https:', 'http:'), { redirect: 'manual' });
  check('HTTP rimanda a HTTPS', [301, 307, 308].includes(plain.status) && (plain.headers.get('location') || '').startsWith('https:'), String(plain.status));
}

// 2. ogni pagina: gli script in linea sono solo quelli con l'impronta dichiarata
const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const paths = [...sitemap.matchAll(/<loc>https?:\/\/[^/<]+([^<]*)<\/loc>/g)].map(([, path]) => path || '/');
const pages = [...new Set([...paths, '/crediti-immagini'])];
const wrong = [];
const chunks = new Set();
let inline = 0;
for (const path of pages) {
  const html = await (await fetch(base + path)).text();
  const meta = /<meta http-equiv="Content-Security-Policy" content="([^"]*)"/.exec(html)?.[1] || '';
  const codes = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)].filter(([, attributes]) => !/\bsrc=/.test(attributes) && !/type="application\/(ld\+)?json"/.test(attributes));
  const missing = codes.filter(([, , code]) => !meta.includes(createHash('sha256').update(code).digest('base64')));
  inline += codes.length;
  if (!meta || meta.includes('unsafe-inline') || missing.length) wrong.push(`${path} (${meta ? `${missing.length} senza impronta` : 'senza policy'})`);
  [...html.matchAll(/\/_next\/static\/[^"'\\ ]+\.js/g)].forEach(([file]) => chunks.add(file));
}
check(`Script in linea con impronta su ${pages.length} pagine (${inline} script), senza 'unsafe-inline'`, !wrong.length, wrong.slice(0, 5).join(', '));

// 3. file JavaScript scaricati dal browser: nessun segreto e nessuna mappa
const SECRET = /RECAPTCHA_SECRET_KEY|MODULO_SITO_SEGRETO|AGRIA_COMMERCIAL_MODULO_URL|RESEND_API_KEY|INDEXNOW_KEY|UNSPLASH_ACCESS_KEY|\bre_[A-Za-z0-9]{8,}_[A-Za-z0-9]{16,}|\bsk-[A-Za-z0-9_-]{20,}|BEGIN [A-Z ]*PRIVATE KEY|api\/modulo-sito/;
const leaks = [];
const maps = [];
for (const file of chunks) {
  const code = await (await fetch(base + file)).text();
  if (SECRET.test(code)) leaks.push(file);
  if (/sourceMappingURL/.test(code)) maps.push(file);
}
check(`Nessun segreto in ${chunks.size} file del browser`, !leaks.length, leaks.join(', '));
check('Nessuna mappa del codice pubblicata', !maps.length, maps.join(', '));

// 4. le rotte che ricevono dati
const post = (path, body, headers = {}) =>
  fetch(base + path, { method: 'POST', redirect: 'manual', headers: { 'content-type': 'application/json', origin: base, ...headers }, body }).then(async (res) => ({ status: res.status, text: await res.text() }));
for (const path of ['/api/contact', '/api/concierge']) {
  const other = await post(path, '{}', { origin: 'https://altro-sito.example' });
  check(`${path}: richiesta da un altro sito rifiutata`, other.status === 403, String(other.status));
  const none = await fetch(base + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
  check(`${path}: richiesta senza provenienza rifiutata`, none.status === 403, String(none.status));
  const form = await post(path, 'a=1', { 'content-type': 'application/x-www-form-urlencoded' });
  check(`${path}: accetta solo JSON`, form.status === 415, String(form.status));
  const huge = await post(path, JSON.stringify({ messaggio: 'x'.repeat(30000) }));
  check(`${path}: oltre 20 KB rifiutata`, huge.status === 413, String(huge.status));
  const get = await fetch(base + path);
  check(`${path}: GET non ammesso`, get.status === 405, String(get.status));
  const trap = await post(path, JSON.stringify({ sito_web: 'http://spam.example', submissionId: 'prova-sicurezza' }));
  check(`${path}: trappola per i bot, risposta neutra`, trap.status === 200, String(trap.status));
}
const bad = await post('/api/concierge', JSON.stringify({ tipo: 'domanda', submissionId: 'prova-sicurezza', email: 'a@b.it,c@d.it', nome: '<script>', privacy: true }));
check('/api/concierge: dati non validi rifiutati, senza dettagli tecnici', bad.status === 400 && !/stack|Error:|node_modules/i.test(bad.text), `${bad.status} ${bad.text.slice(0, 120)}`);
if (limit) {
  let last = 0;
  for (let i = 0; i < 8; i += 1) last = (await post('/api/concierge', '{}')).status;
  check('Limite: oltre 5 tentativi in 10 minuti si ferma (429)', last === 429, String(last));
}
console.log(failed ? `${failed} controlli non superati.` : 'Tutti i controlli superati.');
process.exit(failed ? 1 : 0);
