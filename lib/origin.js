// Da dove è arrivato chi scrive: solo il nome della categoria (Google, ChatGPT,
// LinkedIn...), mai l'indirizzo. Serve a sapere quali canali portano richieste.
// Niente cookie né memorie del browser: il browser conserva da sé la pagina di
// partenza finché si resta sul sito (document.referrer), e l'indirizzo iniziale
// sta nei dati di navigazione. Il server accetta solo le voci di ORIGINS.
const RULES = [
  [/(^|\.)(chatgpt|openai)\.com$/, 'ChatGPT'],
  [/(^|\.)perplexity\.ai$/, 'Perplexity'],
  [/^gemini\.google\.com$/, 'Gemini'],
  [/^copilot\.microsoft\.com$/, 'Copilot'],
  [/(^|\.)claude\.ai$/, 'Claude'],
  [/(^|\.)mistral\.ai$/, 'Mistral'],
  [/(^|\.)google\.[a-z.]+$/, 'Google'],
  [/(^|\.)bing\.com$/, 'Bing'],
  [/(^|\.)(duckduckgo\.com|ecosia\.org|qwant\.com|yahoo\.com)$/, 'Altro motore'],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, 'LinkedIn'],
  [/(^|\.)(facebook\.com|instagram\.com|threads\.net)$/, 'Facebook o Instagram'],
  [/(^|\.)(lamoraassisi\.com|villaassisi\.it|ilristorantinodellacarne\.it)$/, 'Sito di un cliente'],
];

export const ORIGINS = [...new Set(RULES.map(([, name]) => name)), 'Altro sito', 'Diretto'];

const named = (host) => RULES.find(([rule]) => rule.test(host))?.[1];

// Solo nel browser.
export function visitOrigin() {
  try {
    const start = new URL(performance.getEntriesByType('navigation')[0]?.name || window.location.href);
    // gli assistenti AI a volte non dicono la pagina di partenza ma firmano il link
    const signed = named((start.searchParams.get('utm_source') || '').toLowerCase());
    if (signed) return signed;
    if (!document.referrer) return 'Diretto';
    const host = new URL(document.referrer).hostname.toLowerCase();
    if (host === window.location.hostname) return 'Diretto';
    return named(host) || 'Altro sito';
  } catch {
    return 'Diretto';
  }
}
