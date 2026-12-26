// =====================================================================
//  Modulo contatti: campi, valori ammessi, limiti e validazione.
//  Unica fonte per il browser (components/v2/form/ContactForm.jsx) e per il
//  server (app/api/contact). I value sono quelli inviati ad Agria Commercial
//  (nella descrizione) e mostrati nell'email al team. label, hint e icon sono
//  solo per l'interfaccia.
//  Quattro passi (26/12/2026): settore, obiettivo e tempistica, una domanda per
//  schermata, poi recapiti, messaggio e privacy.
// =====================================================================

// agria: il codice del settore per Agria Commercial (docs/modulo-sito.md del suo
// repository).
export const SECTORS = [
  { value: 'Hospitality', label: 'Strutture ricettive', hint: 'Agriturismi, hotel, B&B', icon: 'bed', agria: 'hospitality' },
  { value: 'Ristorazione', label: 'Ristorazione', hint: 'Ristoranti, trattorie, pizzerie', icon: 'fork', agria: 'ristorazione' },
  { value: 'Cantina / Vitivinicolo', label: 'Cantina', hint: 'Cantine e aziende vitivinicole', icon: 'wine', agria: 'cantina' },
  { value: 'Frantoio / Olivicolo', label: 'Frantoio', hint: 'Frantoi e aziende olivicole', icon: 'olive', agria: 'frantoio' },
  { value: 'Altro', label: 'Un altro settore', hint: 'Ditecelo al telefono', icon: 'layers', agria: 'altro' },
];

// value: nome del servizio (content/v2/services.js, campo goal) o, per il
// restyling, del pacchetto di Sviluppo siti web; label:
// l'obiettivo come lo legge il visitatore.
export const SERVICES = [
  { value: 'Sviluppo siti web', label: 'Un sito nuovo', hint: 'Richieste e prenotazioni dirette', icon: 'web' },
  { value: 'Restyling del sito', label: 'Rifare il sito', hint: 'Restyling di quello che avete', icon: 'layers' },
  { value: 'Sviluppo e-commerce', label: 'Vendere online', hint: 'E-commerce', icon: 'cart' },
  { value: 'Chatbot e integrazioni AI', label: 'Rispondere ai clienti', hint: 'Chatbot e assistenti AI', icon: 'chat' },
  { value: 'Gestionali e software', label: 'Un gestionale', hint: 'Gestionali, CRM e software', icon: 'software' },
  { value: 'SEO, GEO e AEO', label: 'Farsi trovare online', hint: 'Su Google e negli assistenti AI', icon: 'search' },
  { value: 'Agria Care', label: 'Assistenza al sito attuale', hint: 'Manutenzione e modifiche', icon: 'care' },
  { value: 'Non ancora definito', label: 'Non lo so ancora', hint: 'Lo capiamo insieme', icon: 'message' },
];

export const TIMINGS = ['Il prima possibile', '1-3 mesi', '3-6 mesi', 'Oltre 6 mesi', 'Da definire'];

export const PREFERENCES = [{ value: 'Essere richiamati' }, { value: 'Ricevere informazioni via email' }];
export const DEFAULT_PREFERENCE = 'Essere richiamati';

// Identificatore della CTA da cui si apre il modulo (Prompt 38, punto 9.4):
// viaggia in un campo nascosto, mai nell'URL.
export const CTA_ID = /^[a-z0-9-]{1,60}$/;

// Prefissi internazionali: Italia per prima (predefinito), poi i paesi più
// vicini ai mercati dei clienti. value è il prefisso inviato.
export const PHONE_PREFIXES = [
  { value: '+39', label: 'Italia +39' },
  { value: '+378', label: 'San Marino +378' },
  { value: '+41', label: 'Svizzera +41' },
  { value: '+33', label: 'Francia +33' },
  { value: '+49', label: 'Germania +49' },
  { value: '+43', label: 'Austria +43' },
  { value: '+34', label: 'Spagna +34' },
  { value: '+351', label: 'Portogallo +351' },
  { value: '+44', label: 'Regno Unito +44' },
  { value: '+353', label: 'Irlanda +353' },
  { value: '+32', label: 'Belgio +32' },
  { value: '+31', label: 'Paesi Bassi +31' },
  { value: '+352', label: 'Lussemburgo +352' },
  { value: '+45', label: 'Danimarca +45' },
  { value: '+46', label: 'Svezia +46' },
  { value: '+47', label: 'Norvegia +47' },
  { value: '+358', label: 'Finlandia +358' },
  { value: '+48', label: 'Polonia +48' },
  { value: '+420', label: 'Repubblica Ceca +420' },
  { value: '+386', label: 'Slovenia +386' },
  { value: '+385', label: 'Croazia +385' },
  { value: '+30', label: 'Grecia +30' },
  { value: '+356', label: 'Malta +356' },
  { value: '+1', label: 'Stati Uniti e Canada +1' },
  { value: '+61', label: 'Australia +61' },
];
export const DEFAULT_PREFIX = '+39';

