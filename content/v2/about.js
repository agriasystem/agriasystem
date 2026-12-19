// =====================================================================
//  SU DI NOI v2 (Prompt 38, punto 7.6). Niente età, niente numero di
//  persone. Perugia: sì, qui. Foto: public/images/team (bianco e nero).
//
//  @typedef {Object} Founder
//  @property {string} id       ancora e @id dei dati strutturati
//  @property {string} name
//  @property {string} role
//  @property {string} text
//  @property {{src:string, width:number, height:number}|null} photo   null: iniziali
//  @property {string|null} linkedin   solo profili veri
//  @typedef {{src:string, width:number, height:number, alt:string}} Photo
// =====================================================================

import { COMMON } from './terms.js';

export const meta = {
  title: 'Su di noi: chi c\'è dietro Agria System | Agria System',
  description:
    'Agria System unisce i sistemi digitali delle aziende di ospitalità, vino, olio e ristorazione. Sviluppo interno, sede a Perugia, progetti in tutta Italia.',
  path: '/su-di-noi',
};
export const updated = '2026-12-19';

export const hero = {
  h1: 'Uniamo i sistemi digitali di chi ospita, produce e cucina.',
  paragraphs: [
    'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per le aziende dell\'ospitalità, del vino, dell\'olio e della ristorazione.',
    'Lavoriamo in quattro settori e basta. Conosciamo le loro stagioni, i loro canali di vendita e i loro strumenti, e quando arriviamo sappiamo già dove guardare.',
    'Siamo a Perugia e lavoriamo con aziende di tutta Italia.',
  ],
};

const P = (file, width, height, alt) => ({ src: `/images/team/${file}.webp`, width, height, alt });

// Foto di gruppo (IMG_8532)
export const group = P('gruppo', 1600, 1067, 'I fondatori di Agria System davanti a una vetrata');

export const method = {
  title: ['Come lavoriamo.', 'Cinque regole, sempre le stesse.'],
  items: [
    {
      icon: 'code',
      title: 'Sviluppiamo internamente',
      text: 'Nessun subappalto. Chi costruisce il vostro sistema è chi vi risponde quando serve una modifica.',
    },
    { icon: 'target', title: 'Quattro settori e basta', text: 'Strutture ricettive, vino, olio e ristorazione. Lavoriamo dove conosciamo il mestiere.' },
    {
      icon: 'doc',
      title: 'Prima l\'analisi, poi la proposta',
      text: `Guardiamo come lavorate oggi, poi scriviamo ${COMMON.proposta}.`,
    },
    { icon: 'key', title: 'Codice e dati restano vostri', text: `${COMMON.proprieta} ${COMMON.dominio}` },
    {
      icon: 'check',
      title: 'Scegliamo i progetti che portano un risultato',
      text: 'Se un progetto non cambia il modo in cui lavorate o vendete, ve lo diciamo prima di partire e vi indichiamo cosa conviene fare.',
    },
  ],
};

export const founders = {
  title: 'I fondatori.',
  linkedin: 'LinkedIn',
  /** @type {Founder[]} */
  people: [
    {
      id: 'matteo-garuzzo',
      name: 'Matteo Garuzzo',
      role: 'Founder, CEO & CTO',
      text: 'Guida la strategia e l\'architettura tecnica dei progetti.',
      // Ritratto già pubblicato sul sito, in attesa di sapere a quale serie dei nuovi scatti
      // (B, C, D, E) corrisponde: [DATO DA INSERIRE: serie di ritratti]
      photo: { src: '/images/team/matteo-garuzzo.jpg', width: 800, height: 800 },
      linkedin: null,
    },
    {
      id: 'matteo-de-pilla',
      name: 'Matteo De Pilla',
      role: 'Co-Founder, Head of Engineering & AI',
      text: 'Segue lo sviluppo del software, le integrazioni e i componenti AI.',
      // Ritratto già pubblicato sul sito, in attesa di sapere a quale serie dei nuovi scatti
      // (B, C, D, E) corrisponde: [DATO DA INSERIRE: serie di ritratti]
      photo: { src: '/images/team/matteo-de-pilla.jpg', width: 800, height: 800 },
      linkedin: null,
    },
    {
      id: 'alessandro-poponi',
      name: 'Alessandro Poponi',
      role: 'Co-Founder, Head of Sales & Business Development',
      text: 'Segue i clienti dal primo contatto in poi. È lui a richiamarvi.',
      photo: { src: '/images/team/alessandro-poponi.webp', width: 1067, height: 1600 },
      linkedin: null,
    },
  ],
};

// Fila "Chi c'è dietro" della home: scatti verticali, diversi dai ritratti
/** @type {Photo[]} */
export const row = [
  P('fila-1', 1067, 1600, 'Ritratto di profilo davanti a una parete metallica'),
  P('fila-2', 1067, 1600, 'Ritratto davanti a una vetrata'),
  P('fila-3', 1067, 1600, 'Ritratto con una polo scura davanti a una vetrata'),
  P('fila-4', 1067, 1600, 'Ritratto con occhiali chiari davanti a una vetrata'),
  P('fila-5', 1067, 1600, 'Ritratto con occhiali scuri davanti a una parete metallica'),
  P('fila-6', 1067, 1600, 'I fondatori di Agria System in piedi davanti a una vetrata'),
];

export const servicesTitle = 'Cosa facciamo';
