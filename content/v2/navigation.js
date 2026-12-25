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
    featured: { label: 'UN NOSTRO PROGETTO', link: 'Guardate il progetto' },
  },
  services: {
    title: 'Servizi',
    solutionsTitle: 'Soluzioni',
    all: { label: 'Tutti i servizi', href: '/servizi' },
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
  right: 'Agria System · Perugia',
};

// Strumenti gratuiti (Fase 2): spazio predisposto, nessuna pagina.
/** @type {{slug:string, title:string, text:string}[]} */
export const tools = [];
