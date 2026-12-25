// =====================================================================
//  SU DI NOI v2 (riscrittura del 25/12/2026, Lotto 4). Niente età, niente numero di
//  persone. Perugia: sì, qui. Foto: public/images/team (bianco e nero).
//
//  @typedef {Object} Founder
//  @property {string} id       ancora e @id dei dati strutturati
//  @property {string} name
//  @property {string} role
//  @property {string} text
//  @property {{src:string, width:number, height:number, low?:boolean}|null} photo   null: iniziali;
//      low: il volto è nella metà bassa dello scatto
//  @property {string|null} linkedin   solo profili veri
//  @typedef {{src:string, width:number, height:number, alt:string}} Photo
// =====================================================================

import { COMMON, METODO } from './terms.js';

export const meta = {
  title: 'Chi è Agria System e come lavora | Agria System',
  description:
    'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per ospitalità, ristorazione, vino e olio, con sede a Perugia e clienti in tutta Italia.',
  path: '/su-di-noi',
};
export const updated = '2026-12-25';

export const hero = {
  h1: 'Chi è Agria System e come lavora',
  paragraphs: [
    'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per strutture ricettive, ristoranti, cantine e frantoi, e segue ogni progetto dal primo confronto alla manutenzione.',
    'Abbiamo scelto quattro settori perché condividono lo stesso problema, cioè vendere direttamente senza aggiungere lavoro a chi è già impegnato con ospiti, clienti e produzione.',
    'La nostra sede è a Perugia e lavoriamo con aziende di tutta Italia, al telefono, in videochiamata e con proposte sempre scritte.',
  ],
};

const P = (file, width, height, alt) => ({ src: `/images/team/${file}.webp`, width, height, alt });

// Foto di gruppo (IMG_8532)
export const group = P('gruppo', 1600, 1067, 'I fondatori di Agria System davanti a una vetrata');

export const method = {
  title: ['Cinque regole che seguiamo', 'in ogni progetto'],
  items: [
    {
      icon: 'code',
      title: 'Sviluppiamo tutto internamente',
      text: 'Non affidiamo il lavoro a terzi, quindi chi costruisce il vostro strumento lo conosce e vi risponde quando serve una modifica.',
    },
    {
      icon: 'target',
      title: 'Lavoriamo solo in quattro settori',
      text: 'Ospitalità, ristorazione, vino e olio hanno stagioni, canali di vendita e programmi propri, e concentrarci su questi ci permette di proporvi soluzioni pertinenti.',
    },
    { icon: 'doc', title: METODO.title, text: METODO.text },
    { icon: 'key', title: 'Dati e codice restano alla vostra azienda', text: `${COMMON.proprieta} ${COMMON.dominio}` },
    {
      icon: 'check',
      title: 'Vi diciamo anche quando un progetto non conviene',
      text: 'Se un intervento non cambia il modo in cui lavorate o vendete, ve lo diciamo prima di iniziare e vi indichiamo dove ha più senso investire.',
    },
  ],
};

// Domande sull'azienda, anche nei dati strutturati (FAQPage)
export const faq = {
  title: 'Domande su Agria System',
  items: [
    {
      q: 'Di che cosa si occupa Agria System?',
      a: 'Sviluppa siti web, e-commerce su Shopify, gestionali e assistenti AI per strutture ricettive, ristoranti, cantine e frantoi. Si occupa anche della visibilità su Google e sugli assistenti AI e della manutenzione dei progetti consegnati.',
    },
    {
      q: 'Dove si trova Agria System e con quali aziende lavora?',
      a: 'La sede è a Perugia, in Umbria, e i progetti riguardano aziende di tutta Italia. Il primo confronto avviene al telefono o in videochiamata, quindi la distanza non è un ostacolo.',
    },
    {
      q: 'Chi sviluppa i progetti?',
      a: 'Li sviluppiamo internamente, senza affidarli a terzi. Matteo Garuzzo guida la strategia e l\'architettura tecnica, Matteo De Pilla lo sviluppo e l\'intelligenza artificiale, mentre Alessandro Poponi segue i clienti fin dalla prima telefonata.',
    },
    {
      q: 'Lavorate anche per altri settori?',
      a: 'No, ci dedichiamo solo a ospitalità, ristorazione, vino e olio. Se la vostra attività ne unisce più di uno, per esempio un agriturismo che produce olio, possiamo seguirla in un unico progetto.',
    },
  ],
};

export const founders = {
  title: 'Le persone con cui parlerete',
  linkedin: 'LinkedIn',
  /** @type {Founder[]} */
  people: [
    {
      id: 'matteo-garuzzo',
      name: 'Matteo Garuzzo',
      role: 'Founder, CEO & CTO',
      text: 'Guida la strategia di Agria System e definisce l\'architettura tecnica di ogni progetto.',
      photo: { src: '/images/team/matteo-garuzzo.jpg', width: 800, height: 800 },
      linkedin: null,
    },
    {
      id: 'matteo-de-pilla',
      name: 'Matteo De Pilla',
      role: 'Co-Founder, Head of Engineering & AI',
      text: 'Segue lo sviluppo del software, i collegamenti tra i sistemi e gli assistenti AI.',
      photo: { src: '/images/team/matteo-de-pilla.jpg', width: 800, height: 800 },
      linkedin: null,
    },
    {
      id: 'alessandro-poponi',
      name: 'Alessandro Poponi',
      role: 'Co-Founder, Head of Sales & Business Development',
      text: 'Segue i clienti dal primo contatto ed è la persona che vi richiama dopo la vostra richiesta.',
      photo: { src: '/images/team/alessandro-poponi.webp', width: 1067, height: 1600, low: true },
      linkedin: null,
    },
  ],
};

// Scatti verticali usati in passato nella home: tenuti da parte per un uso futuro
/** @type {Photo[]} */
export const row = [
  P('fila-1', 1067, 1600, 'Ritratto di profilo davanti a una parete metallica'),
  P('fila-2', 1067, 1600, 'Ritratto davanti a una vetrata'),
  P('fila-3', 1067, 1600, 'Ritratto con una polo scura davanti a una vetrata'),
  P('fila-4', 1067, 1600, 'Ritratto con occhiali chiari davanti a una vetrata'),
  P('fila-5', 1067, 1600, 'Ritratto con occhiali scuri davanti a una parete metallica'),
  P('fila-6', 1067, 1600, 'I fondatori di Agria System in piedi davanti a una vetrata'),
];

export const servicesTitle = 'Che cosa possiamo sviluppare per voi';
