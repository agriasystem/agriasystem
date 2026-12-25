// =====================================================================
//  SERVIZI v2 — testi delle sei pagine servizio e dell'indice /servizi
//  (Prompt 38, punto 7.3; documento docs/rifacimento/fase-a-testi-v1.md,
//  approvato con le correzioni del 19 dicembre 2026).
//  Le frasi che sono promesse contrattuali arrivano da content/v2/terms.js.
//
//  @typedef {Object} Service
//  @property {string} slug        indirizzo: /servizi/<slug>
//  @property {string} key         identificatore breve, usato negli id CTA (servizio-<key>-hero)
//  @property {string} label       nome interno, solo come etichetta in Plex Mono
//  @property {string} title       nome del servizio
//  @property {string} icon        icona (components/v2/Icon.jsx)
//  @property {string} result      riga di risultato (megamenu, tessere)
//  @property {string} goal        valore del modulo (lib/contact/fields.js, SERVICES)
//  @property {string} updated     ultima modifica reale del testo (sitemap)
//  @property {{title:string, description:string}} meta
//  @property {{h1:string, sub:string}} hero
//  @property {{q:string, a:string}} answer   risposta diretta, 40–60 parole
//  @property {{sector:string, text:string}[]} audience
//  @property {{title:string|string[], items:Level[], note?:string, noteLabel?:string, extras?:{label:string, items:string[]}}} levels
//      Level: { label, title, text?, includes?: string[] (elenco puntato), note?: string }
//  @property {{title:string, items:string[]}} [addons]
//  @property {{title:string, items:string[]}} [box]  riquadro di chiarimento
//  @property {{label:string, text:string}} care   riga Agria Care del servizio
//  @property {string|null} project   chiave del progetto collegato (content/v2/projects.js)
//  @property {{text:string, link?:{label:string, href:string}}} [projectNote]
//  @property {{q:string, a:string}[]} faq
//  @property {string} [training]  formazione, dove è prevista (terms.js, FORMAZIONE)
//  @property {{title:string, text:string}} [measure]  sezione «Come misuriamo»
// =====================================================================

import { AI, CARE, COMMON, COMMON_FACTS, ECOMMERCE, FORMAZIONE, SEO, SITI, SOFTWARE } from './terms.js';

const SECTOR = {
  ricettive: 'Per le strutture ricettive',
  vino: 'Nel settore vitivinicolo',
  olio: 'Per i frantoi e le aziende olivicole',
  ristorazione: 'Per la ristorazione',
};

export const LA_MORA_CONCIERGE = 'https://www.lamoraassisi.com/';

// Blocchi comuni a tutte le pagine servizio
export const common = {
  audienceTitle: 'Per chi è',
  addonsTitle: 'Cosa si può aggiungere',
  process: {
    title: ['Come lavoriamo.', 'Prima capiamo, poi proponiamo.'],
    steps: [
      { title: 'Analisi', text: 'Guardiamo come lavorate oggi: strumenti, passaggi fatti a mano, dove si perdono tempo e clienti.' },
      { title: 'Proposta scritta', text: `Ricevete ${COMMON.proposta}, nero su bianco.` },
      { title: 'Sviluppo', text: 'Costruiamo internamente e vi mostriamo il lavoro mentre avanza.' },
      { title: 'Revisioni', text: COMMON.revisioni },
      { title: 'Consegna', text: COMMON.proprieta },
    ],
  },
  facts: { title: 'In ogni progetto', items: COMMON_FACTS },
  careLink: 'Scopri Agria Care',
  projectTitle: 'Il progetto',
  faqTitle: 'Domande frequenti',
  trainingLabel: 'ALLA CONSEGNA',
};

