// =====================================================================
//  Content-Security-Policy del sito: che cosa il browser può caricare ed
//  eseguire. Due livelli, che valgono insieme:
//  1. intestazione su ogni risposta (next.config.js): solo i domini elencati;
//  2. meta scritto in ogni pagina statica dopo la build (scripts/csp.mjs), con
//     l'impronta SHA-256 di ogni script in linea: in quelle pagine uno script
//     iniettato non parte, perché 'unsafe-inline' non vale più.
//  /promo si rigenera ogni 5 minuti e resta al livello 1.
//  'unsafe-inline' resta per gli stili: gli attributi style di React, di
//  next/image e di reCAPTCHA non hanno un'impronta possibile. Uno stile non
//  esegue codice.
//  Servizi ammessi: reCAPTCHA (modulo e concierge), foto Unsplash, Agria
//  Commercial (pagina /promo). Un servizio nuovo va aggiunto qui e nella
//  privacy policy. CommonJS: lo leggono next.config.js e gli script.
// =====================================================================

// recaptcha.net è il dominio usato (senza i cookie di google.com); google.com resta
// ammesso perché Google può rimandare lì
const RECAPTCHA_API = ['https://www.recaptcha.net/recaptcha/', 'https://www.google.com/recaptcha/'];
const RECAPTCHA = [...RECAPTCHA_API, 'https://www.gstatic.com/recaptcha/'];
const COMMERCIAL = 'https://commercial.agriasystem.com';
// solo in sviluppo: next dev compila nel browser e usa un WebSocket
const DEV = process.env.NODE_ENV === 'development';

const policy = (rules) =>
  Object.entries(rules)
    .map(([name, values]) => `${name} ${values.filter(Boolean).join(' ')}`)
    .join('; ');

const headerPolicy = () =>
  policy({
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-inline'", DEV && "'unsafe-eval'", ...RECAPTCHA],
    'script-src-attr': ["'none'"],
    'style-src': ["'self'", "'unsafe-inline'"],
    'img-src': ["'self'", 'data:', 'https://images.unsplash.com', COMMERCIAL],
    'font-src': ["'self'"],
    'connect-src': ["'self'", ...RECAPTCHA_API, COMMERCIAL, DEV && 'ws:'],
    'frame-src': [...RECAPTCHA_API, 'https://recaptcha.google.com/recaptcha/'],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'self'"],
  });

// hashes: impronte in base64 degli script in linea della pagina
const pagePolicy = (hashes) => policy({ 'script-src': ["'self'", ...hashes.map((hash) => `'sha256-${hash}'`), ...RECAPTCHA] });

module.exports = { headerPolicy, pagePolicy };
