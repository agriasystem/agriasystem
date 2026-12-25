// =====================================================================
//  PROGETTI v2 — i due progetti veri (Prompt 38, punti 7.5 e 7.8). Fatti
//  verificati: nessun dato oltre a quelli scritti qui. Le cifre della
//  striscia "In breve" (facts) compaiono solo nella pagina progetto e nel
//  servizio SEO, mai nelle schede della home, sempre con fonte e data.
//  Voto e numero di recensioni dei clienti non si citano.
//
//  Schermate: catturate dai siti pubblicati il 1° dicembre 2026, in
//  public/progetti/<chiave>/. I punti del tour (tours, più sotto) sono usati
//  da components/agria/progetti/ProjectTour.jsx.
//
//  @typedef {Object} Project
//  @property {string} key         chiave breve (cartella delle schermate, id CTA)
//  @property {string} slug        indirizzo: /progetti/<slug>
//  @property {string} name
//  @property {string} place       località
//  @property {string} sector      slug del settore
//  @property {string} label       etichetta della scheda
//  @property {string} url         sito del cliente
//  @property {string} domain
//  @property {{type:string, name:string}} business   per i dati strutturati
//  @property {string[]} tags      servizi, in maiuscolo
//  @property {{title:string, text:string, image:Shot}} card   scheda grande (home, settori, servizi)
//  @property {string} menuLine    riga nel megamenu e nel footer
//  @property {{title:string, description:string}} meta
//  @property {string} intro       due righe sotto il nome
//  @property {Shot} cover         schermata principale
//  @property {string} manifesto   frase in H2 ("Cosa abbiamo fatto")
//  @property {{title:string, text:string}[]} done
//  @property {{value:string, label:string, source?:string}[]} facts   striscia "In breve"
//  @property {string} updated
//  @typedef {{src:string, width:number, height:number, alt:string}} Shot
// =====================================================================

const shot = (project, device, key, dot, alt) => ({
  src: `/progetti/${project}/${device}-${key}.webp`,
  width: device === 'desktop' ? 1440 : 780,
  height: device === 'desktop' ? 900 : 1688,
  dot,
  alt,
});

