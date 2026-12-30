// =====================================================================
//  GUIDE v2 — tre pagine che rispondono alle domande di chi sta decidendo:
//  che cosa si può collegare (/integrazioni), da che cosa dipendono costo e
//  tempi (/costi-e-tempi) e come seguiamo un lavoro grande o più lavori insieme
//  (/progetti-complessi). Modello: components/v2/GuidePage.jsx.
//
//  Regole: nessun prezzo e nessuna durata in giorni (li scrive la proposta),
//  nessun nome di gestionale o di portale. Software di terzi nominati: solo
//  Shopify, Stripe e WhatsApp Business. Del channel manager si dice che resta
//  quello della struttura. Ogni limite è scritto accanto a ciò che si può fare.
//  Le promesse contrattuali arrivano da content/v2/terms.js.
//
//  @typedef {Object} Guide
//  @property {string} slug
//  @property {string} key          usata negli id dei bottoni
//  @property {string} crumb
//  @property {string} updated
//  @property {{title:string, description:string}} meta
//  @property {{label:string, h1:string, sub:string}} hero
//  @property {{q:string, a:string}} answer      risposta diretta, 40–60 parole
//  @property {{title:string|string[], text:string, columns:string[], rows:{icon:string, name:string, line:string, cells:(string|string[])[], href?:{label:string, href:string}}[]}} table
//  @property {{title:string|string[], steps:{title:string, text:string}[]}} steps
//  @property {{title:string, items:string[]}} box
//  @property {{q:string, a:string}[]} faq
//  @property {boolean} [projects]   mostra le schede dei progetti prima delle domande
// =====================================================================

import { prices } from './prices.js';
import { AI, CARE, COMMON, FORMAZIONE } from './terms.js';

