// =====================================================================
//  CITAZIONI v2 (Prompt 38, punti 4.2.6 e 7.8). Solo citazioni vere, con
//  consenso scritto, inserite così come sono. Con l'array vuoto la sezione
//  della home non compare; con una citazione è un blocco singolo senza frecce.
//
//  @typedef {Object} Testimonial
//  @property {string} quote    testo, così come è stato dato
//  @property {string} name
//  @property {string} role     ruolo e azienda
//  @property {string} [project] chiave del progetto (content/v2/projects.js)
// =====================================================================

/** @type {Testimonial[]} */
export const testimonials = [];

export const section = { label: 'DICONO DI NOI', title: 'Che cosa dicono i titolari che lavorano con noi', prev: 'Citazione precedente', next: 'Citazione successiva' };
