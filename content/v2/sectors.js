// =====================================================================
//  SETTORI v2 — testi delle quattro pagine settore e dell'indice /settori
//  (riscrittura del 25/12/2026, Lotto 2). Per le prenotazioni si parla sempre
//  di link o widget verso il sistema già in uso, mai di collegamento al channel
//  manager. Numeri solo con la fonte nel testo.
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
//  @property {{label:string, href:string}} [heroLink]   secondo pulsante; senza, WhatsApp
//  @property {{q:string, a:string}} answer   risposta diretta, 40–60 parole
//  @property {{title:string[], text:string}} economics   problema economico del settore
//  @property {{title:string, day:string, change:string}[]} problems
//  @property {{title:string, steps:{title:string, text:string}[]}} flow   come funziona, quattro passi
//  @property {{title:string, items:string[]}} benefits   vantaggi operativi
//  @property {{serviceType:string, audience:string}} schema   nodo Service dei dati strutturati
//  @property {{title:string, items:{service:string, text:string}[], solutions:string[]}} services
//  @property {string|null} project
//  @property {{title:string, items:{q:string,a:string}[]}} faq
//  @property {string[]} posts     slug degli articoli del blog
//  @property {{key:string, alt:string}|{src:string, alt:string, credit?:Object}} photo
// =====================================================================

import { COMMON, ECOMMERCE, SITI } from './terms.js';
import { ASSISTANT_DEMO } from './services.js';

