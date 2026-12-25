// =====================================================================
//  SOLUZIONI v2 — le cinque pagine soluzione (Prompt 38, punto 7.4;
//  documento della Fase A approvato il 19/12/2026). Pagine brevi,
//  orientate all'obiettivo.
//
//  @typedef {Object} Solution
//  @property {string} slug        indirizzo: /soluzioni/<slug>
//  @property {string} key         identificatore breve (id CTA: soluzione-<key>-hero)
//  @property {string} title       titolo della soluzione (megamenu)
//  @property {string} crumb       nome breve nelle briciole di pane
//  @property {string} line        riga del megamenu
//  @property {string} icon
//  @property {string} updated
//  @property {{sector?:string, goal?:string}} form   valori già scelti nel modulo
//  @property {{title:string, description:string}} meta
//  @property {{h1:string, sub:string}} hero
//  @property {string} problem     il problema in una frase
//  @property {{q:string, a:string}} answer   risposta diretta, 40–60 parole
//  @property {{text:string, service:string}[]} steps   service: slug del servizio
//  @property {{text:string, links:string[]}} sectors   links: slug dei settori
//  @property {{real:boolean, text:string, link?:{label:string, href:string, external?:boolean}}} example
//  @property {{q:string, a:string}[]} faq
// =====================================================================

import { AI } from './terms.js';
import { LA_MORA_CONCIERGE } from './services.js';

export const common = {
  label: 'SOLUZIONE',
  crumb: { name: 'Soluzioni', path: '/servizi#soluzioni' },
  problemLabel: 'IL PROBLEMA',
  stepsTitle: 'Come lo risolviamo',
  sectorsTitle: 'Per quali settori',
  exampleReal: 'UN ESEMPIO VERO',
  exampleFlow: 'ESEMPIO DI FLUSSO',
};