const tours = [
  {
    key: 'la-mora',
    points: [
      {
        key: 'prenotazione',
        title: 'Prenotazione online.',
        text: "L'ospite sceglie le date e arriva al calendario con prezzi e disponibilità.",
        desktop: shot(
          'la-mora',
          'desktop',
          'prenotazione',
          { x: 50, y: 50 },
          'Il calendario di prenotazione del sito di La Mora, aperto sopra la pagina, con le date libere e gli appartamenti',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'prenotazione',
          { x: 50, y: 50 },
          'Il calendario di prenotazione di La Mora sul telefono, con le date libere e il primo appartamento',
        ),
      },
      {
        key: 'concierge',
        title: 'Concierge AI.',
        text: 'Risponde alle domande degli ospiti sul sito.',
        desktop: shot(
          'la-mora',
          'desktop',
          'concierge',
          { x: 85.8, y: 63.1 },
          'Il concierge virtuale di La Mora aperto in basso a destra, con il messaggio di benvenuto e le domande suggerite',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'concierge',
          { x: 48.9, y: 52.1 },
          'Il concierge virtuale di La Mora aperto sul telefono, con il messaggio di benvenuto',
        ),
      },
      {
        key: 'recensioni',
        title: 'Recensioni.',
        text: 'Le recensioni di Google e TripAdvisor sono mostrate sul sito.',
        desktop: shot(
          'la-mora',
          'desktop',
          'recensioni',
          { x: 44.7, y: 41.1 },
          'La sezione delle recensioni di La Mora con il voto medio su Google e le schede delle recensioni, nomi e foto coperti',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'recensioni',
          { x: 44.6, y: 65.7 },
          'Il voto medio su Google e una recensione di La Mora sul telefono, nome e foto coperti',
        ),
      },
      {
        key: 'whatsapp',
        title: 'Richieste su WhatsApp.',
        text: 'Il modulo apre WhatsApp con la richiesta già scritta, e non salva dati degli ospiti.',
        desktop: shot(
          'la-mora',
          'desktop',
          'whatsapp',
          { x: 68, y: 16.6 },
          'Il modulo «Invia una richiesta» di La Mora, con date, ospiti e appartamento preferito',
        ),
        mobile: shot('la-mora', 'mobile', 'whatsapp', { x: 82, y: 16.3 }, 'Il modulo «Invia una richiesta» di La Mora sul telefono'),
      },
      {
        key: 'lingue',
        title: 'Quattro lingue.',
        text: 'Italiano, inglese, francese e tedesco.',
        desktop: shot(
          'la-mora',
          'desktop',
          'lingue',
          { x: 80.2, y: 17.4 },
          "L'apertura del sito di La Mora con la piscina e il menu delle lingue aperto in alto a destra",
        ),
        mobile: shot('la-mora', 'mobile', 'lingue', { x: 42.8, y: 75 }, 'Il menu del sito di La Mora sul telefono, con le quattro lingue in basso'),
      },
      {
        key: 'pms',
        title: 'Collegato al gestionale della struttura.',
        text: 'Prezzi e disponibilità sono sincronizzati con il gestionale della struttura.',
        desktop: shot(
          'la-mora',
          'desktop',
          'pms',
          { x: 50, y: 19.3 },
          'Le offerte attive di La Mora, lette dal gestionale della struttura, con sconto e date di validità',
        ),
        mobile: shot('la-mora', 'mobile', 'pms', { x: 50, y: 20.7 }, 'Le offerte attive di La Mora sul telefono, lette dal gestionale'),
      },
      {
        key: 'guide',
        title: 'Guide sul territorio.',
        text: "Articoli su Assisi e sull'Umbria, per farsi trovare da chi organizza il viaggio.",
        desktop: shot(
          'la-mora',
          'desktop',
          'guide',
          { x: 17, y: 61.3 },
          "Il blog di La Mora con le guide su Assisi e l'Umbria, in una fila di schede con foto",
        ),
        mobile: shot('la-mora', 'mobile', 'guide', { x: 34.4, y: 71.8 }, 'Il blog di La Mora sul telefono, con le prime schede delle guide'),
      },
    ],
  },
  {
    key: 'ristorantino',
    // il punto «Recensioni Google» è tolto per ora: il 1° dicembre 2026 l'API delle
    // recensioni del sito rispondeva «non-disponibile» e la sezione era vuota
    points: [
      {
        key: 'menu',
        title: 'Menù sempre aggiornato.',
        text: 'La pagina menù legge il menù digitale del ristorante: prezzi, piatti esauriti e novità cambiano dal telefono del titolare e sul sito sono già aggiornati.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'menu',
          { x: 50, y: 12.1 },
          "La pagina «Il menù» del Ristorantino con l'orecchia di elefante in evidenza e le sezioni del menù",
        ),
        mobile: shot('ristorantino', 'mobile', 'menu', { x: 50, y: 12.4 }, "Il menù del Ristorantino sul telefono, con le sezioni una sotto l'altra"),
      },
      {
        key: 'pannello',
        title: 'Pannello dal telefono.',
        text: 'Il titolare entra dal telefono come amministratore, da ovunque, e cambia il menù in tempo reale.',
        illustrative: true,
      },
      {
        key: 'qr',
        title: 'QR al tavolo.',
        text: 'Lo stesso menù si apre dal QR sulle tovagliette, in cinque lingue e con gli allergeni.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'qr',
          { x: 76, y: 21 },
          'Il menù del Ristorantino in inglese, con il selettore aperto su italiano, inglese, francese, spagnolo e tedesco',
        ),
        mobile: shot('ristorantino', 'mobile', 'qr', { x: 74, y: 40 }, 'Il menù del Ristorantino sul telefono, in inglese, con le cinque lingue aperte'),
      },
      {
        key: 'prenotazione',
        title: 'Prenotazione del tavolo.',
        text: 'In primo piano su telefono, a un tocco da qualunque pagina.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'prenotazione',
          { x: 46, y: 28.6 },
          'La sezione «Prenota un tavolo» del Ristorantino con il pulsante per prenotare e le regole per le tavolate',
        ),
        mobile: shot(
          'ristorantino',
          'mobile',
          'prenotazione',
          { x: 69.6, y: 10.5 },
          'La sezione «Prenota un tavolo» sul telefono, con il pulsante Prenota sempre in alto',
        ),
      },
      {
        key: 'glutine',
        title: 'Senza glutine.',
        text: 'Una pagina dedicata a chi è celiaco: le orecchie si impanano senza glutine, e il sito lo dice a chi lo cerca.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'glutine',
          { x: 63, y: 26.9 },
          'La pagina «Senza glutine» del Ristorantino, con il titolo grande e i pulsanti per prenotare e per gli allergeni',
        ),
        mobile: shot('ristorantino', 'mobile', 'glutine', { x: 88, y: 22.5 }, 'La pagina «Senza glutine» del Ristorantino sul telefono'),
      },
      {
        key: 'google',
        title: 'Scritto per Google e per le IA.',
        text: 'Testi pensati per chi cerca la cotoletta alla milanese a Milano.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'google',
          { x: 80, y: 30 },
          "L'apertura del sito del Ristorantino: «Orecchie di elefante», via Andrea Solari 12 a Milano, con l'orecchia con rucola e pomodorini",
        ),
        mobile: shot(
          'ristorantino',
          'mobile',
          'google',
          { x: 88, y: 30 },
          "L'apertura del sito del Ristorantino sul telefono, con il titolo «Orecchie di elefante»",
        ),
      },
    ],
    // pannello ricostruito (punto 2): piatti e prezzi del menù pubblico, nessun dato del pannello vero
    panel: {
      title: 'Menù',
      status: 'Pubblicato sul sito · adesso',
      languages: ['IT', 'EN', 'FR', 'ES', 'DE'],
      section: 'Le nostre orecchie',
      items: [
        { name: 'Liscia', price: '22 €', soldOut: false },
        { name: 'Rucola, pomodorini e grana', price: '25 €', soldOut: false },
        {
          name: 'Fiori di zucca, scamorza, ricotta salata',
          price: '25 €',
          soldOut: true,
        },
        { name: 'Patatine fritte', price: '24 €', soldOut: false },
      ],
      soldOutLabel: 'Esaurito',
      save: 'Salva',
    },
  },
];


