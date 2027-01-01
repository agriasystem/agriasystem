// =====================================================================
//  SITO v2 — recapiti, WhatsApp e collegamenti (Prompt 38, punti 7.7 e 9.5).
//  Unica fonte del numero di telefono e di WhatsApp per tutto il sito.
//
//  Forma:
//  @typedef {Object} Contact
//  @property {string} phone        numero mostrato ("+39 366 344 5417")
//  @property {string} phoneHref    collegamento tel:
//  @property {string} whatsappBase messaggio precompilato, senza la pagina
//  @property {Object<string,string>} whatsappPages percorso → testo tra parentesi
//  I dati del titolare (P.IVA, sede) restano in content/site.js, usati anche
//  dalle pagine legali.
// =====================================================================

export const contact = {
  phone: '+39 366 344 5417',
  phoneHref: 'tel:+393663445417',
  whatsappNumber: '393663445417',
  whatsappBase: 'Buongiorno, vorrei parlare di un progetto con Agria System.',
  // pagine senza voce (legali, 404): nessuna parentesi
  whatsappPages: {
    '/': 'home',
    '/settori': 'settori',
    '/settori/strutture-ricettive': 'strutture ricettive',
    '/settori/cantine': 'settore vitivinicolo',
    '/settori/frantoi': 'frantoi e aziende olivicole',
    '/settori/ristorazione': 'ristorazione',
    '/servizi': 'servizi',
    '/servizi/sviluppo-siti-web': 'sviluppo siti web',
    '/servizi/sviluppo-siti-web/restyling-sito-web': 'restyling del sito',
    '/servizi/sviluppo-siti-web/landing-page': 'landing page',
    '/servizi/sviluppo-ecommerce': 'sviluppo e-commerce',
    '/servizi/sviluppo-ecommerce/restyling-ecommerce': 'restyling e-commerce',
    '/servizi/sviluppo-ecommerce/ecommerce-monopagina': 'e-commerce monopagina',
    '/servizi/chatbot-e-integrazioni-ai': 'chatbot e integrazioni AI',
    '/servizi/chatbot-e-integrazioni-ai/chatbot-ai': 'chatbot AI',
    '/servizi/chatbot-e-integrazioni-ai/chatbot-whatsapp': 'chatbot per WhatsApp',
    '/servizi/chatbot-e-integrazioni-ai/agenti-ai': 'agenti AI',
    '/servizi/chatbot-e-integrazioni-ai/automazione-processi': 'automazione dei processi',
    '/servizi/chatbot-e-integrazioni-ai/consulenza-ai': 'consulenza AI',
    '/servizi/gestionali-e-software': 'gestionali e software',
    '/servizi/gestionali-e-software/software-su-misura': 'software su misura',
    '/servizi/gestionali-e-software/sviluppo-crm': 'sviluppo CRM',
    '/servizi/gestionali-e-software/portale-clienti': 'portali e aree riservate',
    '/servizi/gestionali-e-software/web-app': 'sviluppo web app',
    '/servizi/seo-geo-aeo': 'posizionamento su Google e AI',
    '/servizi/agria-care': 'Agria Care',
    '/soluzioni/prenotazioni-dirette': 'prenotazioni dirette',
    '/soluzioni/vendita-online-e-horeca': 'vendere vino e olio online',
    '/soluzioni/assistente-ai': 'assistente AI',
    '/soluzioni/collegare-gestionale-e-sito': 'collegare sito e gestionale',
    '/soluzioni/da-excel-a-gestionale': 'da Excel a un gestionale',
    '/progetti': 'progetti',
    '/integrazioni': 'integrazioni',
    '/costi-e-tempi': 'costi e tempi',
    '/progetti-complessi': 'progetti complessi',
    '/progetti/villa-relax': 'progetto Villa Relax',
    '/progetti/agriturismo-la-mora': 'progetto La Mora',
    '/progetti/il-ristorantino-della-carne': 'progetto Il Ristorantino della Carne',
    '/su-di-noi': 'su di noi',
    '/contatti': 'contatti',
    '/blog': 'blog',
  },
};

// Messaggio precompilato per la pagina: il visitatore lo vede prima di inviarlo.
export function whatsappMessage(path = '') {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  const label = contact.whatsappPages[clean] || (clean.startsWith('/blog/') ? contact.whatsappPages['/blog'] : null);
  return label ? `${contact.whatsappBase} (Pagina: ${label})` : contact.whatsappBase;
}

export const whatsappHref = (path) => `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(whatsappMessage(path))}`;

// Etichette comuni dei bottoni
export const labels = {
  // gratuita è la prima telefonata: le analisi scritte a pagamento lo dicono nella
  // loro pagina (consulenza AI, analisi dei processi, analisi di visibilità)
  form: 'Consulenza gratuita',
  formShort: 'Consulenza gratuita',
  whatsapp: 'Scriveteci su WhatsApp',
  whatsappShort: 'WhatsApp',
  newTab: '(si apre in una nuova scheda)',
  skip: 'Vai al contenuto',
  home: 'Home',
  insights: 'Approfondimenti',
  allPosts: 'Tutti gli articoli',
  faq: 'Domande frequenti',
};

export const location = 'Perugia, Italia';

// Profili ufficiali: visibili nel piè di pagina e ripetuti nei dati strutturati.
/** @type {{label:string, href:string}[]} */
export const social = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/agriasystem' },
  { key: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/agriasystem' },
  { key: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/agriasystem' },
];

// sameAs: i profili qui sopra più la scheda Google Business Profile (cid: il
// numero fisso della scheda su Maps).
export const sameAs = [...social.map((item) => item.href), 'https://www.google.com/maps?cid=10945014377467991577'];