/** @type {Service[]} */
export const services = [
  {
    slug: 'sviluppo-siti-web',
    key: 'siti',
    label: 'DIGITAL PRESENCE',
    title: 'Sviluppo siti web',
    icon: 'web',
    result: 'Un sito che porta richieste e prenotazioni dirette.',
    goal: 'Sviluppo siti web',
    updated: '2026-12-25',
    meta: {
      title: 'Sviluppo siti web per agriturismi, cantine e ristoranti | Agria System',
      description:
        'Landing page, restyling e siti professionali con testi scritti da noi, link o widget verso il vostro sistema di prenotazione, SEO e GEO di base. Dati vostri da subito, codice vostro al saldo.',
    },
    hero: {
      h1: 'Un sito che porta richieste e prenotazioni dirette.',
      sub: 'Lo scriviamo, lo disegniamo e lo sviluppiamo noi, con il link o il widget del sistema di prenotazione che usate già.',
    },
    answer: {
      q: 'Cos\'è lo sviluppo siti web di Agria System?',
      a: 'È la progettazione e lo sviluppo di siti per strutture ricettive, cantine, frantoi e ristoranti: una landing page, il restyling di un sito esistente o un sito professionale in due lingue. I testi li scriviamo noi. Ogni sito ha sitemap, dati strutturati, redirect dal vecchio sito e prestazioni curate da telefono. I dati sono dell\'azienda da subito; il codice passa all\'azienda al saldo.',
    },
    audience: [
      { sector: SECTOR.ricettive, text: 'Il sito porta l\'ospite fino al calendario con prezzi e disponibilità.' },
      { sector: SECTOR.vino, text: 'Racconta la cantina, presenta i vini e fa prenotare le visite.' },
      { sector: SECTOR.olio, text: 'Presenta gli oli e raccoglie le richieste di privati, negozi e ristoranti.' },
      { sector: SECTOR.ristorazione, text: 'Si apre in fretta dal telefono, con menù e prenotazione in primo piano.' },
    ],
    levels: {
      title: 'Tre situazioni, tre modi di partire.',
      items: [
        {
          label: 'LANDING PAGE',
          title: 'Per lanciare un vino, un olio, un evento o un\'offerta di stagione',
          text: 'Una pagina in una lingua, testi nostri, modulo di richiesta o prenotazione, SEO e GEO di base.',
        },
        {
          label: 'RESTYLING COMPLETO',
          title: 'Per chi ha già un sito e vuole rimetterlo a nuovo',
          text: 'Nuova grafica, contenuti riorganizzati, fino a 8 pagine in una lingua, reindirizzamenti per conservare il posizionamento, SEO e GEO di base.',
        },
        {
          label: 'SITO PROFESSIONALE',
          title: 'Per raccontare l\'azienda e ricevere prenotazioni dirette',
          text: 'Contenuti e storytelling nuovi, fino a 8 pagine in due lingue, catalogo fino a 7 schede di vini, oli, prodotti o camere, link o widget verso il sistema di prenotazione che usate già, SEO e GEO di base.',
        },
      ],
      note: 'In tutti: sitemap, dati strutturati, redirect dal vecchio sito, prestazioni da telefono.',
    },
    addons: {
      items: ['Altre lingue', 'Altre pagine', 'Schede di catalogo', 'SEO e GEO avanzati', 'Una landing page, per chi ha già un sito fatto da noi'],
    },
    care: { label: 'AGRIA CARE · FACOLTATIVO', text: SITI.care },
    project: 'la-mora',
    faq: [
      {
        q: 'Quanto tempo serve per un sito nuovo?',
        a: 'Dipende dal livello, dalle lingue e dai collegamenti. I tempi li scriviamo nella proposta, e diventano un impegno.',
      },
      { q: 'Chi scrive i testi?', a: 'Noi, partendo da quello che ci raccontate. Voi li leggete e li approvate.' },
      {
        q: 'Cosa succede al posizionamento del sito vecchio?',
        a: 'Lo conserviamo con i reindirizzamenti: ogni vecchio indirizzo porta alla pagina nuova corrispondente.',
      },
      {
        q: 'Si può collegare al sistema di prenotazione che usiamo?',
        a: 'Sì, nella maggior parte dei casi. Lo verifichiamo durante l\'analisi e lo scriviamo nella proposta.',
      },
      { q: 'Chi gestisce il sito dopo la consegna?', a: SITI.modifiche },
      {
        q: 'Di chi sono il sito e il dominio?',
        a: `Vostri. ${COMMON.dominio} ${COMMON.proprieta}`,
      },
    ],
  },
  {
    slug: 'sviluppo-ecommerce',
    key: 'ecommerce',
    label: 'DIGITAL COMMERCE',
    title: 'Sviluppo e-commerce',
    icon: 'cart',
    result: 'Vendete online, in Italia e all\'estero.',
    goal: 'Sviluppo e-commerce',
    updated: '2026-12-25',
    meta: {
      title: 'Sviluppo e-commerce su Shopify per vino e olio | Agria System',
      description:
        'E-commerce su Shopify per cantine, frantoi e aziende agricole: negozio a nome vostro, testi scritti da noi, spedizioni in Italia e all\'estero, wine club e abbonamenti.',
    },
    hero: {
      h1: 'Vendete online, in Italia e all\'estero.',
      sub: 'Costruiamo il vostro negozio su Shopify, a nome vostro: prodotti, pagamenti, spedizioni e tutto quello che fa tornare i clienti.',
    },
    answer: {
      q: 'Cos\'è lo sviluppo e-commerce di Agria System?',
      a: 'È la costruzione di negozi online su Shopify per cantine, frantoi e aziende che vendono i propri prodotti. Il negozio è intestato all\'azienda. Noi scriviamo i testi dei prodotti e configuriamo pagamenti, spedizioni e mercati. Tre livelli: per iniziare in Italia, per far tornare i clienti, per vendere all\'estero e su più canali.',
    },
    audience: [
      { sector: SECTOR.vino, text: 'Vendita diretta del vino, wine club, abbonamenti e verifica della maggiore età.' },
      { sector: SECTOR.olio, text: 'L\'olio nuovo in vendita nei mesi della campagna, con box e formati diversi.' },
      {
        sector: SECTOR.ricettive,
        text: `I prodotti dell\'azienda in vendita online. ${ECOMMERCE.camere}`,
      },
      { sector: SECTOR.ristorazione, text: 'Per chi vuole vendere i propri prodotti anche fuori dalla sala.' },
    ],
    levels: {
      title: 'Tre situazioni, tutte su Shopify, con il negozio a nome vostro.',
      items: [
        {
          label: 'SHOP BASIC',
          title: 'Per chi inizia a vendere online in Italia',
          text: 'Vetrina di 3 pagine in una lingua, fino a 20 prodotti con testi scritti da noi, pagamenti, spedizioni in Italia, verifica della maggiore età.',
        },
        {
          label: 'SHOP ESSENTIAL',
          title: 'Per chi vende già e vuole far tornare i clienti',
          text: 'Fino a 6 pagine in due lingue, fino a 40 prodotti, varianti e box regalo, recupero dei carrelli abbandonati, newsletter, recensioni, coupon.',
        },
        {
          label: 'SHOP COMPLETE',
          title: 'Per chi vende all\'estero e su più canali',
          text: 'Fino a 60 prodotti, mercati e valute UE, spedizioni all\'estero, wine club e abbonamenti, Google Shopping e misura delle conversioni.',
        },
      ],
    },
    addons: {
      items: [
        'Altri prodotti',
        'Altre lingue',
        'Altre pagine',
        'Esperienze prenotabili: degustazioni, visite, corsi',
        'Listino riservato per ristoranti, enoteche e negozi',
        'Migrazione da un altro negozio',
        'SEO e GEO avanzati',
      ],
    },
    box: {
      title: 'Chi fa cosa',
      items: [
        'Mercati, valute e spedizioni li configuriamo noi.',
        'Accise e dogane restano al vostro commercialista.',
        ECOMMERCE.camere,
      ],
    },
    training: FORMAZIONE,
    care: { label: 'AGRIA CARE · FACOLTATIVO', text: ECOMMERCE.care },
    project: null,
    faq: [
      {
        q: 'Perché Shopify?',
        a: 'Perché regge pagamenti, spedizioni, mercati esteri e abbonamenti senza che dobbiate occuparvi dei server. Il negozio è intestato a voi.',
      },
      { q: 'Di chi sono il negozio e i clienti?', a: `Vostri. ${ECOMMERCE.intestazione}` },
      {
        q: 'Possiamo vendere vino all\'estero?',
        a: 'Sì. Configuriamo noi mercati, valute e spedizioni. Accise e dogane restano al vostro commercialista.',
      },
      {
        q: 'Abbiamo già un negozio su un\'altra piattaforma: si può spostare?',
        a: 'Possiamo migrarlo, con i reindirizzamenti per conservare il posizionamento. Cosa si trasferisce lo scriviamo nella proposta.',
      },
      {
        q: 'Ristoranti e negozi possono ordinare con i loro prezzi?',
        a: 'Sì, con il listino riservato, che si aggiunge al negozio.',
      },
      { q: 'Chi scrive le schede dei prodotti?', a: 'Noi, partendo dalle vostre schede tecniche e da quello che ci raccontate.' },
    ],
  },
  {
    slug: 'chatbot-e-integrazioni-ai',
    key: 'ai',
    label: 'DIGITAL AUTOMATION',
    title: 'Chatbot e integrazioni AI',
    icon: 'chat',
    result: 'Risposte ai clienti a ogni ora, dati che passano da soli.',
    goal: 'Chatbot e integrazioni AI',
    updated: '2026-12-25',
    meta: {
      title: 'Chatbot e assistenti AI per hotel, agriturismi e cantine | Agria System',
      description:
        'Chatbot e assistenti AI che rispondono ai clienti su sito e WhatsApp, automazioni e integrazioni tra sito, gestionale, pagamenti ed email. Voi confermate con un clic.',
    },
    hero: {
      h1: 'Risposte ai clienti a ogni ora. Dati che passano da soli.',
      sub: 'Un assistente AI che conosce la vostra azienda e automazioni che collegano sito, gestionale, pagamenti ed email. L\'assistente prepara tutto, voi confermate con un clic.',
    },
    answer: {
      q: 'Cos\'è un chatbot AI per una struttura ricettiva, una cantina o un ristorante?',
      a: 'È un assistente che risponde ai clienti sul sito o su WhatsApp, a ogni ora e in più lingue, usando le informazioni della vostra azienda. Quando serve, passa la conversazione a una persona. Agria System lo costruisce, lo prova su 30 domande vere dei vostri clienti prima della consegna e lo collega agli strumenti che usate già.',
    },
    audience: [
      { sector: SECTOR.ricettive, text: 'Risponde a orari, animali, colazione e parcheggio, e prepara le richieste di soggiorno.' },
      { sector: SECTOR.vino, text: 'Risponde su vini, visite e spedizioni, e prepara le prenotazioni delle degustazioni.' },
      { sector: SECTOR.olio, text: 'Risponde su formati, prezzi e spedizioni, e raccoglie gli ordini.' },
      { sector: SECTOR.ristorazione, text: 'Risponde su orari, allergeni e tavolate.' },
    ],
    levels: {
      title: 'Tre situazioni, dalla regola fissa all\'agente.',
      items: [
        {
          label: 'AUTOMATION BASIC',
          title: 'Per togliere di mezzo i passaggi ripetitivi',
          text: 'Arriva una prenotazione, il contatto entra nel CRM, parte l\'email. Regole fisse, registro delle operazioni, fino a 2 workflow e 2 sistemi collegati.',
        },
        {
          label: 'AI ESSENTIAL',
          title: 'Per rispondere subito a chi vi scrive',
          text: `Un assistente AI che conosce la vostra azienda e risponde sul sito o su WhatsApp, passa a una persona quando serve, ha un tetto di spesa. Un canale, sito oppure WhatsApp, base di conoscenza fino a 15 documenti. ${AI.prova}`,
        },
        {
          label: 'AI COMPLETE',
          title: 'Per far eseguire i passaggi, oltre a rispondere',
          text: 'Agenti che controllano il calendario, aggiornano il CRM e preparano il preventivo, solo con azioni autorizzate, mentre voi confermate. Fino a 2 agenti, 6 workflow, 5 sistemi collegati e 2 canali.',
        },
      ],
    },
    addons: {
      items: [
        'Altri workflow',
        'Altri sistemi collegati',
        'Altri canali: WhatsApp, Instagram, email',
        'Altre lingue',
        'Una base di conoscenza più ampia',
        'La verifica preliminare che i vostri sistemi si possano collegare',
      ],
    },
    box: { title: 'Consumi a nome vostro', items: [AI.consumi, AI.tetto] },
    care: { label: 'AGRIA CARE · OBBLIGATORIO CON ASSISTENTI E AGENTI', text: AI.care },
    project: 'la-mora',
    projectNote: {
      text: 'Il concierge AI del sito risponde agli ospiti.',
      link: { label: 'Provate il concierge di La Mora', href: LA_MORA_CONCIERGE },
    },
    faq: [
      {
        q: 'L\'assistente risponde da solo o decide una persona?',
        a: 'Risponde da solo alle domande. Per prenotazioni, ordini e preventivi prepara tutto e voi confermate con un clic.',
      },
      {
        q: 'Cosa succede se l\'assistente non sa rispondere?',
        a: 'Lo dice e passa la conversazione a una persona, con il riassunto di quello che è stato chiesto.',
      },
      { q: 'Quanto costano i consumi dell\'AI?', a: `${AI.consumi} ${AI.tetto}` },
      {
        q: 'Si può collegare al gestionale che usiamo?',
        a: 'Lavoriamo sopra il gestionale e il channel manager che usate già. Con la verifica preliminare controlliamo cosa si può collegare prima di partire.',
      },
      { q: 'Su quali canali risponde l\'assistente?', a: 'Sul sito e su WhatsApp. Si possono aggiungere Instagram e l\'email.' },
      { q: 'Perché Agria Care è obbligatorio per gli assistenti AI?', a: AI.carePerche },
    ],
  },
  {
    slug: 'gestionali-e-software',
    key: 'software',
    label: 'DIGITAL SOFTWARE',
    title: 'Gestionali e software',
    icon: 'software',
    result: 'Il lavoro che oggi fate su Excel, in un unico strumento.',
    goal: 'Gestionali e software',
    updated: '2026-12-25',
    meta: {
      title: 'Gestionali e software per cantine, frantoi e agriturismi | Agria System',
      description:
        'Gestionali e software per il lavoro che oggi fate su Excel: conferimenti, degustazioni, listini riservati, CRM. Il gestionale fiscale resta quello che usate già.',
    },
    hero: {
      h1: 'Il lavoro che oggi fate su Excel, in un unico strumento.',
      sub: 'Il gestionale fiscale resta quello che usate. Noi costruiamo lo strumento per il lavoro che oggi fate su Excel o su un quaderno.',
    },
    answer: {
      q: 'Cosa sono i gestionali e i software di Agria System?',
      a: 'Sono strumenti costruiti sui processi della vostra azienda: il registro dei conferimenti, le degustazioni con gruppi e caparre, il listino riservato per i ristoranti. Hanno elenchi, schede, documenti PDF, export Excel, utenti e permessi. Si parte sempre da un\'analisi dei processi. Fatture elettroniche e registro SIAN restano sul gestionale fiscale che usate già.',
    },
    audience: [
      { sector: SECTOR.vino, text: 'Ordini, conferimenti e degustazioni con gruppi e caparre.' },
      { sector: SECTOR.olio, text: 'Prenotazioni della molitura, conferimenti e ordini di negozi e ristoranti.' },
      { sector: SECTOR.ricettive, text: 'Extra, esperienze e fornitori, accanto al channel manager che usate già.' },
      { sector: SECTOR.ristorazione, text: 'Il pannello da cui aggiornate menù, allergeni e piatti esauriti.' },
    ],
    levels: {
      title: ['Quattro situazioni.', 'Si parte sempre dall\'analisi.'],
      items: [
        {
          label: 'ANALISI DEI PROCESSI',
          title: 'Per capire cosa conviene costruire',
          text: 'La mappa del lavoro di oggi e il perimetro scritto. Si parte sempre da qui.',
        },
        {
          label: 'SOFTWARE ESSENTIAL',
          title: 'Per un processo che oggi fate a mano',
          text: 'Registro dei conferimenti, degustazioni con gruppi e caparre, listino riservato. Elenco e scheda, documenti PDF, export Excel, utenti e permessi.',
        },
        {
          label: 'SOFTWARE COMPLETE',
          title: 'Per due o tre processi che devono parlarsi',
          text: 'Ruoli e permessi, report, un collegamento con un sistema che usate già.',
        },
        {
          label: 'SOFTWARE CUSTOM',
          title: 'Per più reparti sullo stesso sistema',
          text: 'Perimetro definito nella proposta, dopo l\'analisi.',
        },
      ],
      // la configurazione di un CRM non è un pacchetto: servizio aggiuntivo
      noteLabel: 'SERVIZIO AGGIUNTIVO',
      note: 'Se usate già un CRM, possiamo configurarlo: proprietà, pipeline, viste, importazione dei contatti e due automazioni.',
    },
    addons: {
      items: ['Altri processi', 'Altri ruoli e permessi', 'Altri report', 'Altri collegamenti con i sistemi che usate già'],
    },
    box: {
      title: 'Cosa resta dov\'è',
      items: [
        'Fatture elettroniche verso lo SDI e registro SIAN restano sul gestionale fiscale che usate già.',
        'Il nostro software prepara i dati di un ordine; il documento fiscale lo emette il vostro gestionale.',
      ],
    },
    training: FORMAZIONE,
    care: { label: 'AGRIA CARE · OBBLIGATORIO DALLA PUBBLICAZIONE', text: SOFTWARE.care },
    project: 'ristorantino',
    projectNote: { text: 'Il pannello da cui il titolare aggiorna menù e allergeni dal telefono.' },
    faq: [
      {
        q: 'Dobbiamo cambiare gestionale fiscale?',
        a: 'No. Fatture elettroniche e registro SIAN restano dove sono. Noi costruiamo lo strumento per il lavoro che oggi fate su Excel o su carta.',
      },
      {
        q: 'Quanto tempo serve per avere il software?',
        a: 'Dipende da quanti processi copre. L\'analisi dei processi serve a scriverlo: perimetro e tempi sono nella proposta.',
      },
      { q: 'Possiamo esportare i nostri dati?', a: `Sì. ${SOFTWARE.export}` },
      { q: 'Chi può entrare nel software e cosa può vedere?', a: 'Ogni persona ha il suo accesso, con i permessi che decidete voi.' },
      {
        q: 'Il software si collega a quello che usiamo già?',
        a: 'Dal livello Complete è compreso un collegamento con un sistema che usate già. Altri collegamenti si aggiungono.',
      },
      { q: 'Perché Agria Care è obbligatorio per il software?', a: SOFTWARE.carePerche },
    ],
  },
  {
    slug: 'seo-geo-aeo',
    key: 'seo',
    label: 'DIGITAL VISIBILITY',
    title: 'SEO, GEO e AEO',
    icon: 'search',
    result: 'Fatevi trovare su Google e sulle IA.',
    goal: 'SEO, GEO e AEO',
    updated: '2026-12-25',
    meta: {
      title: 'SEO, GEO e AEO: farsi trovare su Google e ChatGPT | Agria System',
      description:
        'SEO tecnica, contenuti che rispondono alle domande dei clienti, dati per le IA e schede allineate. Per farsi trovare su Google, ChatGPT, Gemini e Perplexity.',
    },
    hero: {
      h1: 'Fatevi trovare su Google e su ChatGPT.',
      sub: 'Lavoriamo su tutto quello che decide se Google e le IA vi trovano e vi citano. I risultati li misuriamo con voi, mese per mese.',
    },
    answer: {
      q: 'Cosa sono SEO, GEO e AEO?',
      a: 'La SEO fa trovare il vostro sito su Google. La GEO e la AEO lo rendono chiaro alle IA, come ChatGPT, Gemini, Perplexity e le risposte AI di Google, che così possono capirvi e citarvi. Agria System lavora su velocità, indicizzazione, dati strutturati, contenuti in forma di domanda e risposta e schede allineate, e misura i risultati nel tempo.',
    },
    audience: [
      { sector: SECTOR.ricettive, text: 'Chi vi cerca chiede "dove dormire vicino a" prima ancora di aprire un portale.' },
      { sector: SECTOR.vino, text: 'Chi organizza una degustazione parte da una domanda, non da una ricerca.' },
      { sector: SECTOR.olio, text: 'L\'olio nuovo si cerca per stagione, e la stagione dura poche settimane.' },
      { sector: SECTOR.ristorazione, text: 'La scelta del locale si decide in pochi minuti, spesso dal telefono.' },
    ],
    levels: {
      title: 'Si parte sempre da un\'analisi.',
      items: [
        {
          label: 'ANALISI DI VISIBILITÀ',
          title: 'Per chi vuole sapere a che punto è prima di spendere.',
          includes: [
            'Dove compare oggi il vostro nome quando qualcuno fa le domande dei vostri clienti',
            'Lo stato tecnico del sito: velocità da telefono, struttura, lingue',
            'Lo stato delle vostre schede e dei portali del settore',
            'Cosa si può fare sulla piattaforma che usate, e cosa no',
            'Il nostro consiglio: quale livello, oppure rifare il sito',
          ],
          note: 'Il costo dell\'analisi si scala dal lavoro, se decidete di procedere.',
        },
        {
          label: 'VISIBILITY BASIC',
          title: 'Per chi ha un sito ma non compare quando i clienti chiedono.',
          includes: [
            'Il sito sistemato dove conta: velocità da telefono, struttura, indirizzi, titoli e descrizioni',
            'Le informazioni dell\'azienda scritte in un formato che le IA leggono senza sbagliare',
            'Un file che spiega agli assistenti AI chi siete e cosa fate',
            'Le vostre schede allineate: stesso nome, stesso indirizzo, stessi orari, stesse categorie ovunque',
            'Le pagine principali riscritte come domanda e risposta, con la risposta diretta in cima',
            'La prima misura: venti domande vere poste agli assistenti AI e a Google',
          ],
        },
        {
          label: 'VISIBILITY ESSENTIAL',
          title: 'Per chi vuole rispondere alle domande dei clienti prima che le facciano a qualcun altro.',
          includes: [
            'Tutto il livello Basic',
            'Le domande vere dei vostri clienti trasformate in risposte pubblicate sul sito',
            'Due pagine nuove sui temi che portano richieste',
            'Due articoli di stagione, più il calendario di dodici mesi del vostro settore',
            'Una seconda lingua sulle pagine principali e sulle risposte',
            'Un\'ora insieme in videochiamata per leggere i risultati',
          ],
          note: FORMAZIONE,
        },
        {
          label: 'VISIBILITY COMPLETE',
          title: 'Per chi vuole esserci anche fuori dal proprio sito.',
          includes: [
            'Tutto il livello Essential',
            'La vostra presenza sui portali e sulle guide del settore e del territorio',
            'I profili che avete già, controllati e resi coerenti fra loro',
            'Due articoli di stagione in più',
            'La misura allargata: trenta domande e il confronto con due concorrenti',
            'Un\'ora insieme in videochiamata per leggere i risultati',
          ],
          note: FORMAZIONE,
        },
      ],
      extras: {
        label: 'Si può aggiungere',
        items: [
          'una lingua in più',
          'una pagina o un articolo in più',
          'cinque risposte in più',
          'una scheda o un portale in più',
          'un concorrente in più nel confronto',
        ],
      },
    },
    workOn: {
      title: 'Su cosa lavoriamo',
      items: [
        { icon: 'code', title: 'SEO tecnica', text: 'Velocità, indicizzazione, redirect, dati strutturati.' },
        {
          icon: 'chat',
          title: 'Contenuti che rispondono',
          text: 'Blocchi domanda-risposta, FAQ e articoli sul territorio, scritti sulle domande vere dei vostri clienti.',
        },
        { icon: 'doc', title: 'File e dati per le IA', text: 'llms.txt e schema.org completo, perché le IA leggano chi siete e cosa fate.' },
        { icon: 'globe', title: 'Schede allineate', text: 'Google, Apple, Bing e TripAdvisor con le stesse informazioni.' },
        { icon: 'target', title: 'Misura nel tempo', text: 'Guardiamo insieme i dati, mese per mese.' },
      ],
    },
    measure: {
      title: 'Come misuriamo',
      text: 'Ogni mese poniamo agli assistenti AI e a Google le domande vere dei vostri clienti e annotiamo se comparite, in che posizione e con quale fonte. Agli strumenti gratuiti dei motori di ricerca si aggiunge il quadro di quante persone vi trovano e come. Nessuno può garantire una posizione su Google o una citazione in una risposta AI: noi garantiamo il lavoro consegnato e una misura onesta, mese per mese.',
    },
    cases: {
      title: 'Tre casi, tre risposte',
      items: [
        {
          title: 'Il sito l\'abbiamo fatto noi.',
          text: 'I siti e i negozi che costruiamo nascono già con le fondamenta a posto: struttura, indirizzi, informazioni leggibili dalle IA e velocità da telefono. Questo servizio serve per andare oltre.',
        },
        {
          title: 'Il sito l\'ha fatto qualcun altro.',
          text: 'Si parte sempre dall\'analisi: senza sapere cosa permette la piattaforma che usate, qualsiasi preventivo sarebbe un\'ipotesi.',
        },
        {
          title: 'Il sito non si può toccare o è troppo vecchio.',
          text: 'Ve lo diciamo durante l\'analisi e vi proponiamo di rifarlo: spendere sulla visibilità di un sito chiuso sarebbe buttare i vostri soldi.',
          link: { label: 'Sviluppo siti web', href: '/servizi/sviluppo-siti-web' },
        },
      ],
    },
    care: { label: 'AGRIA CARE', text: SEO.care },
    project: 'la-mora',
    projectNote: {
      title: 'Contenuti fatti per Google e per le IA.',
      text: 'Per La Mora abbiamo lavorato su dati strutturati, llms.txt, articoli sul territorio e recensioni Google e TripAdvisor mostrate sul sito, in quattro lingue.',
      // la striscia "In breve" del progetto compare solo qui e nella pagina progetto
      showFacts: true,
    },
    faq: [
      {
        q: 'Potete garantire la prima posizione su Google?',
        a: 'La posizione la decide Google, e cambia nel tempo. Noi lavoriamo su tutto quello che decide se Google e le IA vi trovano e vi citano, e misuriamo i risultati con voi, mese per mese.',
      },
      {
        q: 'Che differenza c\'è tra SEO, GEO e AEO?',
        a: 'La SEO riguarda i risultati di Google. La GEO e la AEO riguardano le risposte delle IA: perché vi citino, devono poter leggere con chiarezza chi siete, cosa fate e per chi.',
      },
      {
        q: 'Cos\'è il file llms.txt?',
        a: 'È un file di testo che spiega alle IA chi siete, cosa fate e dove trovare le pagine principali del vostro sito.',
      },
      {
        q: 'Funziona anche se il sito non l\'avete fatto voi?',
        a: 'Sì, ed è il caso più frequente. Si parte dall\'analisi, che ci dice cosa permette la vostra piattaforma. Da lì sappiamo cosa si può fare e cosa conviene fare.',
      },
      {
        q: 'Quanto tempo ci vuole per vedere qualcosa?',
        a: 'Le prime differenze si vedono nel giro di qualche settimana sulle schede e sulle risposte delle IA, più lentamente su Google. Per questo misuriamo ogni mese: così vedete il movimento, non una promessa.',
      },
      {
        q: 'Mi garantite che comparirò su ChatGPT?',
        a: 'No, e nessuno può farlo onestamente. Quello che facciamo è mettere le vostre informazioni nella forma che quegli assistenti leggono e citano più volentieri, e misurare ogni mese se succede.',
      },
      {
        q: 'Devo darvi le password del mio sito?',
        a: 'No. Ci create un utente con i permessi minimi, intestato a noi. Facciamo un backup completo prima di toccare qualsiasi cosa, e le password restano vostre.',
      },
      {
        q: 'Se ho già un sito fatto da voi, questo servizio mi serve?',
        a: 'Le fondamenta le avete già. Vi serve se volete le risposte alle domande dei clienti, i contenuti di stagione e la presenza sui portali del settore: è il livello Essential o il Complete.',
      },
      {
        q: 'E se il mio sito non si può toccare?',
        a: 'Succede con i siti costruiti dentro portali e gestionali chiusi. Si lavora su quello che resta: schede, portali e contenuti fuori dal sito. Ve lo diciamo durante l\'analisi, prima che spendiate.',
      },
    ],
  },
];