export const common = {
  dayLabel: 'OGGI',
  changeLabel: 'CON AGRIA SYSTEM',
  projectTitle: 'Un progetto già online in questo settore',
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
    cardLine: 'Un sito che accompagna l\'ospite alla prenotazione diretta e riduce le commissioni ai portali.',
    clients: 'Agriturismi, hotel, B&B, masserie, relais, strutture con spa',
    formSector: 'Hospitality',
    updated: '2026-12-26',
    meta: {
      title: 'Siti e AI per hotel, agriturismi e B&B | Agria System',
      description:
        'Siti con prenotazione diretta e assistenti AI per hotel, agriturismi, B&B, masserie, relais e strutture con spa che vogliono pagare meno commissioni ai portali.',
    },
    hero: {
      h1: 'Siti con prenotazione diretta e assistenti AI per hotel, agriturismi e B&B',
      sub: 'Il vostro sito accompagna l\'ospite fino al sistema di prenotazione che usate già e risponde alle sue domande a ogni ora, così chi vi ha già trovato può prenotare da voi, senza commissioni ai portali.',
    },
    answer: {
      q: 'Come si aumentano le prenotazioni dirette di una struttura ricettiva?',
      a: 'Serve un sito veloce, scritto nelle lingue degli ospiti, che porti in pochi passaggi al calendario della struttura e risponda subito alle domande. Agria System lo costruisce per hotel, agriturismi, B&B, masserie, relais e strutture con spa e lo collega al sistema di prenotazione già in uso con un link o un widget.',
    },
    heroLink: ASSISTANT_DEMO,
    economics: {
      title: ['Ogni soggiorno venduto da un portale', 'lascia al portale una parte dell\'incasso'],
      text: 'Le commissioni dei portali vanno in genere dal 15% al 25% per prenotazione, secondo la guida alle prenotazioni dirette di SiteMinder aggiornata a giugno 2026. Chi conosce già la vostra struttura può prenotare da voi, se il sito glielo rende facile.',
    },
    problems: [
      {
        title: 'Le commissioni sui soggiorni',
        day: 'L\'ospite vi trova su un portale, cerca il vostro nome su Google e poi torna sul portale, perché dal sito non riesce a prenotare.',
        change: 'Il sito lo porta in pochi passaggi al calendario del vostro sistema di prenotazione, con prezzi e disponibilità.',
      },
      {
        title: 'Le domande che si ripetono',
        day: 'Le richieste su check-in, animali, colazione e parcheggio arrivano di giorno al telefono e di sera per email, mentre siete con gli ospiti.',
        change: 'L\'assistente AI risponde a ogni ora sul sito o su WhatsApp e passa a voi le richieste che hanno bisogno di una persona.',
      },
      {
        title: 'Gli ospiti stranieri',
        day: 'Chi cerca in inglese, francese o tedesco trova i portali molto prima del vostro sito.',
        change: 'Ogni lingua ha le sue pagine, scritte per l\'ospite e leggibili da Google e dagli assistenti AI.',
      },
      {
        title: 'I servizi che restano invenduti',
        day: 'L\'ospite scopre la cena, la degustazione o il noleggio delle bici quando è già arrivato, se qualcuno si ricorda di parlargliene.',
        change: 'Il sito presenta i servizi prima dell\'arrivo e permette di richiederli con un messaggio, così vi organizzate per tempo.',
      },
      {
        title: 'Le email prima dell\'arrivo',
        day: 'Ogni settimana riscrivete a mano indicazioni stradali, orari e regole della casa.',
        change: 'Le email partono in automatico con i testi che avete approvato, quando il vostro sistema permette di leggere le date del soggiorno.',
      },
    ],
    flow: {
      title: 'Come l\'ospite arriva alla prenotazione diretta',
      steps: [
        { title: 'Vi trova', text: 'L\'ospite cerca un soggiorno su Google o lo chiede a un assistente AI e incontra le vostre pagine nella sua lingua.' },
        { title: 'Riceve risposta', text: 'Trova sul sito le informazioni che cerca, oppure le chiede all\'assistente AI anche quando la reception è chiusa.' },
        { title: 'Prenota da voi', text: 'Un link o un widget apre il vostro sistema di prenotazione, dove sceglie le date e conferma.' },
        { title: 'Voi lavorate come sempre', text: 'La prenotazione è già nel vostro sistema, quindi non cambiate gestionale e non ricopiate dati.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia nel lavoro della struttura',
      items: [
        'Chi prenota dal vostro sito non genera commissioni ai portali.',
        'I contatti degli ospiti diretti restano alla vostra struttura.',
        'Le domande frequenti ricevono risposta anche di notte e nei giorni di festa.',
        'Il gestionale e il channel manager restano quelli che conoscete.',
      ],
    },
    services: {
      title: 'I servizi di Agria System per le strutture ricettive',
      items: [
        { service: 'sviluppo-siti-web', text: 'Il sito nelle lingue dei vostri ospiti, con il percorso verso la prenotazione diretta.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'L\'assistente che risponde agli ospiti sul sito o su WhatsApp.' },
        { service: 'seo-geo-aeo', text: 'Il lavoro per farsi trovare su Google e dagli assistenti AI, anche in altre lingue.' },
        { service: 'gestionali-e-software', text: 'Lo strumento per quello che oggi tenete su fogli e quaderni.' },
        { service: 'agria-care', text: 'L\'assistenza che mantiene sito e assistente attivi, sicuri e aggiornati.' },
      ],
      solutions: ['prenotazioni-dirette'],
    },
    schema: { serviceType: 'Siti con prenotazione diretta e assistenti AI per strutture ricettive', audience: 'Hotel, agriturismi, B&B, masserie, relais e strutture con spa' },
    project: 'la-mora',
    faq: {
      title: 'Domande frequenti di hotel, agriturismi e B&B',
      items: [
        {
          q: 'Il sito funziona con il channel manager e il booking engine che usiamo già?',
          a: 'Sì, perché lavora accanto ai vostri strumenti e non li sostituisce. Un link o un widget porta l\'ospite al sistema di prenotazione, mentre il channel manager continua a gestire prezzi e disponibilità come oggi, senza alcun collegamento diretto con il sito.',
        },
        {
          q: 'Per ricevere più prenotazioni dirette dobbiamo lasciare Booking e gli altri portali?',
          a: 'No. I portali restano utili per farsi scoprire da chi non vi conosce. Il sito serve a far prenotare direttamente chi vi ha già trovato, chi torna e chi arriva con un passaparola.',
        },
        {
          q: 'Come funziona un assistente AI per hotel e agriturismi su WhatsApp?',
          a: 'L\'assistente risponde usando le informazioni della vostra struttura, come orari, servizi, regole e indicazioni. Prima della consegna lo proviamo su 30 domande vere dei vostri ospiti. Quando una richiesta ha bisogno di una persona, la conversazione passa a voi.',
        },
        {
          q: 'Quanto costa un sito con prenotazione diretta per una struttura ricettiva?',
          a: 'Il costo dipende dal numero di pagine, dalle lingue, dal tipo di collegamento al sistema di prenotazione e dalla presenza di un assistente AI. Dopo la prima telefonata ricevete una proposta scritta con il prezzo, il perimetro e i tempi.',
        },
        {
          q: 'Chi scrive i testi e le traduzioni?',
          a: 'Li scriviamo noi, partendo da quello che ci raccontate, e voi li leggete e li approvate prima della pubblicazione.',
        },
        {
          q: 'Chi gestisce il sito dopo la consegna?',
          a: SITI.modifiche,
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
    cardLine: 'Un e-commerce per i privati, le degustazioni prenotabili e un listino riservato per i ristoranti.',
    clients: 'Cantine e aziende vitivinicole',
    formSector: 'Cantina / Vitivinicolo',
    updated: '2026-12-26',
    meta: {
      title: 'Siti ed e-commerce per cantine e vino | Agria System',
      description:
        'E-commerce per vendere vino in Italia e all\'estero, degustazioni prenotabili online e listini riservati a ristoranti ed enoteche per cantine e aziende vinicole.',
    },
    hero: {
      h1: 'Siti ed e-commerce per cantine che vendono a privati, ristoranti ed enoteche',
      sub: 'Un negozio online intestato alla vostra azienda, le degustazioni prenotabili dal sito e un listino riservato ai professionisti vi permettono di vendere più vino senza intermediari.',
    },
    answer: {
      q: 'Come può una cantina vendere più vino senza intermediari?',
      a: 'Può farlo con un e-commerce intestato all\'azienda, con le degustazioni prenotabili e pagate online e con un listino riservato dove ristoranti ed enoteche ordinano da soli. Agria System costruisce questi strumenti su Shopify, scrive i testi e lascia fatture, accise e registri sui sistemi e ai professionisti che la cantina usa già.',
    },
    economics: {
      title: ['Il vino venduto da un intermediario', 'lascia alla cantina meno margine e nessun contatto'],
      text: 'Quando la bottiglia passa da un rivenditore o da un marketplace, una parte del prezzo resta a loro e la cantina non sa chi l\'ha comprata. Con la vendita diretta il margine e il rapporto con il cliente tornano all\'azienda, che può proporgli il riordino e la nuova annata.',
    },
    problems: [
      {
        title: 'Il riordino dopo la visita',
        day: 'Il visitatore compra sei bottiglie in cantina, torna a casa e non sa come ordinarne altre.',
        change: 'Il negozio online è intestato a voi e può proporre wine club e abbonamenti a chi vuole ricevere il vino durante l\'anno.',
      },
      {
        title: 'I clienti all\'estero',
        day: 'Un cliente tedesco chiede di ordinare e per rispondergli servono tre email tra prezzi, corriere e pagamento.',
        change: 'Nel negozio configuriamo mercati, valute e spedizioni, mentre accise e dogane restano al vostro commercialista.',
      },
      {
        title: 'Le degustazioni',
        day: 'Le prenotazioni arrivano per telefono, WhatsApp ed email, e il sabato qualcuno non si presenta.',
        change: 'Il visitatore sceglie sul sito un orario libero e versa la caparra o l\'intero importo.',
      },
      {
        title: 'Gli ordini di ristoranti ed enoteche',
        day: 'L\'ordine arriva con un messaggio vocale e qualcuno deve cercare il listino giusto e ricopiarlo.',
        change: 'Il ristorante entra nel listino riservato, vede le sue condizioni e invia un ordine già completo.',
      },
      {
        title: 'I dati sparsi su più fogli',
        day: 'Ordini, conferimenti e visite stanno in file diversi, e ognuno ha la sua versione.',
        change: 'Uno strumento unico raccoglie il lavoro quotidiano, mentre il registro SIAN resta sul gestionale che usate già.',
      },
    ],
    flow: {
      title: 'Come il vino arriva dal sito al cliente',
      steps: [
        { title: 'Vi trova', text: 'Il cliente cerca un vino, un territorio o una degustazione e arriva sulle vostre pagine.' },
        { title: 'Sceglie', text: 'Legge schede scritte in modo chiaro, compra una bottiglia o prenota una visita in cantina.' },
        { title: 'Paga online', text: 'Il pagamento viene registrato nel vostro negozio e l\'ordine arriva con tutti i dati per la spedizione.' },
        { title: 'Torna a comprare', text: 'Newsletter, wine club e abbonamenti mantengono il rapporto con chi ha dato il consenso a ricevere le vostre comunicazioni.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia nel lavoro della cantina',
      items: [
        'Il margine della vendita diretta resta all\'azienda.',
        'Clienti e ordini stanno in un account intestato a voi.',
        'I professionisti ordinano da soli, con i prezzi concordati.',
        'La caparra versata alla prenotazione scoraggia le assenze.',
      ],
    },
    services: {
      title: 'I servizi di Agria System per le cantine',
      items: [
        { service: 'sviluppo-ecommerce', text: 'Il negozio del vino su Shopify, intestato alla vostra azienda.' },
        { service: 'sviluppo-siti-web', text: 'Il sito che racconta la cantina e porta visitatori alle degustazioni.' },
        { service: 'gestionali-e-software', text: 'Uno strumento unico per ordini, conferimenti e degustazioni.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'L\'assistente che risponde a clienti e visitatori a ogni ora.' },
        { service: 'seo-geo-aeo', text: 'Il lavoro per farsi trovare da chi cerca il vostro vino e il vostro territorio.' },
      ],
      solutions: ['vendita-online-e-horeca'],
    },
    schema: { serviceType: 'Siti, e-commerce e gestionali per cantine', audience: 'Cantine e aziende vitivinicole' },
    project: null,
    faq: {
      title: 'Domande frequenti delle cantine',
      items: [
        {
          q: 'Quale piattaforma conviene a una cantina per vendere vino online?',
          a: `Noi costruiamo i negozi su Shopify, perché gestisce pagamenti, spedizioni, mercati esteri e abbonamenti senza che dobbiate occuparvi dei server. ${ECOMMERCE.intestazione}`,
        },
        {
          q: 'Una cantina può vendere vino online all\'estero?',
          a: 'Sì. Noi configuriamo mercati, valute e spedizioni nel negozio. Accise e dogane cambiano da paese a paese, quindi le definite con il vostro commercialista prima di aprire un nuovo mercato.',
        },
        {
          q: 'Ristoranti ed enoteche possono ordinare con i loro prezzi?',
          a: 'Sì. Il listino riservato mostra a ogni cliente professionale i suoi prezzi e le sue condizioni, e l\'ordine vi arriva già completo.',
        },
        {
          q: 'Le degustazioni si possono prenotare e pagare dal sito?',
          a: 'Sì. Il visitatore sceglie giorno e orario tra quelli disponibili e versa la caparra o l\'intero importo, secondo le regole che decidete voi.',
        },
        {
          q: 'Quanto costa un e-commerce per una cantina?',
          a: 'Il costo dipende dal numero di vini, dalle lingue, dai mercati in cui volete vendere e dalle funzioni aggiuntive, come il listino riservato o le degustazioni prenotabili. Dopo la prima telefonata ricevete una proposta scritta con il prezzo, il perimetro e i tempi.',
        },
        {
          q: 'Che cosa succede a fatture elettroniche e registro SIAN?',
          a: 'Restano sul gestionale fiscale che usate già. I nostri strumenti preparano i dati dell\'ordine, mentre il documento fiscale lo emette il vostro gestionale.',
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
    cardLine: 'Un negozio per vendere l\'olio nuovo e uno strumento unico per ordini e conferimenti.',
    clients: 'Frantoi e aziende olivicole',
    formSector: 'Frantoio / Olivicolo',
    updated: '2026-12-26',
    meta: {
      title: 'E-commerce e gestionali per frantoi | Agria System',
      description:
        'E-commerce per vendere olio extravergine a privati, negozi e ristoranti e gestionali per conferimenti e prenotazioni di frantoi e aziende olivicole.',
    },
    hero: {
      h1: 'E-commerce e gestionali per frantoi che vendono olio a privati, negozi e ristoranti',
      sub: 'Il negozio online raccoglie gli ordini dell\'olio nuovo mentre siete al lavoro, e un unico strumento tiene in ordine conferimenti, prenotazioni e clienti della campagna.',
    },
    answer: {
      q: 'Come può un frantoio vendere olio online e gestire meglio la campagna?',
      a: 'Con un e-commerce pronto prima della raccolta, che riceve gli ordini di privati, negozi e ristoranti, e con un gestionale per le prenotazioni e i conferimenti di chi porta le olive. Agria System costruisce entrambi, mentre fatture elettroniche e registro SIAN restano sul gestionale fiscale che il frantoio usa già.',
    },
    economics: {
      title: ['Le vendite dell\'olio nuovo si concentrano', 'nelle settimane in cui avete meno tempo'],
      text: 'Durante la campagna il frantoio lavora senza pause, e proprio allora i clienti telefonano per l\'olio nuovo. Ogni chiamata persa è una vendita diretta che può finire a un rivenditore, e ogni conferimento segnato su un foglio va poi ricopiato.',
    },
    problems: [
      {
        title: 'L\'olio nuovo durante la campagna',
        day: 'A novembre le richieste arrivano tutte insieme, mentre siete impegnati con la molitura.',
        change: 'Il negozio online raccoglie ordini e pagamenti anche quando nessuno può rispondere al telefono.',
      },
      {
        title: 'Gli ordini di negozi e ristoranti',
        day: 'Ogni cliente professionale ha il suo prezzo, che ricordate a memoria o cercate in un vecchio messaggio.',
        change: 'Nel listino riservato ogni cliente vede le sue condizioni e ordina da solo.',
      },
      {
        title: 'I clienti all\'estero',
        day: 'Chi ha assaggiato il vostro olio in vacanza vorrebbe riceverlo a casa, ma non sa come ordinarlo.',
        change: 'Nel negozio configuriamo mercati, valute e tariffe di spedizione per i paesi che scegliete.',
      },
      {
        title: 'I conferimenti delle olive',
        day: 'Le prenotazioni della molitura e i quintali consegnati sono scritti su un quaderno.',
        change: 'Un registro unico mostra chi conferisce, quando e quanto, e prepara il documento da stampare.',
      },
      {
        title: 'I clienti di una volta l\'anno',
        day: 'Chi ha comprato l\'olio l\'anno scorso non sa che quello nuovo è arrivato.',
        change: 'Quando aprite la vendita, un\'email avvisa i clienti che hanno accettato di riceverla.',
      },
    ],
    flow: {
      title: 'Come funziona durante la campagna',
      steps: [
        { title: 'Prepariamo il negozio', text: 'Testi, formati, prezzi e spedizioni sono pronti prima dell\'inizio della raccolta.' },
        { title: 'Aprite la vendita', text: 'Decidete voi il giorno, e i clienti che lo hanno chiesto ricevono la notizia per email.' },
        { title: 'Gli ordini si raccolgono da soli', text: 'Privati, negozi e ristoranti ordinano online, ognuno con i propri prezzi e le proprie condizioni.' },
        { title: 'Il frantoio resta in ordine', text: 'Conferimenti e prenotazioni stanno in un unico strumento, da consultare e stampare quando serve.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia nel lavoro del frantoio',
      items: [
        'Gli ordini arrivano anche mentre siete impegnati con la molitura.',
        'Il margine della vendita diretta resta al frantoio.',
        'Ogni conferimento si ritrova senza sfogliare quaderni.',
        'I clienti dell\'anno scorso sanno quando arriva l\'olio nuovo.',
      ],
    },
    services: {
      title: 'I servizi di Agria System per i frantoi',
      items: [
        { service: 'sviluppo-ecommerce', text: 'Il negozio dell\'olio su Shopify, intestato alla vostra azienda.' },
        { service: 'gestionali-e-software', text: 'Uno strumento unico per conferimenti, prenotazioni e ordini.' },
        { service: 'sviluppo-siti-web', text: 'Il sito che racconta il frantoio, il territorio e i vostri oli.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'L\'assistente che risponde ai clienti quando siete al lavoro.' },
        { service: 'seo-geo-aeo', text: 'Il lavoro per farsi trovare da chi cerca olio extravergine del vostro territorio.' },
      ],
      solutions: ['vendita-online-e-horeca', 'da-excel-a-gestionale'],
    },
    schema: { serviceType: 'E-commerce e gestionali per frantoi', audience: 'Frantoi e aziende olivicole' },
    project: null,
    faq: {
      title: 'Domande frequenti dei frantoi',
      items: [
        {
          q: 'Quando conviene preparare l\'e-commerce per vendere l\'olio nuovo?',
          a: 'Conviene iniziare alcuni mesi prima della raccolta, perché testi, fotografie e prove richiedono tempo e il negozio deve essere online quando aprite la vendita. I tempi precisi li trovate scritti nella proposta.',
        },
        {
          q: 'Un frantoio con pochi prodotti ha bisogno di un e-commerce?',
          a: 'Può averne bisogno, se riceve ordini per telefono o vuole vendere fuori dal proprio territorio. Con pochi prodotti il negozio è più semplice da costruire e da gestire, e nella prima telefonata valutiamo insieme se è la scelta giusta.',
        },
        {
          q: 'Si possono avere prezzi diversi per privati, negozi e ristoranti?',
          a: 'Sì. I privati comprano dal negozio pubblico, mentre negozi e ristoranti entrano nel listino riservato e vedono le loro condizioni.',
        },
        {
          q: 'Si può spedire l\'olio all\'estero?',
          a: 'Sì. Le spedizioni le affidate al vostro corriere, mentre noi configuriamo nel negozio mercati, valute e tariffe. Gli aspetti fiscali e doganali restano al vostro commercialista.',
        },
        {
          q: 'Quanto costa un e-commerce o un gestionale per un frantoio?',
          a: 'Per il negozio il costo dipende da prodotti, lingue e mercati. Per il gestionale dipende da quanti processi deve seguire, per esempio solo i conferimenti oppure anche ordini e prenotazioni. In entrambi i casi il prezzo è scritto nella proposta.',
        },
        {
          q: 'Che cosa succede a fatture elettroniche e registro SIAN?',
          a: 'Restano sul gestionale fiscale che usate già. Il nostro strumento tiene prenotazioni, conferimenti e ordini e vi permette di esportare i dati.',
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
    cardLine: 'Un sito e un menù digitale che il titolare aggiorna dal telefono, in più lingue.',
    clients: 'Ristoranti, trattorie, osterie, pizzerie',
    formSector: 'Ristorazione',
    updated: '2026-12-26',
    meta: {
      title: 'Siti e menù digitali per ristoranti | Agria System',
      description:
        'Siti veloci e menù digitali dal QR per ristoranti, trattorie e pizzerie, in più lingue e con allergeni e piatti che il titolare aggiorna dal telefono.',
    },
    hero: {
      h1: 'Siti e menù digitali per ristoranti, da aggiornare dal telefono',
      sub: 'Sito e menù dal QR fanno parte della stessa piattaforma, così un piatto esaurito o un allergene si modifica una volta sola e i clienti leggono sempre la versione corretta.',
    },
    answer: {
      q: 'Che cosa serve oggi al sito di un ristorante?',
      a: 'Serve un sito che si apra in fretta dal telefono, mostri il menù aggiornato e porti alla prenotazione del tavolo. Agria System costruisce un\'unica piattaforma per sito, menù digitale dal QR e pannello del titolare, che modifica piatti, prezzi e allergeni in autonomia e pubblica la modifica ovunque nello stesso momento.',
    },
    economics: {
      title: ['Un menù non aggiornato', 'costa tempo in sala e clienti al telefono'],
      text: 'Ogni ristampa ha un costo, ogni piatto finito va spiegato al tavolo e ogni domanda su orari e allergeni toglie una persona dal servizio. Anche chi cerca dove cenare guarda il menù dal telefono, e se non trova il menù può scegliere un altro locale.',
    },
    problems: [
      {
        title: 'Il menù che cambia',
        day: 'Un piatto finisce a metà servizio, ma sul menù stampato e sul sito c\'è ancora.',
        change: 'Lo segnate come esaurito dal telefono e la modifica compare insieme sul sito e sul menù al tavolo.',
      },
      {
        title: 'Gli allergeni',
        day: 'Cambia una ricetta e la tabella degli allergeni resta quella precedente.',
        change: 'Gli allergeni si aggiornano dal pannello, anche su più piatti insieme.',
      },
      {
        title: 'I clienti stranieri',
        day: 'Durante il servizio qualcuno deve tradurre il menù a voce, tavolo per tavolo.',
        change: 'Il cliente inquadra il QR e legge il menù nella sua lingua.',
      },
      {
        title: 'Le telefonate durante il servizio',
        day: 'Il telefono squilla per chiedere orari, tavoli e piatti senza glutine proprio quando la sala è piena.',
        change: 'Il sito mostra subito le informazioni e porta al vostro sistema di prenotazione, e un assistente AI può rispondere alle altre domande.',
      },
      {
        title: 'Gli orari online',
        day: 'Gli orari cambiano da una scheda all\'altra, e il cliente trova il locale chiuso o telefona per averne conferma.',
        change: 'Allineiamo le schede online del ristorante, così sito, Google e portali riportano le stesse informazioni.',
      },
    ],
    flow: {
      title: 'Come il cliente arriva al vostro tavolo',
      steps: [
        { title: 'Vi trova', text: 'Cerca un piatto, una zona o un\'esigenza come il senza glutine e incontra il vostro ristorante.' },
        { title: 'Legge il menù', text: 'Trova piatti, prezzi e allergeni aggiornati, senza scaricare un PDF.' },
        { title: 'Prenota il tavolo', text: 'Un pulsante in primo piano lo porta al sistema di prenotazione che usate già.' },
        { title: 'Ordina al tavolo', text: 'Con il QR ritrova lo stesso menù del sito, nella lingua che preferisce.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia nel lavoro del ristorante',
      items: [
        'Una modifica dal telefono aggiorna sito e menù insieme.',
        'Cambiare un prezzo sul menù dal QR non richiede ristampe.',
        'I clienti stranieri leggono il menù senza aiuto.',
        'Il sistema di prenotazione dei tavoli resta il vostro.',
      ],
    },
    services: {
      title: 'I servizi di Agria System per la ristorazione',
      items: [
        { service: 'sviluppo-siti-web', text: 'Il sito veloce dal telefono, con menù e prenotazione in primo piano.' },
        { service: 'gestionali-e-software', text: 'Il pannello da cui aggiornate piatti, prezzi e allergeni.' },
        { service: 'seo-geo-aeo', text: 'Il lavoro per farsi trovare per i vostri piatti e per richieste precise, come il senza glutine.' },
        { service: 'chatbot-e-integrazioni-ai', text: 'L\'assistente che risponde su orari, tavolate e richieste particolari.' },
        { service: 'agria-care', text: 'L\'assistenza che mantiene sito e menù attivi, sicuri e aggiornati.' },
      ],
      solutions: [],
    },
    schema: { serviceType: 'Siti e menù digitali per ristoranti', audience: 'Ristoranti, trattorie, osterie e pizzerie' },
    project: 'ristorantino',
    faq: {
      title: 'Domande frequenti dei ristoranti',
      items: [
        {
          q: 'Come funziona un menù digitale dal QR per un ristorante?',
          a: 'Il cliente inquadra il codice al tavolo e apre il menù nel browser, senza scaricare applicazioni. Il codice resta sempre lo stesso anche quando cambiate i piatti, quindi non serve ristamparlo.',
        },
        {
          q: 'Chi aggiorna piatti, prezzi e allergeni?',
          a: 'Li aggiornate voi dal telefono, con un pannello pensato per chi non è pratico di informatica. La modifica compare insieme sul sito e sul menù dal QR. La correttezza delle informazioni sugli allergeni resta responsabilità del ristorante.',
        },
        {
          q: 'In quante lingue può essere il menù?',
          a: 'Può essere nelle lingue dei vostri clienti, che scegliamo insieme all\'inizio del progetto. Il menù del Ristorantino della Carne di Milano, per esempio, si legge in cinque lingue.',
        },
        {
          q: 'Dobbiamo cambiare il sistema di prenotazione dei tavoli?',
          a: 'No. Il sito porta il cliente al sistema che usate già con un pulsante sempre visibile, e voi continuate a gestire i tavoli come oggi.',
        },
        {
          q: 'Quanto costa un sito con menù digitale per un ristorante?',
          a: 'Il costo dipende dal numero di pagine, dalle lingue e dalle funzioni del pannello con cui aggiornate il menù. Dopo la prima telefonata ricevete una proposta scritta con il prezzo, il perimetro e i tempi.',
        },
        {
          q: 'Il menù digitale aiuta a gestire allergeni e piatti senza glutine?',
          a: 'Sì. Ogni piatto può mostrare i suoi allergeni e l\'indicazione senza glutine, e quando cambia una ricetta li aggiornate dal pannello, anche su più piatti insieme. Il cliente li legge prima di ordinare.',
        },
      ],
    },
    posts: ['seo-locale-agroalimentare-google-maps'],
    photo: { src: '/images/settori/ristorazione.jpg', alt: 'Cotoletta con mozzarelle e pomodorini servita al tavolo, con il QR del ristorante sulla tovaglietta' },
  },
];

export const index = {
  meta: {
    title: 'Settori: ospitalità, ristorazione, vino e olio | Agria System',
    description:
      'Siti, e-commerce, gestionali e assistenti AI per hotel, agriturismi, cantine, frantoi e ristoranti, con i problemi che risolvono in ogni settore.',
  },
  updated: '2026-12-26',
  hero: {
    title: ['Strumenti digitali pensati', 'per ospitalità, ristorazione, vino e olio'],
    sub: 'Ogni settore ha le sue stagioni, i suoi canali di vendita e i suoi programmi. Scegliete il vostro per vedere quali problemi affrontiamo e come lavorano i nostri strumenti accanto a quelli che usate già.',
  },
  cardLink: 'Scoprite come lavoriamo',
  answer: {
    q: 'Per quali aziende lavora Agria System?',
    a: 'Agria System lavora con strutture ricettive, ristoranti, cantine e frantoi in tutta Italia. Per ognuno sviluppa siti, e-commerce, gestionali e assistenti AI adatti al modo in cui quel settore vende: prenotazioni dirette per chi ospita, menù e tavoli per chi cucina, visite, ordini e vendita online per chi produce vino e olio.',
  },
};

export const stripLabel = 'Per chi lavoriamo';
export const getSector = (slug) => sectors.find((s) => s.slug === slug);
export const sectorPath = (slug) => `/settori/${slug}`;
// promessa comune citata nelle FAQ dei settori
export const OWNERSHIP = COMMON.proprieta;