export const LIMITS = {
  azienda: 120,
  messaggio: 2000,
  nome: 60,
  cognome: 60,
  email: 254,
};

// Campo trappola per i bot: nascosto a persone e tecnologie assistive.
export const HONEYPOT = 'sito_web';

export const EMPTY_VALUES = {
  settore: '',
  azienda: '',
  servizio: '',
  tempistica: '',
  messaggio: '',
  nome: '',
  cognome: '',
  email: '',
  prefisso: DEFAULT_PREFIX,
  telefono: '',
  preferenza: DEFAULT_PREFERENCE,
  privacy: false,
  [HONEYPOT]: '',
};

// Passi del modulo: titolo, campi e ordine di validazione.
export const STEPS = [
  { key: 'settore', fields: ['settore'] },
  { key: 'servizio', fields: ['servizio'] },
  { key: 'tempistica', fields: ['tempistica'] },
  { key: 'recapiti', fields: ['nome', 'cognome', 'azienda', 'email', 'telefono', 'preferenza', 'messaggio', 'privacy'] },
];

// solo caratteri ammessi in un indirizzo: un elenco di indirizzi o un nome con le
// parentesi angolari non passa (finirebbe nel "rispondi a" dell'email interna)
const EMAIL = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*\.(?:[a-z]{2,}|xn--[a-z0-9-]+)$/i;
const PHONE_CHARS = /^[0-9\s./()-]+$/;
const text = (value) => (typeof value === 'string' ? value.trim() : '');
const allowed = (list, value) => list.some((item) => (typeof item === 'string' ? item : item.value) === value);

// Messaggi d'errore per campo (italiano, sotto il campo).
const RULES = {
  settore: (v) => (allowed(SECTORS, v.settore) ? null : 'Scegliete il settore della vostra azienda.'),
  azienda: (v) => {
    const value = text(v.azienda);
    if (!value) return 'Inserite il nome della vostra azienda.';
    if (value.length > LIMITS.azienda) return `Massimo ${LIMITS.azienda} caratteri.`;
    return null;
  },
  servizio: (v) => (allowed(SERVICES, v.servizio) ? null : 'Scegliete un obiettivo.'),
  tempistica: (v) => (allowed(TIMINGS, v.tempistica) ? null : 'Scegliete quando vorreste partire.'),
  messaggio: (v) => (text(v.messaggio).length > LIMITS.messaggio ? `Massimo ${LIMITS.messaggio} caratteri.` : null),
  nome: (v) => {
    const value = text(v.nome);
    if (!value) return 'Inserite il nome.';
    if (value.length > LIMITS.nome) return `Massimo ${LIMITS.nome} caratteri.`;
    return null;
  },
  cognome: (v) => {
    const value = text(v.cognome);
    if (!value) return 'Inserite il cognome.';
    if (value.length > LIMITS.cognome) return `Massimo ${LIMITS.cognome} caratteri.`;
    return null;
  },
  email: (v) => {
    const value = text(v.email);
    if (!value) return 'Inserite l’indirizzo email.';
    if (value.length > LIMITS.email || !EMAIL.test(value)) return 'Controllate l’indirizzo email: sembra incompleto.';
    return null;
  },
  telefono: (v) => {
    const value = text(v.telefono);
    if (!allowed(PHONE_PREFIXES, v.prefisso)) return 'Scegliete il prefisso internazionale.';
    if (!value) return 'Inserite il numero di telefono.';
    const digits = value.replace(/\D/g, '');
    if (!PHONE_CHARS.test(value) || digits.length < 6 || digits.length > 14) return 'Controllate il numero: solo cifre, da 6 a 14.';
    return null;
  },
  preferenza: (v) => (allowed(PREFERENCES, v.preferenza) ? null : 'Scegliete come preferite essere ricontattati.'),
  privacy: (v) => (v.privacy === true ? null : 'Confermate di avere letto l’informativa privacy.'),
};

// Errori dei campi indicati: { campo: messaggio } (vuoto se tutto è valido).
export function validateFields(values, fields) {
  return fields.reduce((errors, field) => {
    const message = RULES[field]?.(values);
    if (message) errors[field] = message;
    return errors;
  }, {});
}

export const validateAll = (values) => validateFields(values, Object.keys(RULES));

// Numero completo in formato internazionale: "+39 333 1234567" → "+393331234567".
export const fullPhone = (values) => `${values.prefisso}${text(values.telefono).replace(/\D/g, '')}`;
