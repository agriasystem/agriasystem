// =====================================================================
//  SU DI NOI v2 (nuova struttura del 26/12/2026: azienda, missione, visione,
//  principi, team). Niente età, niente numero di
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
  title: 'Su di noi: missione, visione e team | Agria System',
  description:
    'Agria System progetta e sviluppa siti, e-commerce, gestionali e assistenti AI per ospitalità, ristorazione, vino e olio. Sede a Perugia, clienti in Italia.',
  path: '/su-di-noi',
};
export const updated = '2026-12-30';

export const hero = {
  label: 'L\'AZIENDA',
  h1: 'Tecnologia per chi ospita, cucina e produce',
  sub: 'Agria System progetta e sviluppa gli strumenti digitali con cui strutture ricettive, ristoranti, cantine e frantoi vendono direttamente e lavorano con meno passaggi.',
};

// Apertura animata (components/v2/about/BrandFilm.jsx), in HTML e CSS. Quando
// c'è il video vero basta riempire `video`: { src: '/video/agria.mp4', poster:
// '/video/agria.webp' }. Il file va in public/video.
export const film = {
  video: null,
  alt: 'Animazione: i passaggi separati dietro una vendita, come telefono, email, Excel e portali, si allineano e diventano un solo percorso.',
  shots: ['Una camera, un tavolo, una bottiglia, una latta d\'olio.', 'Dietro ogni vendita ci sono troppi passaggi.', 'Noi li facciamo diventare uno solo.'],
  chips: [
    { icon: 'phone', label: 'Telefono' },
    { icon: 'mail', label: 'Email' },
    { icon: 'software', label: 'Excel' },
    { icon: 'globe', label: 'Portali' },
    { icon: 'message', label: 'WhatsApp' },
    { icon: 'card', label: 'Pagamenti' },
  ],
  claim: 'Tecnologia per ospitalità, ristorazione, vino e olio',
};

// Capitoli della pagina, nell'ordine dell'indice a sinistra
export const chapters = { company: 'L\'azienda', mission: 'Missione', vision: 'Visione', principles: 'Principi', team: 'Direzione' };

export const company = {
  title: 'Quattro settori, per scelta',
  paragraphs: [
    'Ospitalità, ristorazione, vino e olio hanno stagioni, margini e abitudini che un fornitore generico scopre a progetto iniziato. Abbiamo scelto di lavorare solo qui, così ogni strumento nasce già sapendo che cos\'è una prenotazione di agosto, una vendemmia o una campagna olearia.',
    'La sede è a Perugia, i clienti sono in tutta Italia. Per ogni progetto componiamo la squadra in base alle competenze che servono, e il responsabile tecnico resta lo stesso dall\'analisi all\'assistenza: quando chiedete una modifica, parlate con chi conosce già il vostro lavoro.',
  ],
  // solo fatti verificabili
  facts: [
    { value: '4', label: 'settori in cui lavoriamo' },
    { value: '60', label: 'giorni di garanzia dal collaudo' },
    { value: '1', label: 'responsabile tecnico per ogni progetto' },
    { value: '100%', label: 'dei dati resta della vostra azienda' },
  ],
};

export const mission = {
  title: 'Restituire a chi ospita, cucina e produce il controllo delle proprie vendite',
  text: 'Costruiamo gli strumenti con cui un\'azienda incontra i clienti senza intermediari, conserva i propri dati e smette di ricopiare le stesse informazioni da un programma all\'altro. Ogni progetto parte da un problema economico preciso, e si giudica da quanto lo riduce.',
};

export const vision = {
  title: 'Un\'azienda in cui tutti gli strumenti lavorano come uno solo',
  text: 'Sito, prenotazioni, pagamenti, gestionale e assistenti AI si passano le informazioni da soli. Le persone tornano a occuparsi di chi hanno davanti, e le decisioni si prendono su dati che appartengono a chi li ha generati. È il settore che vogliamo contribuire a costruire, un\'azienda alla\u00a0volta.',
};

const P = (file, width, height, alt) => ({ src: `/images/team/${file}.webp`, width, height, alt });

// Foto di gruppo (IMG_8532): non più in pagina dal 26/12/2026
export const group = P('gruppo', 1600, 1067, 'I fondatori di Agria System davanti a una vetrata');

export const method = {
  title: 'Cinque regole che valgono in ogni progetto',
  items: [
    {
      icon: 'code',
      title: 'Rispondiamo noi di tutto il progetto',
      text: 'Avete un solo interlocutore, dalla prima analisi all\'assistenza, e un responsabile tecnico che conosce ogni parte del lavoro.',
    },
    {
      icon: 'target',
      title: 'Restiamo nei nostri quattro settori',
      text: 'Concentrarci su stagioni, canali di vendita e programmi che conosciamo ci permette di proporvi soluzioni pertinenti.',
    },
    { icon: 'doc', title: METODO.title, text: `Ricevete un documento con ${COMMON.proposta}, scritto prima di iniziare qualsiasi lavoro.` },
    { icon: 'key', title: 'Dati e codice restano alla vostra azienda', text: `${COMMON.proprieta} ${COMMON.dominio}` },
    {
      icon: 'check',
      title: 'Vi diciamo anche quando un progetto non conviene',
      text: 'Se un intervento non cambia il modo in cui lavorate o vendete, ve lo diciamo prima e vi indichiamo dove ha più senso investire.',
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
      a: 'Il team di Agria System, che si compone in base al progetto. Matteo Garuzzo guida la strategia e l\'architettura tecnica, Matteo De Pilla lo sviluppo e l\'intelligenza artificiale, Alessandro Poponi segue i clienti fin dalla prima telefonata. Le altre competenze si aggiungono in base a ciò che c\'è da costruire.',
    },
    {
      q: 'Agria System può seguire progetti complessi e più progetti insieme?',
      a: 'Sì. Ogni progetto ha un responsabile tecnico, tappe definite e un calendario scritto nella proposta. I lavori più ampi, con più sedi o più programmi da collegare, si dividono in parti che si provano e si usano una dopo l\'altra.',
    },
    {
      q: 'Lavorate anche per altri settori?',
      a: 'No, ci dedichiamo solo a ospitalità, ristorazione, vino e olio. Se la vostra attività ne unisce più di uno, per esempio un agriturismo che produce olio, possiamo seguirla in un unico progetto.',
    },
  ],
};

export const founders = {
  title: 'Chi guida Agria System',
  text: 'Definiscono la direzione di ogni progetto, compongono la squadra che serve e ne restano responsabili fino alla consegna e dopo.',
  linkedin: 'LinkedIn',
  /** @type {Founder[]} */
  people: [
    {
      id: 'matteo-garuzzo',
      name: 'Matteo Garuzzo',
      role: 'Founder, CEO & CTO',
      text: 'Guida la strategia di Agria System e definisce l\'architettura tecnica di ogni progetto.',
      photo: { src: '/images/team/matteo-garuzzo.jpg', width: 800, height: 800 },
      linkedin: 'https://www.linkedin.com/in/matteogaruzzo',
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