/** @type {Guide[]} */
export const guides = [
  {
    slug: 'integrazioni',
    key: 'integrazioni',
    crumb: 'Integrazioni',
    menu: 'Integrazioni e compatibilità',
    updated: '2026-12-27',
    meta: {
      title: 'Integrazioni: gestionale, PMS, WhatsApp | Agria System',
      description:
        'Che cosa si può collegare tra sito, gestionale, sistema di prenotazione, Shopify, Stripe e WhatsApp Business, che cosa serve per farlo e dove sono i limiti.',
    },
    hero: {
      label: 'PRIMA DI DECIDERE',
      h1: 'Che cosa si può collegare al vostro sito, e che cosa no',
      sub: 'Per ogni strumento trovate come avviene il collegamento, che cosa vi chiediamo e dove si ferma. Così sapete che cosa aspettarvi prima ancora di parlarne.',
    },
    answer: {
      q: 'Con quali strumenti lavora Agria System?',
      a: 'Agria System costruisce gli e-commerce su Shopify, incassa online con Stripe e usa WhatsApp Business per i messaggi. Il sistema di prenotazione si apre dal sito con un link o un widget. Gestionali, CRM e altri programmi si collegano quando mettono a disposizione API documentate, e lo verifichiamo prima di mandarvi la proposta.',
    },
    table: {
      title: ['Strumento per strumento,', 'con i limiti scritti accanto'],
      text: 'Un collegamento dipende sempre da due parti: la nostra e quella del programma che usate. Qui le trovate entrambe.',
      columns: ['Come si collega', 'Che cosa serve da voi', 'Dove si ferma'],
      rows: [
        {
          icon: 'bed',
          name: 'Sistema di prenotazione e PMS',
          line: 'Per camere, appartamenti e ville',
          cells: [
            'Il sito apre il vostro calendario con un link o con un widget dentro la pagina.',
            'Il codice del widget o l\'indirizzo del calendario, che vi dà il fornitore del sistema.',
            'Prezzi, disponibilità e channel manager restano dove sono. Non sincronizziamo i portali e non sostituiamo il vostro PMS.',
          ],
          href: { label: 'Aumentare le prenotazioni dirette', href: '/soluzioni/prenotazioni-dirette' },
        },
        {
          icon: 'database',
          name: 'Gestionale e contabilità',
          line: 'Per magazzino, ordini e fatture',
          cells: [
            'Attraverso le API del programma, quando esistono e sono documentate. In alternativa con esportazioni in Excel.',
            'Il nome del programma, la versione e un contatto dell\'assistenza che lo segue.',
            'Senza API un collegamento automatico non è possibile, e ve lo scriviamo prima di iniziare. Fatture e registro SIAN restano sul gestionale fiscale.',
          ],
          href: { label: 'Collegare il sito al gestionale', href: '/soluzioni/collegare-gestionale-e-sito' },
        },
        {
          icon: 'cart',
          name: 'Shopify',
          line: 'Per vendere vino, olio e prodotti',
          cells: [
            'È la piattaforma su cui costruiamo i negozi. Prodotti, clienti e ordini stanno in un unico pannello.',
            'Un account intestato alla vostra azienda, che apriamo insieme.',
            'Il piano mensile e le commissioni sui pagamenti li pagate direttamente a Shopify. Le camere restano sul sistema di prenotazione.',
          ],
          href: { label: 'Sviluppo e-commerce', href: '/servizi/sviluppo-ecommerce' },
        },
        {
          icon: 'card',
          name: 'Stripe',
          line: 'Per caparre, saldi e acconti',
          cells: [
            'Il sito o il gestionale che sviluppiamo apre una pagina di pagamento e registra l\'esito.',
            'Un conto Stripe a nome della vostra azienda, con i documenti che Stripe richiede.',
            'Le commissioni sono quelle di Stripe. Gli incassi vanno sul vostro conto, e noi non tocchiamo mai il denaro.',
          ],
        },
        {
          icon: 'message',
          name: 'WhatsApp Business',
          line: 'Per rispondere ai clienti',
          cells: [
            'Un assistente AI risponde al vostro numero, raccoglie la richiesta e la passa a chi deve confermare.',
            'Un numero dell\'azienda e la verifica richiesta da Meta, che seguiamo insieme a voi.',
            `Alcuni numeri richiedono un passaggio in più, da verificare prima. ${AI.consumi}`,
          ],
          href: { label: 'Chatbot per WhatsApp', href: '/servizi/chatbot-e-integrazioni-ai/chatbot-whatsapp' },
        },
        {
          icon: 'users',
          name: 'CRM, email e moduli',
          line: 'Per non perdere un contatto',
          cells: [
            'Le richieste del sito entrano nel CRM, il responsabile riceve un avviso e al cliente arriva la conferma.',
            'L\'accesso al CRM che usate. Se non ne avete uno, possiamo svilupparlo.',
            'I dati già presenti si importano dopo averli esaminati, perché elenchi vecchi o doppi vanno prima ripuliti.',
          ],
          href: { label: 'Sviluppo CRM', href: '/servizi/gestionali-e-software/sviluppo-crm' },
        },
      ],
    },
    steps: {
      title: ['Come verifichiamo un collegamento', 'prima di prometterlo'],
      steps: [
        { title: 'Ci dite che cosa usate', text: 'Bastano i nomi dei programmi e chi li segue. Non vi chiediamo password.' },
        { title: 'Leggiamo la documentazione', text: 'Controlliamo quali dati il programma permette di leggere e di scrivere, e a quali condizioni.' },
        { title: 'Ricevete l\'esito scritto', text: 'Nella proposta trovate che cosa si collega, che cosa resta manuale e che cosa non conviene fare.' },
        { title: 'Colleghiamo e controlliamo', text: 'Ogni operazione lascia una traccia, così un passaggio non riuscito si vede e si può ripetere.' },
      ],
    },
    box: {
      title: 'Che cosa resta sempre vostro',
      items: ['Gli account di Shopify, Stripe e WhatsApp Business, intestati alla vostra azienda', 'I dati, da subito, e il codice, al saldo', 'Il dominio e i servizi a canone', 'La scelta di cambiare programma in futuro'],
    },
    faq: [
      {
        q: 'Potete collegare il nostro PMS o il nostro channel manager?',
        a: 'Il sito apre il calendario del vostro sistema di prenotazione con un link o un widget, e l\'ospite prenota lì. Il channel manager continua a fare il suo lavoro con i portali. Un collegamento più profondo si valuta solo se il fornitore del programma mette a disposizione API documentate.',
      },
      {
        q: 'Come facciamo a sapere se il nostro gestionale ha le API?',
        a: 'Potete chiederlo all\'assistenza del programma, con una domanda sola: se esiste una documentazione delle API e se è compresa nel vostro contratto. Se preferite, dopo la prima telefonata lo verifichiamo noi e vi scriviamo la risposta.',
      },
      {
        q: 'Che cosa succede se un programma esterno cambia?',
        a: 'Un collegamento può smettere di funzionare quando il fornitore aggiorna il suo sistema. Con Agria Care lo controlliamo e lo aggiorniamo noi. Senza Agria Care interveniamo su richiesta.',
      },
      {
        q: 'Dobbiamo cambiare gli strumenti che usiamo?',
        a: 'Quasi mai. Partiamo da quelli che avete e aggiungiamo ciò che manca. Se un programma vi costa più lavoro di quanto ne toglie ve lo diciamo, e la decisione resta vostra.',
      },
    ],
  },
  {
    slug: 'costi-e-tempi',
    key: 'costi',
    crumb: 'Costi e tempi',
    menu: 'Costi, tempi e perimetro',
    updated: '2026-12-27',
    meta: {
      title: 'Quanto costa un sito o un gestionale | Agria System',
      description:
        `Siti da ${prices.landing}, e-commerce da ${prices.shop}, automazioni da ${prices.automazione}, software da ${prices.software}: che cosa è compreso, che cosa fa salire il prezzo e in quanto tempo.`,
    },
    hero: {
      label: 'PRIMA DI DECIDERE',
      h1: 'Quanto costa un sito, un e-commerce o un gestionale, e quanto tempo serve',
      sub: 'Qui trovate la cifra da cui parte ogni servizio e che cosa la fa salire, così potete confrontare i preventivi e capire che cosa state pagando.',
    },
    answer: {
      q: 'Quanto costa un progetto digitale e da che cosa dipende?',
      a: `Una landing page parte da ${prices.landing}, un\'automazione da ${prices.automazione}, un e-commerce da ${prices.shop}, un software da ${prices.software}. La cifra finale dipende da pagine, prodotti o processi, lingue e collegamenti. I tempi dipendono anche da quando arrivano foto, testi e accessi. Agria System scrive prezzo, tempi e perimetro nella proposta, dopo una telefonata gratuita.`,
    },
    table: {
      title: ['Da quanto si parte,', 'e che cosa fa salire il prezzo'],
      text: 'Sono prezzi finali: in fattura si aggiunge solo la marca da bollo da 2 €. Quando due preventivi sono molto diversi, di solito comprendono cose diverse, e queste sono le voci da confrontare.',
      columns: ['Fa salire il costo', 'Si può partire da', 'Costi a parte, a vostro nome'],
      rows: [
        {
          icon: 'web',
          name: 'Sito web',
          line: 'Landing page, restyling, sito completo',
          from: `Da ${prices.landing}`,
          fromNote: `Una landing page. Il restyling parte da ${prices.restyling}, un sito completo da ${prices.sito}.`,
          cells: ['Più lingue, molte pagine o schede, fotografie da organizzare e testi da scrivere da zero.', 'Una landing page per una sola offerta, o il restyling di un sito che ha già buoni contenuti.', 'Il dominio e, se non scegliete Agria Care, l\'hosting.'],
          href: { label: 'Sviluppo siti web', href: '/servizi/sviluppo-siti-web' },
        },
        {
          icon: 'cart',
          name: 'E-commerce',
          line: 'Negozio su Shopify',
          from: `Da ${prices.shop}`,
          fromNote: 'Fino a 20 prodotti con i testi scritti da noi, in una lingua.',
          cells: ['Molti prodotti con varianti, più mercati esteri, un listino riservato a ristoranti ed enoteche.', 'Un e-commerce monopagina per un vino, un olio o un\'edizione limitata.', 'Il piano mensile di Shopify, le commissioni sui pagamenti e le spedizioni.'],
          href: { label: 'Sviluppo e-commerce', href: '/servizi/sviluppo-ecommerce' },
        },
        {
          icon: 'chat',
          name: 'Assistente AI e automazioni',
          line: 'Sul sito o su WhatsApp',
          from: `Da ${prices.automazione}`,
          fromNote: `Due automazioni. Un assistente AI parte da ${prices.assistente}.`,
          cells: ['Più canali, risposte che richiedono dati da altri programmi, prenotazioni e preventivi preparati in automatico.', 'Un solo canale e le domande che i clienti vi fanno ogni giorno.', `I consumi dell\'AI e di WhatsApp, intestati a voi e senza ricarichi. Con un assistente AI, Agria Care è compreso per tre mesi e poi parte da ${prices.careAssistente} al mese.`],
          href: { label: 'Chatbot e integrazioni AI', href: '/servizi/chatbot-e-integrazioni-ai' },
        },
        {
          icon: 'software',
          name: 'Gestionale o software',
          line: 'CRM, portali, web app',
          from: `Da ${prices.software}`,
          fromNote: 'Un processo solo, con utenti, permessi e documenti in PDF.',
          cells: ['Molti processi diversi, più ruoli con permessi separati, dati vecchi da recuperare, collegamenti con altri programmi.', 'Un processo solo, quello che oggi vi costa più ore, da ampliare quando serve.', `Agria Care, che per i software è compreso per i primi tre mesi e poi parte da ${prices.careSoftware} al mese.`],
          href: { label: 'Gestionali e software', href: '/servizi/gestionali-e-software' },
        },
        {
          icon: 'search',
          name: 'Posizionamento su Google e AI',
          line: 'SEO, GEO e AEO',
          from: `Da ${prices.analisi}`,
          fromNote: `L\'analisi iniziale, scalata dal lavoro. L\'intervento parte da ${prices.visibilita}.`,
          cells: ['Molte pagine da correggere, più lingue, contenuti da creare e concorrenti già forti.', 'Un\'analisi iniziale, che vi dice che cosa conviene fare e in che ordine.', 'Eventuali campagne pubblicitarie, che decidete e pagate voi.'],
          href: { label: 'Posizionamento su Google e AI', href: '/servizi/seo-geo-aeo' },
        },
      ],
    },
    steps: {
      title: ['I tempi dipendono da quattro momenti,', 'e due sono nelle vostre mani'],
      steps: [
        { title: 'Il perimetro', text: 'Più è chiaro che cosa entra e che cosa resta fuori, meno il progetto si allunga strada facendo.' },
        { title: 'I vostri materiali', text: 'Fotografie, listini, accessi e informazioni sono la prima causa di ritardo. Vi mandiamo subito l\'elenco completo.' },
        { title: 'Lo sviluppo', text: 'Vi mostriamo il lavoro mentre avanza, una parte alla volta, così non ci sono sorprese alla fine.' },
        { title: 'Le vostre approvazioni', text: `${COMMON.revisioni} Più le risposte sono raccolte in una volta sola, prima si pubblica.` },
      ],
    },
    box: {
      title: 'Che cosa è sempre compreso nel prezzo',
      items: [COMMON.revisioni, COMMON.garanzia, COMMON.proprieta, COMMON.dominio, COMMON.testi],
    },
    faq: [
      {
        q: 'Il prezzo finale può essere più alto di quello di partenza?',
        a: 'Sì, se servono più pagine, più lingue o altri collegamenti. Lo sapete prima di iniziare: dopo la prima telefonata ricevete un prezzo scritto, riferito al vostro progetto, che cambia solo se decidete di aggiungere qualcosa.',
      },
      {
        q: 'Come si confrontano due preventivi per un sito?',
        a: 'Controllate che cosa comprendono: chi scrive i testi, quante revisioni sono previste, quanto dura la garanzia, a chi sono intestati dominio e account e che cosa succede al codice se cambiate fornitore. Un prezzo più basso spesso lascia fuori una di queste voci.',
      },
      {
        q: 'Si può iniziare con poco e aggiungere dopo?',
        a: 'Sì, ed è spesso la scelta migliore. Una landing page può diventare un sito, un e-commerce monopagina può ospitare un catalogo e un gestionale può coprire un processo alla volta. Costruiamo la prima parte pensando già alle successive.',
      },
      {
        q: 'Ci sono canoni mensili obbligatori?',
        a: 'Per siti ed e-commerce Agria Care è facoltativo. È obbligatorio con assistenti AI e software, che devono essere controllati e aggiornati nel tempo, e i primi tre mesi sono compresi nel progetto.',
      },
    ],
  },
  {
    slug: 'progetti-complessi',
    key: 'complessi',
    crumb: 'Progetti complessi',
    menu: 'Progetti complessi e gruppi',
    updated: '2026-12-30',
    projects: true,
    meta: {
      title: 'Progetti complessi e gruppi con più sedi | Agria System',
      description:
        'Come Agria System segue progetti con più sedi, più programmi da collegare e più reparti: squadra composta sul lavoro, tappe scritte e un responsabile tecnico.',
    },
    hero: {
      label: 'PRIMA DI DECIDERE',
      h1: 'Progetti complessi, divisi in tappe che funzionano da subito',
      sub: 'Più sedi, più programmi da collegare, più reparti che devono lavorare sugli stessi dati. Qui trovate come organizziamo il lavoro e che cosa vi garantiamo per iscritto.',
    },
    answer: {
      q: 'Agria System può seguire progetti complessi, gruppi con più sedi e più lavori insieme?',
      a: 'Sì. Agria System sviluppa progetti che uniscono sito, vendite online, gestionale e assistenti AI, anche per aziende con più sedi, e ne porta avanti più d\'uno nello stesso periodo. Per ciascuno compone una squadra con le competenze necessarie e indica un responsabile tecnico, che resta lo stesso dall\'analisi all\'assistenza.',
    },
    table: {
      title: ['Che cosa rende difficile un progetto,', 'e come lo affrontiamo'],
      text: 'La difficoltà raramente sta nel codice. Di solito nasce da sedi che lavorano in modo diverso, programmi che non si parlano e scadenze che la stagione non sposta.',
      columns: ['Dove si complica', 'Come lavoriamo', 'Che cosa ottenete'],
      rows: [
        {
          icon: 'layers',
          name: 'Più sedi o più marchi',
          line: 'Gruppi, catene, aziende agricole con ospitalità',
          cells: [
            'Ogni sede ha orari, listini e abitudini proprie, mentre la direzione ha bisogno di un quadro unico.',
            'Costruiamo una base comune con accessi separati per sede, reparto e direzione. Si comincia da una sede e si estende alle altre quando funziona.',
            'Un impianto già provato sul campo, che le sedi successive adottano senza ripartire da zero.',
          ],
          href: { label: 'Gestionali e software', href: '/servizi/gestionali-e-software' },
        },
        {
          icon: 'database',
          name: 'Più programmi da collegare',
          line: 'Gestionale, prenotazioni, pagamenti, posta',
          cells: [
            'Gli stessi dati vivono in posti diversi, e ogni programma permette collegamenti diversi.',
            'Disegniamo la mappa dei sistemi e verifichiamo, uno per uno, che cosa si può collegare prima di scrivere la proposta.',
            'Un documento che dice che cosa si collega, che cosa resta separato e perché.',
          ],
          href: { label: 'Integrazioni e limiti', href: '/integrazioni' },
        },
        {
          icon: 'users',
          name: 'Più reparti che lo usano',
          line: 'Reception, sala, magazzino, ufficio',
          cells: [
            'Chi sta in sala ha bisogno di tre pulsanti, chi sta in ufficio di un elenco completo.',
            'Definiamo ruoli e permessi con chi userà lo strumento, e lo facciamo provare a loro prima della pubblicazione.',
            `Schermate diverse sugli stessi dati. ${FORMAZIONE}`,
          ],
          href: { label: 'Sviluppo CRM', href: '/servizi/gestionali-e-software/sviluppo-crm' },
        },
        {
          icon: 'calendar',
          name: 'Una stagione che non aspetta',
          line: 'Apertura, vendemmia, campagna olearia',
          cells: [
            'Il progetto è ampio, ma una parte deve essere pronta per una data precisa.',
            'Mettiamo per prima la parte che serve entro quella data e programmiamo le altre dopo il picco di lavoro.',
            'Uno strumento già in uso durante la stagione, mentre il resto prosegue.',
          ],
          href: { label: 'Costi e tempi', href: '/costi-e-tempi' },
        },
      ],
    },
    steps: {
      title: ['Quattro tappe,', 'dalla mappa all\'assistenza'],
      steps: [
        { title: 'La mappa', text: 'Parliamo con chi decide e con chi userà lo strumento, poi disegniamo sistemi, dati e passaggi di oggi.' },
        { title: 'La proposta a tappe', text: `Ricevete un documento con ${COMMON.proposta} per ogni tappa, così sapete che cosa arriva prima e che cosa dopo.` },
        { title: 'Lo sviluppo', text: 'Ogni parte si prova in un ambiente separato, con dati di prova, e va online solo dopo la vostra approvazione.' },
        { title: 'L\'assistenza', text: 'Con Agria Care lo strumento resta aggiornato, e chi risponde conosce già il vostro progetto.' },
      ],
    },
    box: {
      title: 'Che cosa vi garantiamo per iscritto',
      items: ['Un responsabile tecnico, lo stesso dall\'analisi all\'assistenza.', COMMON.proprieta, COMMON.dominio, COMMON.garanzia, 'Per gestionali e software, backup su due livelli e una prova di ripristino ogni tre mesi.'],
    },
    faq: [
      {
        q: 'Quante persone seguono un progetto?',
        a: 'Dipende dal progetto. Un responsabile tecnico e un referente commerciale ci sono sempre e restano gli stessi. Le altre competenze, dal design allo sviluppo ai contenuti, si aggiungono in base a ciò che c\'è da costruire e alle scadenze.',
      },
      {
        q: 'Seguite più progetti nello stesso periodo?',
        a: 'Sì. Ogni progetto ha il suo responsabile, le sue tappe e un calendario scritto nella proposta. Prima di indicare una data controlliamo i lavori già avviati. Fra settembre e dicembre 2026, per esempio, sono andati online un sito in quattro lingue con un concierge AI, una piattaforma per sito e menu in cinque lingue e un sito con il modello 3D di una villa.',
      },
      {
        q: 'Che cosa succede al progetto se un domani cambiamo fornitore?',
        a: `${COMMON.proprieta} ${COMMON.dominio} Usiamo tecnologie diffuse, quindi un altro sviluppatore può proseguire il lavoro senza rifarlo.`,
      },
      {
        q: 'Potete sostituire il PMS o il gestionale fiscale di un gruppo?',
        a: 'No, quelli restano al loro posto. Costruiamo ciò che manca intorno: un CRM comune a tutte le sedi, un portale per i clienti professionali, un listino riservato, un assistente AI che risponde sul sito e su WhatsApp. Se per voi conviene un prodotto già pronto, ve lo diciamo durante l\'analisi.',
      },
      {
        q: 'Si può partire da una sola sede o da un solo reparto?',
        a: 'Sì, ed è la strada che consigliamo. La prima sede fa emergere ciò che sulla carta non si vede, e le correzioni costano meno. Quando lo strumento funziona lì, lo estendiamo alle altre.',
      },
      {
        q: 'Entro quanto rispondete se qualcosa si ferma?',
        a: CARE.tempi,
      },
    ],
  },
];

export const labels = {
  all: 'Per decidere',
  steps: 'Come funziona',
  tableNote: 'Scorrete la tabella',
  projects: ['Progetti già online,', 'che potete aprire e provare'],
  projectsText: 'Per ognuno trovate il problema di partenza, le scelte fatte e i risultati misurati finora.',
};
export const getGuide = (slug) => guides.find((guide) => guide.slug === slug);
export const guidePath = (slug) => `/${slug}`;
