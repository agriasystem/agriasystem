// =====================================================================
//  SETTORI v2 — testi delle quattro pagine settore e dell'indice /settori
//  (Prompt 38, punto 7.2; documento della Fase A approvato il 19/12/2026).
//
//  @typedef {Object} Sector
//  @property {string} slug        indirizzo: /settori/<slug>
//  @property {string} key         identificatore breve (id CTA: settore-<key>-hero)
//  @property {string} name        nome del settore, per esteso
//  @property {string} label       etichetta in Plex Mono sopra il titolo
//  @property {string} strip       nome nella fascia "Per chi lavoriamo"
//  @property {string} icon
//  @property {string} menuLine    riga del megamenu (tipi di cliente)
//  @property {string} cardLine    riga nell'indice /settori
//  @property {string} clients     tipi di cliente
//  @property {string} formSector  valore del modulo (lib/contact/fields.js, SECTORS)
//  @property {string} updated
//  @property {{title:string, description:string}} meta
//  @property {{h1:string, sub:string}} hero
//  @property {{q:string, a:string}} answer   risposta diretta, 40–60 parole
//  @property {{title:string, day:string, change:string}[]} problems
//  @property {{title:string, items:{service:string, text:string}[], solutions:string[]}} services
//  @property {string|null} project
//  @property {{title:string, items:{q:string,a:string}[]}} faq
//  @property {string[]} posts     slug degli articoli del blog
//  @property {{key:string, alt:string}|{src:string, alt:string, credit?:Object}} photo
// =====================================================================

import { COMMON, ECOMMERCE, SITI } from './terms.js';

export const common = {
  problemsTitle: ['Le giornate che conosciamo.', 'E come cambiano.'],
  dayLabel: 'OGGI',
  changeLabel: 'CON AGRIA SYSTEM',
  projectTitle: 'Il progetto',
};

