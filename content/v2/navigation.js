// =====================================================================
//  NAVIGAZIONE v2 — navbar, megamenu, menu mobile e footer (Prompt 38,
//  punti 5.2 e 4.2.9). Le voci di servizi, soluzioni, settori e progetti
//  arrivano dai rispettivi file dati: qui ci sono solo struttura ed etichette.
//
//  @typedef {Object} NavItem
//  @property {string} key
//  @property {string} label
//  @property {string} href
//  @property {'sectors'|'services'} [menu]   megamenu da aprire
//  @property {boolean} [hidden]              voce predisposta, non mostrata
// =====================================================================

/** @type {NavItem[]} */
export const nav = [
  { key: 'settori', label: 'Settori', href: '/settori', menu: 'sectors' },
  { key: 'servizi', label: 'Servizi e Soluzioni', href: '/servizi', menu: 'services' },
  { key: 'progetti', label: 'Progetti', href: '/progetti' },
  { key: 'su-di-noi', label: 'Su di noi', href: '/su-di-noi' },
  // Fase 2 (gennaio 2027): calcolatore "Quanto vi costano i portali". Solo predisposta.
  { key: 'strumenti', label: 'Strumenti gratuiti', href: '/strumenti', hidden: true },
];

export const megamenu = {
  sectors: {
    title: 'Settori',
    all: { label: 'Tutti i settori', href: '/settori' },
    // riquadro a destra: porta alla prova sulla home, mai al sito di un cliente
    featured: {
      label: 'PROVATELO',
      title: 'Che cosa risponde un assistente AI ai vostri clienti?',
      question: 'Avete posto il 14 giugno?',
      answer: 'Le raccolgo la richiesta e la struttura le conferma la camera.',
      link: 'Provate l\'assistente AI',
      href: '/#assistente',
    },
  },
  services: {
    title: 'Servizi',
    solutionsTitle: 'Soluzioni',
    guidesTitle: 'Prima di decidere',
    all: { label: 'Tutti i servizi', href: '/servizi' },
    // Servizi che si aprono con un clic: nome della voce, riga e prima
    // sotto-voce (la pagina del servizio). Le altre sotto-voci arrivano da
    // content/v2/subservices.js. Gli altri servizi sono collegamenti semplici.
    groups: {
      'sviluppo-siti-web': { title: 'Siti web', line: 'Sviluppo, restyling e landing page', first: { title: 'Sviluppo siti web', line: 'Il sito completo della vostra azienda.' } },
      'sviluppo-ecommerce': { title: 'E-commerce', line: 'Negozi su Shopify, restyling e monopagina', first: { title: 'Sviluppo e-commerce', line: 'Un negozio per vendere in Italia e all\'estero.' } },
      'chatbot-e-integrazioni-ai': { title: 'Integrazioni AI', line: 'Chatbot, agenti e automazioni', first: { title: 'Chatbot e integrazioni AI', line: 'Che cosa può fare l\'AI nella vostra azienda.' } },
      'gestionali-e-software': { title: 'Software e gestionali', line: 'Gestionali, CRM, portali e web app', first: { title: 'Gestionali di settore', line: 'Un solo strumento al posto dei fogli Excel.' } },
    },
  },
};

export const a11y = {
  home: 'Vai alla home di Agria System',
  open: 'Apri il menu',
  close: 'Chiudi il menu',
  menu: 'Menu',
  main: 'Navigazione principale',
  mobile: 'Menu del sito',
  contactBar: 'Contatti rapidi',
  follow: 'Seguiteci',
};

export const footer = {
  // prima voce evidenziata nella tessera chiara
  big: [
    { label: 'Settori', href: '/settori' },
    { label: 'Servizi', href: '/servizi' },
    { label: 'Progetti', href: '/progetti' },
    { label: 'Su di noi', href: '/su-di-noi' },
  ],
  services: 'SERVIZI',
  guides: 'PRIMA DI DECIDERE',
  projects: { label: 'PROGETTI', all: 'Tutti i progetti' },
  contact: {
    label: 'CONTATTI E LEGALE',
    whatsapp: 'WhatsApp',
    phone: 'Telefono',
    blog: { label: 'Blog', href: '/blog' },
    legal: [
      { label: 'Privacy policy', href: '/privacy-policy' },
      { label: 'Cookie policy', href: '/cookie-policy' },
      { label: 'Termini e condizioni', href: '/termini-e-condizioni' },
      { label: 'Note legali', href: '/note-legali' },
      { label: 'Crediti fotografici', href: '/crediti-immagini' },
    ],
  },
  // riga sotto il marchio, uguale in tutte le pagine
  about: 'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per strutture ricettive, ristoranti, cantine e frantoi in tutta Italia.',
  social: 'Profili social di Agria System',
  right: 'Agria System · Perugia',
};

// Strumenti gratuiti (Fase 2): spazio predisposto, nessuna pagina.
/** @type {{slug:string, title:string, text:string}[]} */
export const tools = [];
