// reCAPTCHA v3 nel browser. Si carica una sola volta e solo quando qualcuno usa
// i campi dei recapiti (modulo contatti o concierge), dove l'avviso è già
// visibile: prima di quel momento nessuna richiesta parte verso Google.
// Dal dominio recaptcha.net, come indica Google: su google.com ci sarebbero anche i
// cookie degli altri suoi servizi.
const KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
let loading = null;

export function loadRecaptcha() {
  if (!KEY || typeof window === 'undefined') return Promise.resolve(null);
  if (window.grecaptcha?.execute) return Promise.resolve(window.grecaptcha);
  if (!loading) {
    loading = new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = `https://www.recaptcha.net/recaptcha/api.js?render=${encodeURIComponent(KEY)}`;
      script.async = true;
      script.onload = () => window.grecaptcha.ready(() => resolve(window.grecaptcha));
      script.onerror = () => {
        loading = null;
        resolve(null);
      };
      document.head.appendChild(script);
    });
  }
  return loading;
}

// Token appena generato (due minuti, un solo uso). Senza token il server rifiuta.
export async function recaptchaToken(action) {
  const timeout = new Promise((resolve) => setTimeout(() => resolve(''), 8000));
  const token = (async () => {
    const grecaptcha = await loadRecaptcha();
    return grecaptcha ? grecaptcha.execute(KEY, { action }) : '';
  })().catch(() => '');
  return Promise.race([token, timeout]);
}

// identificativo della richiesta: il server lo usa per scartare i doppi invii
export const newId = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