/** @type {Sector[]} */
export const sectors = [
  {
    slug: 'strutture-ricettive',
    key: 'strutture-ricettive',
    name: 'Strutture ricettive',
    label: 'PER LE STRUTTURE RICETTIVE',
    strip: 'STRUTTURE RICETTIVE',
    icon: 'bed',
    menuLine: 'Agriturismi, hotel, B&B, masserie, relais e strutture con spa.',
    cardLine: 'Più prenotazioni dirette, meno commissioni ai portali.',
    clients: 'Agriturismi, hotel, B&B, masserie, relais, strutture con spa',
    formSector: 'Hospitality',
    updated: '2026-12-19',
    meta: {
      title: 'Siti e assistenti AI per agriturismi, hotel e B&B | Agria System',
      description:
        'Siti con prenotazione diretta, assistenti AI in più lingue e collegamento al channel manager per agriturismi, hotel, B&B, masserie, relais e strutture con spa.',
    },
    hero: {
      h1: 'Più prenotazioni dirette per agriturismi, hotel e B&B.',
      sub: 'Un sito collegato al vostro channel manager, un assistente che risponde agli ospiti in più lingue, gli extra venduti prima dell\'arrivo.',
    },
    answer: {
      q: 'Come si aumentano le prenotazioni dirette di una struttura ricettiva?',
      a: 'Serve un sito che mostri prezzi e disponibilità veri e porti l\'ospite fino al calendario, collegato al channel manager che usate già. Poi servono risposte immediate alle domande, in più lingue, e contenuti che Google e le IA capiscano. Agria System costruisce questi pezzi per agriturismi, hotel, B&B, masserie, relais e strutture con spa.',
    },
    problems: [
      {
        title: 'Le commissioni ai portali',
        day: 'Ad agosto la struttura è piena, ma una parte di ogni soggiorno resta al portale.',
        change: 'Dal sito l\'ospite arriva al calendario con prezzi e disponibilità, e prenota da voi.',
      },
      {
        title: 'Le stesse domande, cento volte',
        day: 'Orari del check-in, animali, colazione, parcheggio. Di giorno al telefono, di sera per email.',
        change: 'L\'assistente risponde sul sito o su WhatsApp, in più lingue, e vi passa solo le richieste che servono a voi.',
      },
      {
        title: 'Gli extra venduti a voce',
        day: 'Cena, degustazione, e-bike: l\'ospite li scopre all\'arrivo, se qualcuno si ricorda di dirglielo.',
        change: 'Gli extra si scelgono insieme al soggiorno, con il pagamento pronto.',
      },
      {
        title: 'Le email prima dell\'arrivo',
        day: 'Ogni settimana riscrivete a mano indicazioni stradali, orari e regole della casa.',
        change: 'Le email partono da sole, alla data giusta, con i dati della prenotazione.',
      },
      {
        title: 'Gli ospiti dall\'estero',
        day: 'Chi cerca in inglese, francese o tedesco trova i portali prima di voi.',
        change: 'Pagine scritte in ogni lingua, con i dati che Google e le IA leggono.',
      },
    ],
    services: {
      title: 'I servizi per le strutture ricettive.',
      items: [
        { service: 'sviluppo-siti-web', text: 'Il sito che porta l\'ospite fino al calendario delle prenotazioni.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'L\'assistente che risponde agli ospiti e i dati che passano da soli.' },
        { service: 'seo-geo-aeo', text: 'Farsi trovare da chi cerca in italiano e nelle altre lingue.' },
        { service: 'gestionali-e-software', text: 'Lo strumento per quello che oggi tenete su fogli e quaderni.' },
        { service: 'agria-care', text: 'Sito e assistente restano accesi, sicuri e aggiornati.' },
      ],
      solutions: ['prenotazioni-dirette'],
    },
    project: 'la-mora',
    faq: {
      title: 'Domande frequenti delle strutture ricettive.',
      items: [
        {
          q: 'Si può collegare al channel manager che usiamo?',
          a: 'Sì, nella maggior parte dei casi. Lavoriamo sopra il gestionale e il channel manager che usate già. Prima di proporvi il progetto verifichiamo cosa il vostro sistema permette di collegare, e lo scriviamo nella proposta.',
        },
        {
          q: 'Dobbiamo lasciare i portali?',
          a: 'No. I portali restano un canale. Il sito serve a far prenotare da voi chi vi ha già trovato e chi torna.',
        },
        {
          q: 'In quali lingue può rispondere l\'assistente?',
          a: 'Nelle lingue dei vostri ospiti. Le decidiamo insieme durante l\'analisi. Quando una domanda richiede una persona, l\'assistente la passa a voi.',
        },
        {
          q: 'Chi scrive i testi e le traduzioni?',
          a: 'Li scriviamo noi, partendo da quello che ci raccontate. Voi li leggete e li approvate.',
        },
        { q: 'Chi gestisce il sito dopo la consegna?', a: SITI.modifiche },
        {
          q: 'Quanto tempo serve per avere il sito nuovo?',
          a: 'Dipende dal numero di pagine, dalle lingue e dai collegamenti. I tempi li scriviamo nella proposta, dopo l\'analisi.',
        },
      ],
    },
    posts: ['siti-web-per-agriturismi', 'agriturismo-booking-online-prenotazioni', 'software-per-agriturismi'],
    photo: { key: 'settori/hospitality' },
  },
  {
    slug: 'cantine',
    key: 'cantine',
    name: 'Settore vitivinicolo',
    label: 'NEL SETTORE VITIVINICOLO',
    strip: 'SETTORE VITIVINICOLO',
    icon: 'wine',
    menuLine: 'Cantine e aziende vitivinicole che vendono vino e accolgono visitatori.',
    cardLine: 'Vendita diretta, degustazioni prenotabili, listino per i ristoranti.',
    clients: 'Cantine e aziende vitivinicole',
    formSector: 'Cantina / Vitivinicolo',
    updated: '2026-12-19',
    meta: {
      title: 'Siti, e-commerce e software per cantine | Agria System',
      description:
        'E-commerce del vino in Italia e all\'estero, degustazioni prenotabili con pagamento, listino riservato per ristoranti ed enoteche, gestionali per le cantine.',
    },
    hero: {
      h1: 'Vendete il vostro vino direttamente, online e ai ristoranti.',
      sub: 'E-commerce, degustazioni prenotabili con pagamento e un listino riservato per ristoranti ed enoteche, collegati tra loro.',
    },
    answer: {
      q: 'Come può una cantina vendere di più senza intermediari?',
      a: 'Con un e-commerce a nome suo, che vende in Italia e all\'estero e fa tornare i clienti con wine club e abbonamenti. Con le degustazioni prenotabili e pagate online. Con un listino riservato dove ristoranti ed enoteche ordinano da soli. Agria System costruisce questi strumenti e li collega a quello che la cantina usa già.',
    },
    problems: [
      {
        title: 'La vendita diretta',
        day: 'Il visitatore compra sei bottiglie in cantina, poi a casa non sa come riordinare.',
        change: 'Un negozio online a nome vostro, con wine club e abbonamenti per chi vuole ricevere il vino durante l\'anno.',
      },
      {
        title: 'Le spedizioni all\'estero',
        day: 'Un cliente dalla Germania chiede di ordinare e la risposta richiede tre email.',
        change: 'Mercati, valute e spedizioni configurati nel negozio. Accise e dogane restano al vostro commercialista.',
      },
      {
        title: 'Le degustazioni',
        day: 'Le prenotazioni arrivano per telefono, WhatsApp ed email, e il sabato qualcuno non si presenta.',
        change: 'Le visite si prenotano dal sito, con orari liberi e caparra.',
      },
      {
        title: 'Gli ordini di ristoranti ed enoteche',
        day: 'L\'ordine arriva con un messaggio vocale e va ricopiato nel listino giusto.',
        change: 'Un listino riservato: il ristorante entra, vede i suoi prezzi e ordina.',
      },
      {
        title: 'Ordini e conferimenti su Excel',
        day: 'Lo stesso dato vive in tre fogli, e ognuno ha la sua versione.',
        change: 'Un solo strumento per ordini, conferimenti e visite. Il registro SIAN resta sul gestionale che usate già.',
      },
    ],
    services: {
      title: 'I servizi per il settore vitivinicolo.',
      items: [
        { service: 'sviluppo-ecommerce', text: 'Il negozio del vino, in Italia e all\'estero, su Shopify e a nome vostro.' },
        { service: 'sviluppo-siti-web', text: 'Il sito che racconta la cantina e fa prenotare le visite.' },
        { service: 'gestionali-e-software', text: 'Ordini, conferimenti e degustazioni in un unico strumento.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'Risposte a clienti e visitatori, ordini che entrano da soli.' },
        { service: 'seo-geo-aeo', text: 'Farsi trovare da chi cerca il vostro vino e il vostro territorio.' },
      ],
      solutions: ['vendita-online-e-horeca'],
    },
    project: null,
    faq: {
      title: 'Domande frequenti delle cantine.',
      items: [
        { q: 'Su quale piattaforma costruite l\'e-commerce?', a: `Su Shopify. ${ECOMMERCE.intestazione}` },
        {
          q: 'Possiamo vendere all\'estero?',
          a: 'Sì. Configuriamo noi mercati, valute e spedizioni. Accise e dogane restano al vostro commercialista, che conosce la vostra posizione.',
        },
        {
          q: 'Il registro SIAN e le fatture elettroniche?',
          a: 'Restano sul gestionale fiscale che usate già. Il nostro software può preparare i dati di un ordine, il documento fiscale lo emette il vostro gestionale.',
        },
        {
          q: 'I ristoranti possono ordinare con i loro prezzi?',
          a: 'Sì. Il listino riservato mostra a ogni cliente i suoi prezzi e le sue condizioni, e l\'ordine vi arriva già completo.',
        },
        {
          q: 'Le degustazioni si possono pagare online?',
          a: 'Sì. Il visitatore sceglie giorno e orario tra quelli liberi e versa la caparra o l\'intero importo.',
        },
        {
          q: 'Abbiamo già un sito: bisogna rifarlo?',
          a: 'Dipende dal sito. Partiamo da un\'analisi: se conviene migliorarlo, lavoriamo su quello; se conviene rifarlo, vi spieghiamo perché.',
        },
      ],
    },
    posts: ['siti-web-per-cantine', 'ecommerce-vino-margini-vendita-diretta', 'degustazioni-cantina-trasformare-visite-vendite'],
    photo: { key: 'settori/cantine' },
  },
  {
    slug: 'frantoi',
    key: 'frantoi',
    name: 'Frantoi e aziende olivicole',
    label: 'PER I FRANTOI E LE AZIENDE OLIVICOLE',
    strip: 'FRANTOI E AZIENDE OLIVICOLE',
    icon: 'olive',
    menuLine: 'Frantoi e aziende che vendono olio a privati, negozi e ristoranti.',
    cardLine: 'L\'olio nuovo venduto online, gli ordini di negozi e ristoranti in ordine.',
    clients: 'Frantoi e aziende olivicole',
    formSector: 'Frantoio / Olivicolo',
    updated: '2026-12-19',
    meta: {
      title: 'E-commerce e software per frantoi e aziende olivicole | Agria System',
      description:
        'E-commerce per vendere l\'olio nuovo, ordini di negozi e ristoranti, spedizioni all\'estero e gestionali per i conferimenti dei frantoi e delle aziende olivicole.',
    },
    hero: {
      h1: 'Vendete l\'olio nuovo online, e tenete in ordine ordini e conferimenti.',
      sub: 'Un negozio a nome vostro per privati, negozi e ristoranti, e uno strumento unico per il lavoro della campagna.',
    },
    answer: {
      q: 'Come può un frantoio vendere l\'olio online e gestire meglio la campagna?',
      a: 'Con un e-commerce pronto prima della campagna, che raccoglie gli ordini dell\'olio nuovo da privati, negozi e ristoranti e spedisce anche all\'estero. E con un gestionale per le prenotazioni e i conferimenti di chi porta le olive. Agria System costruisce entrambi. Fatture e registro SIAN restano sul gestionale fiscale che il frantoio usa già.',
    },
    problems: [
      {
        title: 'L\'olio nuovo, nei mesi della campagna',
        day: 'A novembre le richieste arrivano tutte insieme, mentre siete al frantoio.',
        change: 'Il negozio online raccoglie gli ordini da solo, con pagamento e spedizione già calcolati.',
      },
      {
        title: 'Gli ordini di negozi e ristoranti',
        day: 'Ogni cliente ha i suoi prezzi, e li ricordate a memoria.',
        change: 'Un listino riservato: ogni cliente vede i suoi prezzi e ordina da solo.',
      },
      {
        title: 'Le spedizioni all\'estero',
        day: 'Il cliente che ha assaggiato l\'olio in vacanza vuole riceverlo a casa.',
        change: 'Mercati, valute e spedizioni configurati nel negozio.',
      },
      {
        title: 'Chi porta le olive',
        day: 'Prenotazioni della molitura e conferimenti segnati su un quaderno.',
        change: 'Un registro unico: chi conferisce, quando, quanto, con il documento pronto da stampare.',
      },
      {
        title: 'I clienti di una volta l\'anno',
        day: 'Chi ha comprato l\'anno scorso non sa che l\'olio nuovo è arrivato.',
        change: 'Un\'email parte ai clienti quando aprite la vendita.',
      },
    ],
    services: {
      title: 'I servizi per i frantoi e le aziende olivicole.',
      items: [
        { service: 'sviluppo-ecommerce', text: 'Il negozio dell\'olio, su Shopify e a nome vostro.' },
        { service: 'gestionali-e-software', text: 'Conferimenti, prenotazioni e ordini in un unico strumento.' },
        { service: 'sviluppo-siti-web', text: 'Il sito che racconta il frantoio e i suoi oli.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'Gli ordini entrano da soli, i clienti ricevono risposta subito.' },
        { service: 'seo-geo-aeo', text: 'Farsi trovare da chi cerca olio extravergine del vostro territorio.' },
      ],
      solutions: ['vendita-online-e-horeca', 'da-excel-a-gestionale'],
    },
    project: null,
    faq: {
      title: 'Domande frequenti dei frantoi.',
      items: [
        {
          q: 'Quando conviene partire per essere pronti alla campagna?',
          a: 'Prima possibile. Analisi, testi e prove richiedono tempo, e il negozio deve essere online quando aprite la vendita dell\'olio nuovo. I tempi precisi li scriviamo nella proposta.',
        },
        {
          q: 'Il registro SIAN e le fatture?',
          a: 'Restano sul gestionale fiscale che usate già. Il nostro software tiene prenotazioni, conferimenti e ordini, e prepara i dati da passare al gestionale.',
        },
        {
          q: 'Possiamo avere prezzi diversi per privati, negozi e ristoranti?',
          a: 'Sì. I privati comprano dal negozio. Negozi e ristoranti entrano nel listino riservato e vedono i loro prezzi.',
        },
        {
          q: 'Spedite anche all\'estero?',
          a: 'Le spedizioni le fate voi con il vostro corriere. Noi configuriamo nel negozio mercati, valute e tariffe. Accise e dogane restano al vostro commercialista.',
        },
        {
          q: 'Abbiamo pochi prodotti: serve davvero un e-commerce?',
          a: 'Con pochi prodotti il negozio è più semplice da costruire e da gestire. Durante l\'analisi valutiamo insieme il livello giusto.',
        },
      ],
    },
    posts: ['ecommerce-per-frantoi', 'seo-locale-agroalimentare-google-maps'],
    photo: { key: 'settori/frantoi' },
  },
  {
    slug: 'ristorazione',
    key: 'ristorazione',
    name: 'Ristorazione',
    label: 'PER LA RISTORAZIONE',
    strip: 'RISTORAZIONE',
    icon: 'fork',
    menuLine: 'Ristoranti, trattorie, osterie e pizzerie.',
    cardLine: 'Menù dal QR, allergeni aggiornati dal telefono, schede allineate.',
    clients: 'Ristoranti, trattorie, osterie, pizzerie',
    formSector: 'Ristorazione',
    updated: '2026-12-19',
    meta: {
      title: 'Siti e menù digitali per ristoranti | Agria System',
      description:
        'Sito veloce dal telefono, menù digitale dal QR in più lingue, allergeni aggiornati dal titolare, recensioni Google sul sito e schede allineate per i ristoranti.',
    },
    hero: {
      h1: 'Sito e menù digitale che aggiornate voi, dal telefono.',
      sub: 'Menù dal QR in più lingue, allergeni sempre a posto, recensioni Google sul sito. Tutto in un\'unica piattaforma.',
    },
    answer: {
      q: 'Cosa serve oggi al sito di un ristorante?',
      a: 'Deve aprirsi in fretta dal telefono, mostrare il menù aggiornato e far prenotare in un tocco. Il menù dal QR deve essere lo stesso del sito, in più lingue e con gli allergeni. Agria System costruisce un\'unica piattaforma per sito, menù e pannello del titolare, che cambia piatti e prezzi dal telefono.',
    },
    problems: [
      {
        title: 'Il menù che cambia',
        day: 'Finisce un piatto a metà servizio, e sul menù stampato c\'è ancora.',
        change: 'Lo segnate esaurito dal telefono: sito e menù al tavolo cambiano insieme.',
      },
      {
        title: 'Gli allergeni',
        day: 'Cambia una ricetta e la tabella degli allergeni resta quella di prima.',
        change: 'Gli allergeni si aggiornano dal pannello, anche su più piatti insieme.',
      },
      { title: 'I clienti stranieri', day: 'Al tavolo qualcuno traduce il menù a voce.', change: 'Il menù dal QR si legge in più lingue.' },
      {
        title: 'Le recensioni',
        day: 'Le recensioni buone restano su Google, e sul sito non si vedono.',
        change: 'Le recensioni Google compaiono sul sito e si aggiornano da sole.',
      },
      {
        title: 'Orari e schede',
        day: 'Su Google c\'è un orario, su TripAdvisor un altro.',
        change: 'Le schede vengono allineate, e chi vi cerca trova le stesse informazioni.',
      },
    ],
    services: {
      title: 'I servizi per la ristorazione.',
      items: [
        { service: 'sviluppo-siti-web', text: 'Il sito veloce dal telefono, con menù e prenotazione in primo piano.' },
        { service: 'gestionali-e-software', text: 'Il pannello da cui aggiornate menù, allergeni e piatti esauriti.' },
        { service: 'seo-geo-aeo', text: 'Farsi trovare per i vostri piatti e per richieste precise, come il senza glutine.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'Risposte immediate a orari, tavolate e richieste particolari.' },
        { service: 'agria-care', text: 'Sito e menù restano accesi, sicuri e aggiornati.' },
      ],
      solutions: [],
    },
    project: 'ristorantino',
    faq: {
      title: 'Domande frequenti dei ristoranti.',
      items: [
        {
          q: 'Chi aggiorna il menù?',
          a: 'Voi, dal telefono. Cambiate un prezzo, segnate un piatto esaurito o aggiungete una novità, e il menù sul sito e quello dal QR sono già aggiornati.',
        },
        { q: 'In quante lingue può essere il menù?', a: 'In quelle dei vostri clienti. Le decidiamo insieme durante l\'analisi.' },
        {
          q: 'Un ristorante può vendere online?',
          a: 'Per un ristorante che non vende online costruiamo una piattaforma fatta per sito e menù. Se volete vendere prodotti, costruiamo il negozio su Shopify.',
        },
        {
          q: 'Le recensioni sul sito sono vere?',
          a: 'Sì. Arrivano da Google, si aggiornano da sole e vengono mostrate secondo le regole di Google.',
        },
        {
          q: 'Il sistema di prenotazione dei tavoli resta il nostro?',
          a: 'Sì. Lavoriamo sopra il sistema che usate già, e mettiamo la prenotazione in primo piano sul sito.',
        },
      ],
    },
    posts: ['seo-locale-agroalimentare-google-maps'],
    photo: { src: '/images/settori/ristorazione.jpg' },
  },
];

export const index = {
  meta: {
    title: 'Per chi lavoriamo: ospitalità, vino, olio e ristorazione | Agria System',
    description:
      'Siti, e-commerce, gestionali e assistenti AI per strutture ricettive, cantine, frantoi e ristoranti. Scegliete il vostro settore e guardate cosa possiamo fare.',
  },
  updated: '2026-12-19',
  hero: {
    title: ['Quattro settori.', 'Li conosciamo dall\'interno.'],
    sub: 'Lavoriamo per le strutture ricettive, nel settore vitivinicolo, per i frantoi e le aziende olivicole e per la ristorazione. Conosciamo le stagioni, i canali di vendita e gli strumenti di ognuno.',
  },
  cardLink: 'Guardate la pagina',
};

export const stripLabel = 'Per chi lavoriamo';
export const getSector = (slug) => sectors.find((s) => s.slug === slug);
export const sectorPath = (slug) => `/settori/${slug}`;
// promessa comune citata nelle FAQ dei settori
export const OWNERSHIP = COMMON.proprieta;