// Agria Care: pagina con forma propria (piani al posto dei livelli)
export const care = {
  slug: 'agria-care',
  key: 'care',
  label: 'AGRIA CARE',
  title: 'Agria Care',
  menuTitle: 'Assistenza e manutenzione',
  icon: 'care',
  result: 'Il sistema resta acceso, sicuro e aggiornato.',
  goal: 'Agria Care',
  updated: '2026-12-25',
  meta: {
    title: 'Agria Care: assistenza e manutenzione di siti e software | Agria System',
    description:
      'Hosting, backup, aggiornamenti di sicurezza, correzione dei difetti e ore per le vostre richieste. Un piano di assistenza per siti, e-commerce, assistenti AI e software.',
  },
  hero: {
    h1: 'Il vostro sistema resta acceso, sicuro e aggiornato.',
    sub: 'Quando serve una modifica, sapete chi chiamare.',
  },
  answer: {
    q: 'Cos\'è Agria Care?',
    a: 'È il piano di assistenza e manutenzione di Agria System per siti, e-commerce, automazioni, assistenti AI e software. Comprende hosting dove serve, controlli, aggiornamenti di sicurezza e correzione dei difetti. Nei livelli che le prevedono ci sono ore ogni mese per le vostre richieste. ' + CARE.obbligo,
  },
  plans: {
    title: 'Un piano per ogni servizio.',
    items: [
      { name: 'Siti', icon: 'web', levels: ['BASE', 'PLUS'], text: SITI.careTable, duty: SITI.careObbligo, required: false },
      { name: 'E-commerce', icon: 'cart', levels: ['BASE', 'PLUS'], text: ECOMMERCE.careTable, duty: ECOMMERCE.careObbligo, required: false },
      { name: 'Automazioni e AI', icon: 'chat', levels: ['BASE', 'PLUS', 'ULTRA'], text: AI.careTable, duty: AI.careObbligo, required: true },
      {
        name: 'Gestionali e software',
        icon: 'software',
        levels: ['LIGHT', 'BASE', 'PLUS'],
        text: SOFTWARE.careTable,
        duty: SOFTWARE.careObbligo,
        required: true,
      },
      { name: 'Visibilità', icon: 'search', levels: ['BASE', 'PLUS'], text: SEO.careTable, duty: SEO.careObbligo, required: false },
    ],
  },
  all: { title: 'Cosa vale per tutti i piani', items: [CARE.ore, CARE.difetti, CARE.disdetta] },
  how: {
    title: 'Come funziona',
    steps: [
      { title: 'Ci scrivete', text: 'Una richiesta, una modifica, un dubbio.' },
      { title: 'Vi risponde chi ha costruito il sistema', text: 'Lo conosce già, e sa dove mettere le mani.' },
      { title: 'Interveniamo', text: 'E vi diciamo cosa abbiamo fatto.' },
    ],
  },
  faq: [
    { q: 'Agria Care è obbligatorio?', a: CARE.obbligo },
    { q: 'Cosa succede se disdiciamo Agria Care?', a: CARE.disdetta },
    { q: 'Cosa succede alle ore non usate?', a: CARE.oreNonUsate },
    { q: 'Potete seguire un sito fatto da altri?', a: CARE.sitiDiAltri },
    { q: 'Entro quanto rispondete a una richiesta?', a: CARE.tempi },
  ],
};

