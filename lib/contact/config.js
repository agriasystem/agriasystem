// =====================================================================
//  Configurazione del modulo contatti. I segreti (chiave reCAPTCHA, segreto
//  di Agria Commercial, chiave Resend) stanno solo in variabili d'ambiente.
//  Solo lato server: nessun componente client importa questo file.
// =====================================================================

// Nomi di dominio in più accettati dalla verifica reCAPTCHA, separati da
// virgola (CONTACT_EXTRA_HOSTNAMES). Vuota in produzione: serve solo alle
// anteprime, dove la imposta chi gestisce Vercel. Nessun dominio fisso nel codice.
const extraHostnames = String(process.env.CONTACT_EXTRA_HOSTNAMES || '')
  .split(',')
  .map((name) => name.trim().toLowerCase())
  .filter((name) => /^[a-z0-9.-]+$/.test(name));

// reCAPTCHA v3
export const RECAPTCHA = {
  actions: { contact: 'contact_form', concierge: 'concierge' },
  verifyUrl: 'https://www.google.com/recaptcha/api/siteverify',
  // la chiave è registrata per agriasystem.com e localhost. In produzione
  // localhost non vale: chiunque può generare un token dal proprio computer.
  hostnames: ['agriasystem.com', 'www.agriasystem.com', ...(process.env.VERCEL_ENV === 'production' ? [] : ['localhost']), ...extraHostnames],
  defaultMinScore: 0.5,
};

// Limite di richieste per indirizzo IP (per istanza del server)
export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 };

// Timeout e ripetizione delle chiamate esterne
export const HTTP = { timeoutMs: 8000, retryDelayMs: 700 };