const tour = (key) => tours.find((t) => t.key === key);
const cover = (project, key, alt) => ({ src: `/progetti/${project}/desktop-${key}.webp`, width: 1440, height: 900, alt });

export const labels = {
  eyebrow: 'PROGETTI',
  cardBox: 'Cosa abbiamo fatto',
  cardLink: 'Guardate il progetto',
  back: 'Tutti i progetti',
  services: 'Servizi',
  done: 'Cosa abbiamo fatto',
  preview: { title: 'Anteprima delle pagine.', text: 'Toccate i punti sulle schermate per vedere cosa fa ogni pezzo.' },
  facts: 'In breve',
  visit: 'Visitate il sito',
  crumb: 'Progetti',
  // elenco di dati accanto al titolo della scheda progetto
  heroFacts: { sector: 'Settore', place: 'Luogo', done: 'Cosa abbiamo fatto', site: 'Sito' },
  other: 'L\'altro progetto',
  explore: 'Esplora i progetti',
  all: 'Tutti i progetti',
  tour: {
    devices: { desktop: 'Computer', mobile: 'Telefono' },
    devicesLabel: 'Schermata',
    pointsLabel: 'Punti del tour',
    visit: 'Visitate il sito',
    newTab: 'si apre in una nuova scheda',
    illustrative: 'Schermata illustrativa: il pannello vero è privato.',
  },
};

