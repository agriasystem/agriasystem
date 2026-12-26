// =====================================================================
//  PROGETTI v2 — i due progetti veri (Prompt 38, punti 7.5 e 7.8). Fatti
//  verificati (riscrittura del 25/12/2026, Lotto 4): nessun dato oltre a quelli
//  scritti qui. La Mora apre il calendario del booking engine con un widget: nel
//  suo codice non c'è alcuna chiamata API a un gestionale, quindi non si parla di
//  sincronizzazione. Le recensioni mostrate sono di Google; TripAdvisor è un link. Le cifre della
//  striscia "In breve" (facts) compaiono solo nella pagina progetto, nel
//  servizio SEO e nelle schede di testo della home, sempre con fonte e data.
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
        title: 'Prenotazione online',
        text: "Un pulsante apre il calendario del sistema di prenotazione della struttura, dove l'ospite trova prezzi e disponibilità.",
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
        title: 'Concierge AI',
        text: 'Un assistente AI risponde alle domande degli ospiti direttamente sul sito.',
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
        title: 'Recensioni degli ospiti',
        text: 'Il sito mostra le recensioni pubblicate su Google e rimanda con un link alla scheda TripAdvisor.',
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
        title: 'Richieste su WhatsApp',
        text: 'Il modulo prepara la richiesta e la apre in WhatsApp, senza salvare i dati degli ospiti.',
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
        title: 'Quattro lingue',
        text: 'Le pagine si leggono in italiano, inglese, francese e tedesco.',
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
        title: 'Offerte in corso',
        text: 'Un widget del sistema di prenotazione mostra nella pagina le offerte attive, con sconto e date di validità.',
        desktop: shot(
          'la-mora',
          'desktop',
          'pms',
          { x: 50, y: 19.3 },
          'Le offerte attive di La Mora, mostrate dal widget del sistema di prenotazione, con sconto e date di validità',
        ),
        mobile: shot('la-mora', 'mobile', 'pms', { x: 50, y: 20.7 }, 'Le offerte attive di La Mora sul telefono, mostrate dal widget del sistema di prenotazione'),
      },
      {
        key: 'guide',
        title: 'Guide sul territorio',
        text: "Gli articoli su Assisi e sull'Umbria rispondono a chi sta organizzando il viaggio e non conosce ancora la struttura.",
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
    // nessun punto sulle recensioni: il sito ha solo il link a Google Maps, senza
    // recensioni incorporate (verificato da Matteo il 25 dicembre 2026)
    points: [
      {
        key: 'menu',
        title: 'Menù sempre aggiornato',
        text: 'Prezzi, piatti esauriti e novità si modificano dal telefono del titolare e compaiono subito nella pagina del menù, perché sito e menù digitale leggono gli stessi dati.',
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
        title: 'Pannello dal telefono',
        text: 'Il titolare entra dal telefono con il proprio accesso e modifica il menù in tempo reale, anche quando non è al ristorante.',
        illustrative: true,
      },
      {
        key: 'qr',
        title: 'QR al tavolo',
        text: 'Il cliente inquadra il QR sulla tovaglietta e apre lo stesso menù del sito, in cinque lingue e con gli allergeni.',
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
        title: 'Prenotazione del tavolo',
        text: 'Dal telefono il pulsante per prenotare resta sempre in primo piano, in qualunque pagina.',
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
        title: 'Senza glutine',
        text: 'Una pagina dedicata spiega a chi è celiaco che le orecchie di elefante si possono avere con impanatura senza glutine.',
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
        title: 'Testi per Google e per le IA',
        text: 'Le pagine rispondono a chi cerca la cotoletta alla milanese a Milano, con informazioni che anche gli assistenti AI possono leggere.',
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
  cardBox: 'Che cosa abbiamo realizzato',
  cardLink: 'Guardate il progetto',
  back: 'Tutti i progetti',
  services: 'Servizi',
  done: 'Che cosa abbiamo realizzato',
  preview: { title: 'Come funziona, pagina per pagina', text: 'Toccate i punti sulle schermate per vedere a che cosa serve ogni parte del progetto.' },
  facts: 'I numeri del progetto',
  visit: 'Visitate il sito',
  crumb: 'Progetti',
  // elenco di dati accanto al titolo della scheda progetto
  heroFacts: { sector: 'Settore', place: 'Luogo', done: 'Servizi', site: 'Sito' },
  other: 'L\'altro progetto',
  explore: 'Altri progetti',
  all: 'Tutti i progetti',
  tour: {
    devices: { desktop: 'Computer', mobile: 'Telefono' },
    devicesLabel: 'Schermata',
    pointsLabel: 'Punti del tour',
    visit: 'Visitate il sito',
    newTab: 'si apre in una nuova scheda',
    illustrative: 'La schermata è illustrativa, perché il pannello vero è privato.',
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
    menuLine: 'Il sito in quattro lingue che porta gli ospiti a prenotare direttamente.',
    card: {
      title: 'Un sito in quattro lingue che accompagna l\'ospite fino alla prenotazione diretta',
      text: 'Dal sito un widget apre il calendario del sistema di prenotazione, dove l\'ospite trova prezzi e disponibilità, mentre un concierge AI risponde alle sue domande a ogni ora.',
      image: cover('la-mora', 'prenotazione', 'Il calendario di prenotazione del sito dell\'Agriturismo La Mora, con le date libere e gli appartamenti'),
    },
    meta: {
      title: 'Agriturismo La Mora, Assisi: sito e concierge AI | Agria System',
      description:
        'Il sito dell\'Agriturismo La Mora di Assisi accompagna gli ospiti alla prenotazione diretta in quattro lingue, con un concierge AI e guide sul territorio.',
    },
    intro:
      'Per questo agriturismo a pochi chilometri da Assisi abbiamo realizzato un nuovo sito in quattro lingue, che risponde agli ospiti e li porta fino al calendario delle prenotazioni.',
    cover: cover('la-mora', 'lingue', 'L\'apertura del sito dell\'Agriturismo La Mora, con la piscina e il menu delle lingue'),
    manifesto: 'Un ospite che ha già scelto la struttura può prenotare direttamente, senza dover tornare su un portale.',
    done: [
      { title: 'Quattro lingue', text: 'Ogni ospite legge camere, servizi e indicazioni in italiano, inglese, francese o tedesco.' },
      {
        title: 'Percorso verso la prenotazione',
        text: 'Un widget apre il calendario del sistema di prenotazione scelto dalla struttura, che continua a gestire prezzi e disponibilità.',
      },
      { title: 'Concierge AI', text: 'L\'assistente risponde alle domande degli ospiti sul sito, dove potete provarlo anche voi.' },
      {
        title: 'Contenuti per Google e per le IA',
        text: 'Abbiamo curato dati strutturati, llms.txt e articoli sul territorio, per rispondere a chi cerca un soggiorno ad Assisi.',
      },
      {
        title: 'Nuovo dominio',
        text: 'Abbiamo recuperato agriturismoinassisi.it e lo abbiamo reindirizzato a lamoraassisi.com, così chi usa il vecchio indirizzo arriva al nuovo sito.',
      },
      { title: 'Recensioni in vista', text: 'Il sito mostra le recensioni pubblicate su Google e rimanda con un link alla scheda TripAdvisor.' },
      { title: 'Fotografie della struttura', text: 'Tutte le immagini mostrano gli ambienti reali, senza foto di archivio o immagini generate.' },
      { title: 'Richieste senza archivi', text: 'I moduli aprono WhatsApp o l\'email con la richiesta già scritta e non salvano i dati degli ospiti.' },
    ],
    facts: [
      { value: '4', label: 'lingue' },
      { value: '176', label: 'pagine indicizzate', source: 'Google Search Console, dicembre 2026' },
      { value: '2.819', label: 'clic da Google dal lancio di fine settembre', source: 'Google Search Console, dati al 17/12/2026' },
    ],
    updated: '2026-12-25',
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
    tags: ['SITO WEB', 'MENÙ DIGITALE', 'PANNELLO DEL TITOLARE'],
    menuLine: 'Il sito e il menù digitale che il titolare aggiorna dal telefono.',
    card: {
      title: 'Un\'unica piattaforma per il sito e per il menù digitale, gestita dal titolare',
      text: 'Il titolare aggiorna piatti e allergeni dal telefono e la modifica compare insieme sul sito e sul menù al tavolo, che i clienti leggono in cinque lingue dopo aver inquadrato il QR.',
      image: cover('ristorantino', 'menu', 'La pagina del menù del Ristorantino della Carne, con le sezioni del menù'),
    },
    meta: {
      title: 'Il Ristorantino della Carne, Milano: sito e menù | Agria System',
      description:
        'Il Ristorantino della Carne di Milano gestisce sito e menù digitale da un\'unica piattaforma, in cinque lingue e con gli allergeni aggiornati dal telefono.',
    },
    intro: 'Per questo ristorante di Milano abbiamo costruito un\'unica piattaforma che riunisce il sito, il menù digitale dal QR e il pannello con cui il titolare li aggiorna.',
    cover: cover('ristorantino', 'google', 'L\'apertura del sito del Ristorantino della Carne, con il titolo e il piatto della casa'),
    manifesto: 'Il titolare modifica un piatto una sola volta, e il cliente legge la stessa informazione sul sito e al tavolo.',
    done: [
      { title: 'Una sola piattaforma', text: 'Sito, menù digitale dal QR e pannello del titolare usano gli stessi dati, quindi non serve aggiornarli due volte.' },
      { title: 'Menù in cinque lingue', text: 'Il cliente sceglie la propria lingua e trova anche gli allergeni e le indicazioni sul senza glutine.' },
      {
        title: 'Gestione dal telefono',
        text: 'Il titolare aggiorna in autonomia piatti, allergeni e indicazioni sul senza glutine, anche su più piatti insieme.',
      },
      { title: 'Schede online allineate', text: 'Google e TripAdvisor riportano le stesse informazioni del sito.' },
      {
        title: 'Da Shopify a una piattaforma fatta per il ristorante',
        text: 'Il ristorante non vende online, quindi gli serviva uno strumento per sito e menù più che un negozio. Per chi vende prodotti continuiamo a usare Shopify.',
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
    updated: '2026-12-25',
    tour: tour('ristorantino'),
  },
];

export const index = {
  meta: {
    title: 'Progetti: siti per agriturismi e ristoranti | Agria System',
    description:
      'Il sito in quattro lingue di un agriturismo di Assisi e la piattaforma di un ristorante di Milano con menù dal QR, online e da provare di persona.',
  },
  updated: '2026-12-25',
  title: ['I siti e le piattaforme che abbiamo realizzato', 'per agriturismi e ristoranti'],
  sub: 'Ogni progetto è online e lo potete aprire, così valutate il nostro lavoro da quello che usano davvero gli ospiti e i clienti.',
};

export const getProject = (slug) => projects.find((p) => p.slug === slug);
export const getProjectByKey = (key) => projects.find((p) => p.key === key);
export const projectPath = (slug) => `/progetti/${slug}`;