// Indice /servizi
export const index = {
  meta: {
    title: 'Servizi: siti, e-commerce, chatbot AI e gestionali | Agria System',
    description:
      'Sviluppo siti web, e-commerce, chatbot e integrazioni AI, gestionali e software, SEO, GEO e AEO, assistenza. Per strutture ricettive, cantine, frantoi e ristoranti.',
  },
  updated: '2026-12-25',
  hero: {
    title: ['Servizi e soluzioni.', 'Dal sito al gestionale, collegati.'],
    sub: 'Sei servizi che funzionano da soli e insieme. Partite da quello che vi serve oggi.',
  },
  servicesLabel: 'SERVIZI',
  solutions: { label: 'SOLUZIONI', title: ['Partite dall\'obiettivo.', 'Ai servizi pensiamo noi.'] },
  faq: [
    {
      q: 'Da dove conviene partire?',
      a: 'Dall\'analisi. Guardiamo come lavorate oggi e vi diciamo quale pezzo porta più risultato per primo.',
    },
    { q: 'Dobbiamo cambiare gestionale?', a: 'No. Lavoriamo sopra il gestionale e il channel manager che usate già.' },
    { q: 'Di chi sono codice e dati?', a: `Vostri. ${COMMON.proprieta} ${COMMON.dominio}` },
    {
      q: 'Lavorate anche su siti fatti da altri?',
      a: 'Sì, dopo un\'analisi iniziale. Se il sito si può migliorare con profitto, lavoriamo su quello.',
    },
  ],
};

// Tutte le voci (servizi + Care) per menu, tessere e modulo
export const allServices = [...services, care];
export const getService = (slug) => allServices.find((s) => s.slug === slug);
export const servicePath = (slug) => `/servizi/${slug}`;