/** @type {Project[]} */
export const projects = [
  {
    key: 'la-mora',
    slug: 'agriturismo-la-mora',
    name: 'Agriturismo La Mora',
    place: 'Assisi',
    sector: 'strutture-ricettive',
    label: 'STRUTTURE RICETTIVE · ASSISI',
    url: 'https://www.lamoraassisi.com',
    domain: 'lamoraassisi.com',
    business: { type: 'LodgingBusiness', name: 'Agriturismo La Mora' },
    tags: ['SITO WEB', 'PRENOTAZIONI', 'CONCIERGE AI', 'SEO E GEO', 'QUATTRO LINGUE'],
    menuLine: 'Prenotazione diretta dal sito, in quattro lingue.',
    card: {
      title: 'Un sito in quattro lingue che porta l\'ospite fino al calendario delle prenotazioni.',
      text: 'Dal sito si scelgono le date e si arriva al calendario con prezzi e disponibilità. Un concierge AI risponde alle domande degli ospiti, a ogni ora.',
      image: cover('la-mora', 'prenotazione', 'Il calendario di prenotazione del sito dell\'Agriturismo La Mora, con le date libere e gli appartamenti'),
    },
    meta: {
      title: 'Agriturismo La Mora, Assisi: sito e concierge AI | Agria System',
      description:
        'Il sito dell\'Agriturismo La Mora di Assisi: quattro lingue, prenotazione online integrata, concierge AI e contenuti fatti per Google e per le IA.',
    },
    intro:
      'Un agriturismo a pochi chilometri da Assisi. Abbiamo rifatto il sito: oggi parla quattro lingue e porta l\'ospite fino al calendario delle prenotazioni.',
    cover: cover('la-mora', 'lingue', 'L\'apertura del sito dell\'Agriturismo La Mora, con la piscina e il menu delle lingue'),
    manifesto: 'Un sito che si fa trovare, risponde agli ospiti e li porta a prenotare.',
    done: [
      { title: 'Quattro lingue', text: 'Italiano, inglese, francese e tedesco.' },
      {
        title: 'Prenotazione online integrata',
        text: 'Dal sito si scelgono le date e si arriva direttamente al calendario con prezzi e disponibilità.',
      },
      { title: 'Concierge AI', text: 'Risponde alle domande degli ospiti sul sito. È attivo: potete provarlo.' },
      {
        title: 'Contenuti per Google e per le IA',
        text: 'Dati strutturati, llms.txt, articoli sul territorio, recensioni Google e TripAdvisor mostrate sul sito.',
      },
      {
        title: 'Nuovo dominio',
        text: 'Il passaggio da agriturismoinassisi.it a lamoraassisi.com: abbiamo recuperato il vecchio dominio e l\'abbiamo reindirizzato al nuovo.',
      },
      { title: 'Solo foto vere', text: 'Tutte le immagini sono della struttura. Nessuna foto stock, nessuna immagine generata.' },
      { title: 'Moduli che non salvano dati', text: 'I moduli del sito aprono WhatsApp o l\'email e non salvano dati degli ospiti.' },
    ],
    facts: [
      { value: '4', label: 'lingue' },
      { value: '176', label: 'pagine indicizzate', source: 'Google Search Console, dicembre 2026' },
      { value: '2.819', label: 'clic da Google dal lancio di fine settembre', source: 'Google Search Console, dati al 17/12/2026' },
    ],
    updated: '2026-12-19',
    tour: tour('la-mora'),
  },
  {
    key: 'ristorantino',
    slug: 'il-ristorantino-della-carne',
    name: 'Il Ristorantino della Carne',
    place: 'Milano',
    sector: 'ristorazione',
    label: 'RISTORAZIONE · MILANO',
    url: 'https://www.ilristorantinodellacarne.it',
    domain: 'ilristorantinodellacarne.it',
    business: { type: 'Restaurant', name: 'Il Ristorantino della Carne' },
    tags: ['SITO WEB', 'MENÙ DIGITALE', 'PANNELLO DEL TITOLARE', 'RECENSIONI GOOGLE'],
    menuLine: 'Sito, menù dal QR e pannello del titolare.',
    card: {
      title: 'Sito, menù dal QR e pannello del titolare in un\'unica piattaforma.',
      text: 'Il titolare aggiorna piatti e allergeni dal telefono, e sito e menù al tavolo cambiano insieme. Il menù si legge in cinque lingue.',
      image: cover('ristorantino', 'menu', 'La pagina del menù del Ristorantino della Carne, con le sezioni del menù'),
    },
    meta: {
      title: 'Il Ristorantino della Carne, Milano: sito e menù | Agria System',
      description:
        'Un\'unica piattaforma per sito, menù digitale dal QR in cinque lingue e pannello del titolare, che aggiorna piatti e allergeni dal telefono.',
    },
    intro: 'Un ristorante di Milano. Abbiamo costruito un\'unica piattaforma per sito, menù digitale dal QR e pannello del titolare.',
    cover: cover('ristorantino', 'google', 'L\'apertura del sito del Ristorantino della Carne, con il titolo e il piatto della casa'),
    manifesto: 'Un\'unica piattaforma che il titolare aggiorna dal telefono.',
    done: [
      { title: 'Una piattaforma sola', text: 'Sito, menù digitale dal QR e pannello del titolare vivono nello stesso sistema.' },
      { title: 'Menù in cinque lingue', text: 'Con allergeni e senza glutine.' },
      {
        title: 'Gestione dal telefono',
        text: 'Il titolare aggiorna piatti, allergeni e senza glutine in autonomia, anche più piatti insieme.',
      },
      { title: 'Recensioni Google sul sito', text: 'Vere, aggiornate da sole e mostrate a norma.' },
      { title: 'Schede allineate', text: 'Le stesse informazioni su Google e su TripAdvisor.' },
      {
        title: 'Da Shopify a una piattaforma fatta per il ristorante',
        text: 'Il ristorante non vende online: gli serviva uno strumento per sito e menù. Shopify resta la piattaforma con cui costruiamo gli e-commerce.',
      },
    ],
    facts: [
      { value: '5', label: 'lingue nel menù' },
      {
        value: '97–99',
        label: 'PageSpeed da telefono, con Core Web Vitals superati',
        source: 'Misurati da noi al lancio sul sito in produzione, novembre 2026',
      },
      { value: '1', label: 'piattaforma per sito, menù e pannello' },
    ],
    updated: '2026-12-19',
    tour: tour('ristorantino'),
  },
];

export const index = {
  meta: {
    title: 'Progetti: siti realizzati per agriturismi e ristoranti | Agria System',
    description:
      'Progetti online da aprire e provare: il sito in quattro lingue di un agriturismo ad Assisi e la piattaforma di un ristorante di Milano con menù dal QR.',
  },
  updated: '2026-12-19',
  title: ['Progetti online,', 'fatti da noi.'],
  sub: 'Siti con clienti veri. Apriteli, provateli e guardate cosa fa ogni pezzo.',
};

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const getProjectByKey = (key) => projects.find((p) => p.key === key);
export const projectPath = (slug) => `/progetti/${slug}`;