/** @type {Solution[]} */
export const solutions = [
  {
    slug: 'prenotazioni-dirette',
    key: 'prenotazioni',
    title: 'Aumentare le prenotazioni dirette',
    crumb: 'Prenotazioni dirette',
    line: 'Più ospiti dal vostro sito, meno commissioni ai portali.',
    icon: 'calendar',
    updated: '2026-12-19',
    form: { sector: 'Hospitality', goal: 'Sviluppo siti web' },
    meta: {
      title: 'Aumentare le prenotazioni dirette di hotel e agriturismi | Agria System',
      description:
        'Un sito collegato al channel manager, risposte immediate agli ospiti e contenuti che Google e le IA capiscono: così crescono le prenotazioni dirette.',
    },
    hero: {
      h1: 'Più prenotazioni dirette, meno commissioni ai portali.',
      sub: 'Chi vi ha già trovato prenota da voi: prezzi e disponibilità veri sul sito, risposte subito, pagamento pronto.',
    },
    problem:
      'Gli ospiti vi trovano sui portali, vi cercano su Google e poi tornano sul portale a prenotare, perché sul sito non vedono prezzi e date.',
    answer: {
      q: 'Come si portano gli ospiti a prenotare dal sito?',
      a: 'Mostrando sul sito gli stessi prezzi e le stesse disponibilità del channel manager, con un percorso breve fino al pagamento. Rispondendo subito alle domande, anche di notte e in più lingue. E scrivendo pagine che Google e le IA capiscono, così chi vi cerca per nome arriva da voi e non al portale.',
    },
    steps: [
      { text: 'Un sito che porta fino al calendario, collegato al channel manager che usate già.', service: 'sviluppo-siti-web' },
      { text: 'Un assistente che risponde agli ospiti sul sito o su WhatsApp, in più lingue.', service: 'chatbot-e-integrazioni-ai' },
      { text: 'Contenuti e dati che Google e le IA leggono, in ogni lingua del sito.', service: 'seo-geo-aeo' },
    ],
    sectors: {
      text: 'Per le strutture ricettive: agriturismi, hotel, B&B, masserie, relais e strutture con spa.',
      links: ['strutture-ricettive'],
    },
    example: {
      real: true,
      text: 'Agriturismo La Mora, Assisi: dal sito si scelgono le date e si arriva direttamente al calendario con prezzi e disponibilità.',
      link: { label: 'Guardate il progetto', href: '/progetti/agriturismo-la-mora' },
    },
    faq: [
      {
        q: 'Per avere più prenotazioni dirette dobbiamo lasciare i portali?',
        a: 'No. I portali restano un canale. Il sito serve a far prenotare da voi chi vi ha già trovato e chi torna.',
      },
      {
        q: 'Il sito si può collegare al channel manager che usiamo?',
        a: 'Sì, nella maggior parte dei casi. Lo verifichiamo durante l\'analisi e lo scriviamo nella proposta.',
      },
      { q: 'Serve rifare tutto il sito?', a: 'Dipende dal sito. Dopo l\'analisi vi diciamo se conviene migliorarlo o rifarlo.' },
    ],
  },
  {
    slug: 'vendita-online-e-horeca',
    key: 'vendita',
    title: 'Vendere vino e olio online e ai ristoranti',
    crumb: 'Vendere vino e olio online',
    line: 'Un negozio per i privati, un listino riservato per chi compra all\'ingrosso.',
    icon: 'cart',
    updated: '2026-12-19',
    form: { goal: 'Sviluppo e-commerce' },
    meta: {
      title: 'Vendere vino e olio online e ai ristoranti | Agria System',
      description:
        'Un e-commerce su Shopify per i privati e un listino riservato per ristoranti, enoteche e negozi: ordini che arrivano completi, in Italia e all\'estero.',
    },
    hero: {
      h1: 'Vendete vino e olio online, ai privati e ai ristoranti.',
      sub: 'Un negozio a nome vostro per chi compra da casa, un listino riservato per chi compra all\'ingrosso.',
    },
    problem: 'I privati non sanno come riordinare, e gli ordini di ristoranti e negozi arrivano per telefono e vanno ricopiati.',
    answer: {
      q: 'Come si vende vino e olio online a privati e ristoranti insieme?',
      a: 'Con un solo negozio e due ingressi. I privati comprano dall\'e-commerce, con pagamento e spedizione calcolati. Ristoranti, enoteche e negozi entrano nel listino riservato, vedono i loro prezzi e ordinano da soli. Gli ordini arrivano completi nello stesso posto. Agria System costruisce il negozio su Shopify, intestato alla vostra azienda.',
    },
    steps: [
      { text: 'Il negozio online, con prodotti, pagamenti e spedizioni in Italia e all\'estero.', service: 'sviluppo-ecommerce' },
      { text: 'Il listino riservato per ristoranti, enoteche e negozi.', service: 'sviluppo-ecommerce' },
      { text: 'Gli ordini che passano da soli agli strumenti che usate già.', service: 'chatbot-e-integrazioni-ai' },
      { text: 'Le pagine che fanno trovare i vostri prodotti su Google e sulle IA.', service: 'seo-geo-aeo' },
    ],
    sectors: { text: 'Nel settore vitivinicolo e per i frantoi e le aziende olivicole.', links: ['cantine', 'frantoi'] },
    example: {
      real: false,
      text: 'Un ristorante entra nel listino riservato, sceglie tre etichette e conferma. L\'ordine vi arriva con cliente, prezzi e quantità già a posto, e voi lo approvate.',
    },
    faq: [
      {
        q: 'Per vendere a privati e ristoranti servono due siti diversi?',
        a: 'No. È un solo negozio: i privati vedono i prezzi al pubblico, i clienti all\'ingrosso entrano con il loro accesso.',
      },
      {
        q: 'Chi si occupa di accise e dogane?',
        a: 'Restano al vostro commercialista. Mercati, valute e spedizioni li configuriamo noi.',
      },
      { q: 'E le fatture?', a: 'Restano sul gestionale fiscale che usate già. Il negozio prepara i dati dell\'ordine.' },
    ],
  },
  {
    slug: 'assistente-ai',
    key: 'assistente',
    title: 'Rispondere ai clienti a ogni ora',
    crumb: 'Assistente AI',
    line: 'Un assistente che risponde subito, in più lingue.',
    icon: 'chat',
    updated: '2026-12-25',
    form: { goal: 'Chatbot e integrazioni AI' },
    meta: {
      title: 'Assistente AI che risponde ai clienti a ogni ora | Agria System',
      description:
        'Un assistente AI sul sito o su WhatsApp risponde ai vostri clienti a ogni ora e in più lingue, prepara richieste e ordini, e voi confermate con un clic.',
    },
    hero: {
      h1: 'Rispondete ai clienti a ogni ora, in ogni lingua.',
      sub: 'Un assistente che conosce la vostra azienda risponde subito. Per prenotazioni e ordini prepara tutto, e voi confermate con un clic.',
    },
    problem: 'Le domande arrivano di sera e nei fine settimana, e chi aspetta una risposta nel frattempo prenota altrove.',
    answer: {
      q: 'Come si risponde ai clienti quando non c\'è nessuno?',
      a: 'Con un assistente AI sul sito o su WhatsApp, che usa le informazioni della vostra azienda e risponde a ogni ora, in più lingue. Alle domande risponde da solo. Per una prenotazione o un ordine prepara il riepilogo e ve lo passa per la conferma. Quando serve una persona, vi passa la conversazione.',
    },
    steps: [
      { text: 'Raccogliamo le domande vere dei vostri clienti e le vostre risposte.', service: 'chatbot-e-integrazioni-ai' },
      { text: `Costruiamo l'assistente. ${AI.prova}`, service: 'chatbot-e-integrazioni-ai' },
      { text: 'Lo colleghiamo a calendario, gestionale e pagamenti, dove serve.', service: 'chatbot-e-integrazioni-ai' },
      { text: 'Lo controlliamo nel tempo.', service: 'agria-care' },
    ],
    sectors: {
      text: 'Per le strutture ricettive, nel settore vitivinicolo, per i frantoi e le aziende olivicole e per la ristorazione.',
      links: ['strutture-ricettive', 'cantine', 'frantoi', 'ristorazione'],
    },
    example: {
      real: true,
      text: 'Il concierge AI dell\'Agriturismo La Mora risponde agli ospiti sul sito.',
      link: { label: 'Provate il concierge di La Mora', href: LA_MORA_CONCIERGE, external: true },
    },
    faq: [
      {
        q: 'L\'assistente può sbagliare?',
        a: `Usa solo le informazioni che gli diamo insieme, e quando non sa rispondere passa la conversazione a voi. ${AI.campione}`,
      },
      { q: 'Quanto costano i consumi dell\'assistente?', a: `${AI.consumi} ${AI.tetto}` },
      {
        q: 'L\'assistente può prendere prenotazioni da solo?',
        a: 'Prepara tutto: date, extra, link di pagamento. La conferma resta a voi, con un clic.',
      },
      { q: 'L\'assistente funziona su WhatsApp?', a: 'Sì. Risponde sul sito, su WhatsApp, o su entrambi.' },
    ],
  },
  {
    slug: 'collegare-gestionale-e-sito',
    key: 'integrazioni',
    title: 'Collegare il sito al gestionale',
    crumb: 'Collegare sito e gestionale',
    line: 'I dati passano da soli, senza ricopiarli.',
    icon: 'layers',
    updated: '2026-12-19',
    form: { goal: 'Gestionali e software' },
    meta: {
      title: 'Collegare il sito al gestionale e al channel manager | Agria System',
      description:
        'Integrazioni tra sito, gestionale, channel manager, pagamenti ed email: i dati passano da soli e smettete di ricopiarli. Lavoriamo sopra quello che usate già.',
    },
    hero: {
      h1: 'Collegate il sito al gestionale che usate già.',
      sub: 'Prenotazioni, ordini e contatti passano da soli da uno strumento all\'altro. Voi smettete di ricopiarli.',
    },
    problem:
      'La stessa prenotazione o lo stesso ordine viene scritto tre volte: nel gestionale, nel foglio dei pagamenti, nell\'email di conferma.',
    answer: {
      q: 'Come si collega un sito al gestionale?',
      a: 'Si parte da una verifica: cosa il vostro gestionale o channel manager permette di leggere e di scrivere. Poi si costruiscono i passaggi: la richiesta dal sito entra nel gestionale, parte il link di pagamento, parte l\'email di conferma. Agria System lavora sopra gli strumenti che usate già e tiene un registro di ogni operazione.',
    },
    steps: [
      { text: 'Verifichiamo che i vostri sistemi si possano collegare.', service: 'chatbot-e-integrazioni-ai' },
      { text: 'Costruiamo i passaggi con regole fisse e registro delle operazioni.', service: 'chatbot-e-integrazioni-ai' },
      { text: 'Dove manca uno strumento, lo costruiamo.', service: 'gestionali-e-software' },
      { text: 'Aggiorniamo i collegamenti quando i sistemi esterni cambiano.', service: 'agria-care' },
    ],
    sectors: {
      text: 'Per le strutture ricettive (sito e channel manager), nel settore vitivinicolo e per i frantoi (negozio, ordini e gestionale), per la ristorazione (sito, menù e pannello).',
      links: ['strutture-ricettive', 'cantine', 'frantoi', 'ristorazione'],
    },
    example: {
      real: false,
      text: 'Una richiesta di soggiorno arriva dal sito, entra nel gestionale, l\'ospite riceve il link per la caparra e, il giorno prima dell\'arrivo, l\'email con le indicazioni.',
    },
    faq: [
      {
        q: 'Per collegare il sito dobbiamo cambiare gestionale?',
        a: 'No. Lavoriamo sopra il gestionale e il channel manager che usate già.',
      },
      {
        q: 'E se il nostro gestionale non si può collegare?',
        a: 'Ve lo diciamo dopo la verifica preliminare, prima di partire, insieme alle alternative.',
      },
      { q: 'Cosa succede quando il gestionale si aggiorna?', a: AI.collegamenti },
    ],
  },
  {
    slug: 'da-excel-a-gestionale',
    key: 'excel',
    title: 'Passare da Excel a un gestionale',
    crumb: 'Da Excel a un gestionale',
    line: 'Un solo strumento al posto di fogli e quaderni.',
    icon: 'software',
    updated: '2026-12-19',
    form: { goal: 'Gestionali e software' },
    meta: {
      title: 'Passare da Excel a un gestionale per cantine e frantoi | Agria System',
      description:
        'Dai fogli Excel a un software unico per conferimenti, ordini, degustazioni e listini. Si parte da un\'analisi dei processi. Il gestionale fiscale resta il vostro.',
    },
    hero: {
      h1: 'Passate da Excel a un gestionale fatto sul vostro lavoro.',
      sub: 'Un solo strumento al posto di fogli e quaderni, con i dati di tutti nello stesso posto.',
    },
    problem: 'Ogni persona ha il suo foglio, e per sapere com\'è andata la settimana bisogna metterli insieme a mano.',
    answer: {
      q: 'Come si passa da Excel a un gestionale?',
      a: 'Si parte dall\'analisi dei processi: una mappa del lavoro di oggi e il perimetro scritto di cosa conviene costruire. Poi si costruisce lo strumento per un processo alla volta, con elenchi, schede, documenti PDF, utenti e permessi. I dati dei vostri fogli si importano. Il gestionale fiscale resta quello che usate già.',
    },
    steps: [
      { text: 'L\'analisi dei processi: mappa del lavoro di oggi e perimetro scritto.', service: 'gestionali-e-software' },
      { text: 'Lo strumento per il primo processo, con i dati importati dai vostri fogli.', service: 'gestionali-e-software' },
      { text: 'Gli altri processi, quando servono, sullo stesso sistema.', service: 'gestionali-e-software' },
      { text: 'Hosting, backup e aggiornamenti di sicurezza.', service: 'agria-care' },
    ],
    sectors: {
      text: 'Nel settore vitivinicolo (ordini, conferimenti, degustazioni), per i frantoi e le aziende olivicole (prenotazioni della molitura e conferimenti), per le strutture ricettive (extra ed esperienze), per la ristorazione (menù e allergeni).',
      links: ['cantine', 'frantoi', 'strutture-ricettive', 'ristorazione'],
    },
    example: {
      real: false,
      text: 'Il registro dei conferimenti. Chi porta le olive viene registrato una volta, con data e quantità. Il documento esce in PDF, e a fine campagna il riepilogo è già pronto, esportabile in Excel.',
    },
    faq: [
      { q: 'Passando al gestionale perdiamo i dati dei nostri fogli?', a: 'No. Li importiamo nel nuovo strumento.' },
      { q: 'Fatture e registro SIAN dove restano?', a: 'Restano sul gestionale fiscale che usate già.' },
      { q: 'Possiamo continuare a usare Excel?', a: 'Sì. Ogni elenco si esporta in Excel quando vi serve.' },
      {
        q: 'Da quale processo conviene partire?',
        a: 'Ve lo diciamo dopo l\'analisi dei processi: di solito da quello che oggi vi porta via più ore.',
      },
    ],
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);
export const solutionPath = (slug) => `/soluzioni/${slug}`;
