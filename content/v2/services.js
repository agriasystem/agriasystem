// =====================================================================
//  SERVIZI v2 — testi delle sei pagine servizio e dell'indice /servizi
//  (riscrittura del 25/12/2026, Lotto 3; limiti e inclusioni dal catalogo v1.1).
//  Integrazioni nominate: solo Shopify, Stripe e WhatsApp Business. Per le
//  prenotazioni si parla di link o widget, mai di collegamento al channel manager.
//  Le frasi che sono promesse contrattuali arrivano da content/v2/terms.js.
//
//  @typedef {Object} Service
//  @property {string} slug        indirizzo: /servizi/<slug>
//  @property {string} key         identificatore breve, usato negli id CTA (servizio-<key>-hero)
//  @property {string} label       etichetta in Plex Mono sopra il titolo
//  @property {string} title       nome del servizio
//  @property {string} icon        icona (components/v2/Icon.jsx)
//  @property {string} result      riga di risultato (megamenu, tessere)
//  @property {string} goal        valore del modulo (lib/contact/fields.js, SERVICES)
//  @property {string} updated     ultima modifica reale del testo (sitemap)
//  @property {{title:string, description:string}} meta
//  @property {{h1:string, sub:string}} hero
//  @property {{label:string, href:string}} [heroLink]   secondo pulsante; senza, WhatsApp
//  @property {{q:string, a:string}} answer   risposta diretta, 40–60 parole
//  @property {{title:string[], text:string}} economics   problema economico
//  @property {{sector:string, text:string}[]} audience
//  @property {{title:string, steps:{title:string, text:string}[]}} flow   come funziona, quattro passi
//  @property {{title:string, items:string[]}} benefits   vantaggi operativi
//  @property {{title:string|string[], items:Level[], note?:string, noteLabel?:string, extras?:{label:string, items:string[]}}} levels
//      Level: { label, title, text?, includes?: string[] (elenco puntato), note?: string }
//  @property {{title:string, items:string[]}} [addons]
//  @property {{title:string, items:string[]}} [box]  riquadro di chiarimento
//  @property {{label:string, text:string}} care   riga Agria Care del servizio
//  @property {string|null} project   chiave del progetto collegato (content/v2/projects.js)
//  @property {{text:string, link?:{label:string, href:string}}} [projectNote]
//  @property {{q:string, a:string}[]} faq
//  @property {string} [training]  formazione, dove è prevista (terms.js, FORMAZIONE)
//  @property {{title:string[], text:string, items:Object[]}} [glossary]  sigle spiegate in parole semplici
//  @property {{title:string, text:string}} [measure]  sezione «Come misuriamo»
// =====================================================================

import { prices } from './prices.js';
import { AI, CARE, COMMON, COMMON_FACTS, ECOMMERCE, FORMAZIONE, SECTOR, SEO, SITI, SOFTWARE } from './terms.js';

export const LA_MORA_CONCIERGE = 'https://www.lamoraassisi.com/';
// Secondo pulsante di home, servizio AI, soluzione assistente e strutture
// ricettive: porta alla prova sulla home, mai al sito di un cliente.
export const ASSISTANT_DEMO = { label: 'Provate l\'assistente AI', href: '/#assistente' };

// Blocchi comuni a tutte le pagine servizio
export const common = {
  addonsTitle: 'Che cosa si può aggiungere',
  subsTitle: ['Partite da quello che vi serve,', 'ogni voce ha la sua pagina'],
  process: {
    title: 'Come lavoriamo dalla prima telefonata alla consegna',
    steps: [
      { title: 'Vi ascoltiamo', text: 'Capiamo come lavorate oggi, quali strumenti usate e quali passaggi vi fanno perdere tempo o clienti.' },
      { title: 'Ricevete la proposta', text: `Vi mandiamo un documento con ${COMMON.proposta}, da leggere con calma.` },
      { title: 'Sviluppiamo', text: 'Costruiamo una parte alla volta e vi mostriamo il lavoro mentre avanza.' },
      { title: 'Rivediamo insieme', text: COMMON.revisioni },
      { title: 'Consegniamo', text: COMMON.proprieta },
    ],
  },
  facts: { title: 'Che cosa vale in ogni progetto', items: COMMON_FACTS },
  audienceLabel: 'Che cosa cambia, settore per settore',
  casesLabel: 'Esempi di utilizzo',
  careLink: 'Scoprite Agria Care',
  projectTitle: 'Un progetto già online',
  faqTitle: 'Domande frequenti',
  trainingLabel: 'ALLA CONSEGNA',
};

/** @type {Service[]} */
export const services = [
  {
    slug: 'sviluppo-siti-web',
    key: 'siti',
    label: 'SERVIZIO',
    title: 'Sviluppo siti web',
    icon: 'web',
    result: 'Un sito pensato per ricevere richieste e prenotazioni dirette.',
    goal: 'Sviluppo siti web',
    updated: '2026-12-26',
    meta: {
      title: 'Siti web per agriturismi, cantine e ristoranti | Agria System',
      description:
        'Landing page, restyling e siti professionali in più lingue, con testi curati da noi e un link o un widget verso il sistema di prenotazione che usate già.',
    },
    hero: {
      h1: 'Sviluppo di siti web per ricevere richieste e prenotazioni dirette',
      sub: 'Progettiamo il vostro sito, ne scriviamo i testi e lo sviluppiamo, così chi vi cerca trova subito le informazioni che gli servono e vi contatta senza passare da un intermediario.',
    },
    answer: {
      q: 'Che cosa comprende lo sviluppo di un sito web?',
      a: 'Agria System sviluppa siti web per strutture ricettive, cantine, frantoi e ristoranti che vogliono ricevere contatti diretti. Potete scegliere una landing page, il restyling del sito attuale o un sito professionale in due lingue. In ogni caso ci occupiamo noi dei testi, della SEO di base e della velocità da telefono, e i dati restano vostri.',
    },
    economics: {
      title: ['Un sito che non porta richieste', 'lascia i clienti ai portali e al telefono'],
      text: 'Quando il sito è lento, vecchio o non spiega come prenotare, il cliente che vi ha già trovato torna sul portale oppure telefona per chiedere quello che avrebbe potuto leggere. In entrambi i casi l\'azienda spende denaro o tempo per un contatto che aveva già conquistato.',
    },
    audience: [
      { sector: SECTOR.ricettive, text: 'L\'ospite trova camere, servizi e indicazioni nella sua lingua e arriva con un pulsante al vostro sistema di prenotazione.' },
      { sector: SECTOR.vino, text: 'Il visitatore conosce la cantina e i vini, poi chiede una degustazione senza dover telefonare.' },
      { sector: SECTOR.olio, text: 'Privati, negozi e ristoranti leggono come nascono i vostri oli e vi mandano una richiesta già completa.' },
      { sector: SECTOR.ristorazione, text: 'Il cliente apre il sito dal telefono e trova subito menu, orari e prenotazione del tavolo.' },
    ],
    flow: {
      title: 'Come il sito porta un cliente fino a voi',
      steps: [
        { title: 'Lo aiuta a trovarvi', text: 'Le pagine hanno titoli, struttura e dati che Google e gli assistenti AI possono leggere.' },
        { title: 'Risponde alle sue domande', text: 'I testi spiegano che cosa offrite, a chi è adatto e che cosa serve sapere prima di prenotare.' },
        { title: 'Lo porta alla richiesta', text: 'Un modulo, un messaggio o il vostro sistema di prenotazione sono sempre a portata di dito.' },
        { title: 'Resta di vostra proprietà', text: 'Il dominio è intestato all\'azienda e il codice passa a voi al saldo.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia per la vostra azienda',
      items: [
        'Chi prenota dal vostro sito non genera commissioni ai portali.',
        'Le richieste arrivano con le informazioni che servono per rispondere.',
        'Le domande più comuni trovano risposta nelle pagine.',
        'Il vecchio posizionamento viene protetto con i reindirizzamenti.',
      ],
    },
    levels: {
      title: 'Tre modi di partire, in base a quello che avete già',
      items: [
        {
          label: 'LANDING PAGE',
          title: 'Per lanciare un vino, un olio, un evento o un\'offerta di stagione',
          text: 'Comprende una pagina in una lingua con i testi scritti da noi, un modulo di richiesta o prenotazione e la SEO e la GEO di base.',
        },
        {
          label: 'RESTYLING COMPLETO',
          title: 'Per chi ha già un sito e vuole rimetterlo a nuovo',
          text: 'Comprende una nuova grafica, contenuti riorganizzati e testi rivisti fino a 8 pagine in una lingua, con i reindirizzamenti che proteggono il posizionamento e la SEO e la GEO di base.',
        },
        {
          label: 'SITO PROFESSIONALE',
          title: 'Per raccontare l\'azienda e ricevere prenotazioni dirette',
          text: 'Comprende testi nuovi fino a 8 pagine in due lingue, un catalogo fino a 7 schede di vini, oli, prodotti o camere, il link o il widget verso il vostro sistema di prenotazione e la SEO e la GEO di base.',
        },
      ],
      note: 'Tutti e tre comprendono sitemap, dati strutturati, reindirizzamenti dal vecchio sito e prestazioni curate da telefono.',
    },
    addons: {
      items: ['Altre lingue', 'Altre pagine', 'Altre schede di catalogo', 'Un intervento più approfondito su SEO e GEO', 'Una landing page per chi ha già un sito fatto da noi'],
    },
    care: { label: 'AGRIA CARE · FACOLTATIVO', text: SITI.care },
    project: 'la-mora',
    faq: [
      {
        q: 'Quanto costa sviluppare un sito web per un\'azienda?',
        a: `Una landing page parte da ${prices.landing}, il restyling da ${prices.restyling} e un sito completo da ${prices.sito}. La cifra finale dipende dal numero di pagine, dalle lingue, dalle schede di catalogo e dal collegamento al sistema di prenotazione. Dopo la prima telefonata ricevete una proposta scritta con il prezzo, il perimetro e i tempi.`,
      },
      {
        q: 'Quanto tempo serve per avere il sito online?',
        a: 'I tempi dipendono dal tipo di sito e dalla velocità con cui raccogliamo fotografie e informazioni. La data di consegna è scritta nella proposta, e il sito va online dopo la vostra approvazione e il saldo.',
      },
      {
        q: 'Il sito si può collegare al nostro sistema di prenotazione?',
        a: 'Sì, con un link o un widget che apre il sistema che usate già. Prezzi e disponibilità continuano a essere gestiti lì, quindi non dovete aggiornarli due volte e non cambiate booking engine o channel manager.',
      },
      {
        q: 'Rifare il sito fa perdere il posizionamento su Google?',
        a: 'Un cambio di indirizzi senza reindirizzamenti può farlo perdere. Per questo colleghiamo ogni vecchia pagina a quella nuova corrispondente, così Google e i clienti arrivano al posto giusto.',
      },
      {
        q: 'Chi scrive i testi del sito?',
        a: 'Li scriviamo noi partendo da quello che ci raccontate, e voi li approvate prima della pubblicazione. Nel restyling partiamo dai testi che avete già e li rivediamo.',
      },
      { q: 'Chi aggiorna il sito dopo la consegna?', a: SITI.modifiche },
    ],
  },
  {
    slug: 'sviluppo-ecommerce',
    key: 'ecommerce',
    label: 'SERVIZIO',
    title: 'Sviluppo e-commerce',
    icon: 'cart',
    result: 'Un negozio su Shopify per vendere vino e olio in Italia e all\'estero.',
    goal: 'Sviluppo e-commerce',
    updated: '2026-12-26',
    meta: {
      title: 'E-commerce Shopify per vendere vino e olio | Agria System',
      description:
        'E-commerce su Shopify per cantine, frantoi e aziende agricole, intestati a voi, con schede scritte da noi, listini per i ristoranti e vendita all\'estero.',
    },
    hero: {
      h1: 'Sviluppo di e-commerce su Shopify per vendere vino e olio in Italia e all\'estero',
      sub: 'Costruiamo un negozio online intestato alla vostra azienda, con prodotti, pagamenti e spedizioni già configurati, così vendete direttamente a chi beve il vostro vino e usa il vostro olio.',
    },
    answer: {
      q: 'Che cosa comprende lo sviluppo di un e-commerce?',
      a: 'Agria System costruisce negozi online su Shopify per cantine, frantoi e aziende che vogliono vendere i propri prodotti senza intermediari. Scriviamo le schede, configuriamo pagamenti e spedizioni e, nel livello più completo, apriamo i mercati europei e il wine club. Il negozio è intestato a voi, con prodotti, clienti e ordini nel vostro account.',
    },
    economics: {
      title: ['Vendere solo attraverso i rivenditori', 'riduce il margine e nasconde il cliente'],
      text: 'Quando una bottiglia passa da un distributore o da un marketplace, una parte del prezzo resta a chi la rivende e l\'azienda non sa chi l\'ha comprata. Senza quel contatto non può proporre il riordino, la nuova annata o l\'olio appena franto.',
    },
    audience: [
      { sector: SECTOR.vino, text: 'Il negozio vende bottiglie e confezioni, verifica la maggiore età e può proporre wine club e abbonamenti.' },
      { sector: SECTOR.olio, text: 'L\'olio nuovo va in vendita nel momento che scegliete, con formati e confezioni diverse.' },
      { sector: SECTOR.ricettive, text: `Gli ospiti ritrovano online i prodotti assaggiati durante il soggiorno. ${ECOMMERCE.camere}` },
      { sector: SECTOR.ristorazione, text: 'Il ristorante vende prodotti propri e confezioni regalo anche a chi non è seduto in sala.' },
    ],
    flow: {
      title: 'Come funziona il negozio ogni giorno',
      steps: [
        { title: 'Il cliente sceglie', text: 'Legge schede scritte per chi deve comprare, con formati, abbinamenti e tempi di spedizione.' },
        { title: 'Paga online', text: 'Il pagamento viene incassato sul vostro account e la tariffa di spedizione si calcola secondo le regole che avete stabilito.' },
        { title: 'Voi spedite', text: 'Trovate l\'ordine completo nel pannello di Shopify e lo affidate al vostro corriere.' },
        { title: 'Il cliente può tornare', text: 'Newsletter, coupon e abbonamenti mantengono il contatto con chi ha accettato di riceverli.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia per la vostra azienda',
      items: [
        'Il margine della vendita diretta resta all\'azienda.',
        'Prodotti, clienti e ordini stanno nel vostro account Shopify.',
        'I professionisti possono ordinare da un listino riservato.',
        'Server e sicurezza dei pagamenti sono gestiti da Shopify.',
      ],
    },
    levels: {
      title: 'Tre livelli, in base a dove e a chi volete vendere',
      items: [
        {
          label: 'SHOP BASIC',
          title: 'Per chi inizia a vendere online in Italia',
          text: 'Comprende una vetrina di 3 pagine in una lingua, fino a 20 prodotti con testi scritti da noi, pagamenti online, spedizioni in Italia e verifica della maggiore età.',
        },
        {
          label: 'SHOP ESSENTIAL',
          title: 'Per chi vende già e vuole far tornare i clienti',
          text: 'Comprende fino a 6 pagine in due lingue e fino a 40 prodotti, con varianti, box regalo, recupero dei carrelli abbandonati, newsletter, recensioni dei prodotti e coupon.',
        },
        {
          label: 'SHOP COMPLETE',
          title: 'Per chi vende all\'estero e su più canali',
          text: 'Comprende fino a 60 prodotti, mercati e valute dell\'Unione europea, spedizioni all\'estero, wine club o abbonamenti, Google Shopping e misura delle conversioni.',
        },
      ],
    },
    addons: {
      items: [
        'Altri prodotti, con i testi compresi',
        'Altre lingue',
        'Altre pagine',
        'Degustazioni, visite e corsi prenotabili con calendario e pagamento',
        'Un listino riservato per ristoranti, enoteche e negozi',
        'La migrazione da un altro negozio',
        'Un intervento più approfondito su SEO e GEO',
      ],
    },
    box: {
      title: 'Di che cosa vi occupate voi',
      items: [
        'Il piano Shopify e le commissioni sui pagamenti sono intestati alla vostra azienda.',
        'Le spedizioni partono con il vostro corriere, mentre mercati, valute e tariffe li configuriamo noi.',
        'Accise, dogane e fatture restano al vostro commercialista e al vostro gestionale fiscale.',
      ],
    },
    training: FORMAZIONE,
    care: { label: 'AGRIA CARE · FACOLTATIVO', text: ECOMMERCE.care },
    project: null,
    faq: [
      {
        q: 'Quanto costa un e-commerce per vendere vino o olio?',
        a: `Un e-commerce parte da ${prices.shop}. La cifra finale dipende dal numero di prodotti, dalle lingue, dai mercati e dalle funzioni aggiuntive, e la trovate scritta nella proposta. A questo si aggiungono il piano mensile di Shopify e le commissioni sui pagamenti, che pagate direttamente a Shopify.`,
      },
      {
        q: 'Perché costruite gli e-commerce su Shopify?',
        a: 'Perché gestisce pagamenti, sicurezza, spedizioni e mercati esteri in un unico sistema, senza server da mantenere. L\'account è vostro, quindi potete continuare a usarlo anche se un giorno cambiate fornitore.',
      },
      {
        q: 'Si può vendere vino online all\'estero?',
        a: 'Sì. Noi configuriamo mercati, valute e spedizioni, mentre accise e dogane si definiscono con il vostro commercialista, perché le regole cambiano da paese a paese.',
      },
      {
        q: 'Ristoranti ed enoteche possono ordinare con prezzi riservati?',
        a: 'Sì, aggiungendo il listino riservato. Ogni cliente professionale entra con il suo accesso, vede le proprie condizioni e invia l\'ordine dal negozio.',
      },
      {
        q: 'Possiamo spostare su Shopify il negozio che abbiamo già?',
        a: 'Sì. La migrazione trasferisce prodotti, clienti e ordini, con i reindirizzamenti dai vecchi indirizzi. Prima di iniziare verifichiamo che cosa permette di esportare la piattaforma attuale e lo scriviamo nella proposta.',
      },
      {
        q: 'Chi carica i prodotti dopo la consegna?',
        a: 'Potete farlo voi, perché la formazione in videochiamata è compresa. In alternativa ce ne occupiamo noi, con le ore di Agria Care o su richiesta.',
      },
    ],
  },
  {
    slug: 'chatbot-e-integrazioni-ai',
    key: 'ai',
    label: 'SERVIZIO',
    title: 'Chatbot e integrazioni AI',
    icon: 'chat',
    result: 'Un assistente che risponde ai clienti a ogni ora, sul sito o su WhatsApp.',
    goal: 'Chatbot e integrazioni AI',
    updated: '2026-12-26',
    meta: {
      title: 'Integrazioni AI per hotel, ristoranti e cantine | Agria System',
      description:
        'Assistenti AI che rispondono ai clienti sul sito o su WhatsApp Business e automazioni che tolgono i passaggi ripetitivi, sempre con il controllo di una persona.',
    },
    hero: {
      h1: 'Assistenti AI che rispondono ai clienti sul sito e su WhatsApp a ogni ora',
      sub: 'L\'assistente conosce la vostra azienda, risponde alle domande di sera e nei giorni di festa e passa la conversazione a voi quando serve una persona.',
    },
    heroLink: ASSISTANT_DEMO,
    answer: {
      q: 'Che cos\'è un assistente AI per un\'azienda?',
      a: 'È un programma che risponde ai clienti sul sito o su WhatsApp usando le informazioni della vostra azienda, a ogni ora. Agria System lo costruisce per strutture ricettive, cantine, frantoi e ristoranti e lo prova su 30 domande vere prima della consegna. Quando non sa rispondere, passa la conversazione a una persona.',
    },
    economics: {
      title: ['Una domanda senza risposta', 'può diventare una prenotazione persa'],
      text: 'Molte richieste arrivano la sera, nei fine settimana o mentre siete con altri clienti, e riguardano quasi sempre le stesse cose. Rispondere a tutte porta via ore di lavoro, mentre rispondere tardi lascia al cliente il tempo di rivolgersi a qualcun altro.',
    },
    audience: [
      { sector: SECTOR.ricettive, text: 'L\'assistente risponde su orari, animali, colazione e parcheggio e raccoglie le richieste di soggiorno.' },
      { sector: SECTOR.vino, text: 'Spiega vini, visite e spedizioni e raccoglie le richieste di degustazione.' },
      { sector: SECTOR.olio, text: 'Risponde su formati, disponibilità e spedizioni anche durante la campagna.' },
      { sector: SECTOR.ristorazione, text: 'Risponde su orari, tavolate e richieste particolari mentre la sala è piena.' },
    ],
    flow: {
      title: 'Come funziona l\'assistente AI',
      steps: [
        { title: 'Impara dalla vostra azienda', text: 'Raccogliamo orari, servizi, regole e risposte in una base di conoscenza che approvate voi.' },
        { title: 'Risponde ai clienti', text: 'Usa quelle informazioni sul sito o su WhatsApp Business, a qualsiasi ora.' },
        { title: 'Passa la mano', text: 'Se la richiesta esce da ciò che conosce, avvisa il cliente e coinvolge una persona.' },
        { title: 'Resta sotto controllo', text: 'Un tetto di spesa vi avvisa prima che i consumi superino la soglia che avete scelto.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia nel lavoro di ogni giorno',
      items: [
        'Le domande ricorrenti non interrompono più chi sta lavorando.',
        'Il cliente riceve una risposta anche quando siete chiusi.',
        'Le azioni delicate, come prenotazioni e preventivi, le confermate voi.',
        'I consumi restano intestati a voi, senza ricarichi.',
      ],
    },
    levels: {
      title: 'Tre livelli, dalle regole fisse agli agenti che preparano il lavoro',
      items: [
        {
          label: 'AUTOMATION BASIC',
          title: 'Per eliminare i passaggi ripetitivi',
          text: 'Comprende fino a 2 automazioni con regole fisse e 2 sistemi collegati. Per esempio, una richiesta dal sito crea il contatto nel CRM e invia l\'email di conferma, con un registro di ogni operazione.',
        },
        {
          label: 'AI ESSENTIAL',
          title: 'Per rispondere subito a chi vi scrive',
          text: 'Comprende un assistente AI su un canale, sito oppure WhatsApp, una base di conoscenza fino a 15 documenti, fino a 4 automazioni e 3 sistemi collegati, il passaggio a una persona e il tetto di spesa.',
        },
        {
          label: 'AI COMPLETE',
          title: 'Per far preparare anche prenotazioni e preventivi',
          text: 'Comprende fino a 2 agenti che eseguono solo le azioni autorizzate, come consultare il calendario o preparare un preventivo che poi confermate voi. Arriva a 6 automazioni, 5 sistemi collegati, 2 canali e 30 documenti.',
        },
      ],
    },
    addons: {
      items: [
        'Altre automazioni',
        'Altri sistemi collegati, se hanno API documentate',
        'Un altro canale per l\'assistente',
        'Altre lingue',
        'Una base di conoscenza più ampia',
        'La verifica preliminare di ciò che i vostri sistemi permettono di collegare',
      ],
    },
    box: {
      title: 'Con quali strumenti lavoriamo',
      items: [
        'Usiamo WhatsApp Business per i messaggi, Stripe per i pagamenti e Shopify per il negozio.',
        'Il booking engine si apre con un link o un widget, e il channel manager resta quello che avete.',
        'Gli altri sistemi li colleghiamo solo dopo averne verificato le possibilità.',
        AI.consumi,
      ],
    },
    care: { label: 'AGRIA CARE · OBBLIGATORIO CON ASSISTENTI E AGENTI', text: AI.care },
    project: 'la-mora',
    projectNote: {
      text: 'Sul sito dell\'Agriturismo La Mora un concierge AI risponde alle domande degli ospiti.',
      link: { label: 'Aprite il sito con l\'assistente', href: LA_MORA_CONCIERGE },
    },
    faq: [
      {
        q: 'Quanto costa un assistente AI per un\'azienda?',
        a: `Un assistente AI parte da ${prices.assistente}, un\'automazione senza assistente da ${prices.automazione}. La cifra finale dipende da quanti canali e sistemi servono. Per l\'assistente Agria Care è compreso per tre mesi, poi parte da ${prices.careAssistente} al mese, e i consumi dell\'AI e di WhatsApp li pagate direttamente ai fornitori, senza ricarichi.`,
      },
      {
        q: 'Un assistente AI può dare risposte sbagliate?',
        a: 'Può succedere, come con qualsiasi sistema di intelligenza artificiale. Per ridurre il rischio lo limitiamo alle informazioni che approvate, lo proviamo su 30 domande vere prima della consegna e passiamo a una persona le richieste che non conosce.',
      },
      {
        q: 'L\'assistente può prendere prenotazioni da solo?',
        a: 'No, la conferma resta sempre a voi. Con AI Essential l\'assistente risponde e raccoglie la richiesta, mentre con AI Complete un agente può preparare la prenotazione o il preventivo, che approvate prima dell\'invio.',
      },
      {
        q: 'Si può collegare al gestionale o al channel manager che usiamo?',
        a: 'Dipende da ciò che il vostro sistema permette. Per le prenotazioni l\'assistente porta l\'ospite al booking engine con un link, mentre per gli altri collegamenti eseguiamo una verifica preliminare e vi scriviamo l\'esito prima di iniziare.',
      },
      {
        q: 'L\'assistente funziona su WhatsApp?',
        a: 'Sì, tramite WhatsApp Business con un account intestato alla vostra azienda. AI Essential comprende un canale a scelta tra sito e WhatsApp, mentre AI Complete ne comprende due.',
      },
      { q: 'Perché Agria Care è obbligatorio con gli assistenti AI?', a: AI.carePerche },
    ],
  },
  {
    slug: 'gestionali-e-software',
    key: 'software',
    label: 'SERVIZIO',
    title: 'Gestionali e software',
    icon: 'software',
    result: 'Uno strumento unico per il lavoro che oggi fate su Excel.',
    goal: 'Gestionali e software',
    updated: '2026-12-26',
    meta: {
      title: 'Gestionali per cantine, frantoi e agriturismi | Agria System',
      description:
        'Gestionali per conferimenti, degustazioni, ordini e listini riservati, costruiti sul lavoro che oggi fate su Excel, accanto al programma fiscale che usate già.',
    },
    hero: {
      h1: 'Gestionali per cantine, frantoi e agriturismi che oggi lavorano su Excel',
      sub: 'Raccogliamo in un unico strumento il lavoro che oggi è diviso tra fogli, quaderni e messaggi, mentre fatture e registri fiscali restano sul programma che usate già.',
    },
    answer: {
      q: 'Che cosa fa un gestionale costruito da Agria System?',
      a: 'Raccoglie in un solo posto un lavoro che oggi segue fogli Excel e quaderni, come i conferimenti, le degustazioni o gli ordini dei ristoranti. Ogni persona entra con il proprio accesso, trova gli stessi dati e stampa i documenti in PDF. Agria System parte sempre dall\'analisi del processo, e il programma fiscale resta il vostro.',
    },
    economics: {
      title: ['Ogni dato ricopiato a mano', 'costa tempo e può contenere un errore'],
      text: 'Quando lo stesso ordine vive in un messaggio, in un foglio e in un quaderno, qualcuno deve trascriverlo e qualcun altro deve controllarlo. Il costo non compare in nessuna fattura, ma si ritrova nelle ore di lavoro, nelle consegne sbagliate e nei conti di fine stagione.',
    },
    audience: [
      { sector: SECTOR.vino, text: 'Un unico elenco raccoglie ordini, conferimenti e degustazioni con gruppi e caparre.' },
      { sector: SECTOR.olio, text: 'Le prenotazioni della molitura e i conferimenti si ritrovano per cliente, data e quantità.' },
      { sector: SECTOR.ricettive, text: 'Esperienze, servizi extra e fornitori hanno il loro strumento, accanto al sistema di prenotazione che usate già.' },
      { sector: SECTOR.ristorazione, text: 'Un pannello semplice aggiorna menu, allergeni e piatti esauriti dal telefono.' },
    ],
    flow: {
      title: 'Come funziona il gestionale',
      steps: [
        { title: 'Il dato si scrive una volta', text: 'Chi riceve l\'ordine o il conferimento compila una scheda, che diventa visibile a chi ne ha bisogno.' },
        { title: 'Ognuno vede il proprio lavoro', text: 'Utenti e permessi stabiliscono chi può leggere, modificare o confermare.' },
        { title: 'Il documento si crea dal dato', text: 'La ricevuta o il riepilogo si stampa in PDF senza copiare nulla.' },
        { title: 'I numeri si ritrovano', text: 'Ricerche ed esportazioni in Excel sostituiscono la somma a mano dei fogli.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia nel lavoro di ogni giorno',
      items: [
        'Tutti lavorano sugli stessi dati aggiornati.',
        'I passaggi da ricopiare diminuiscono, e con loro gli errori.',
        'Ogni elenco si può esportare in Excel.',
        'Il gestionale fiscale resta quello che conoscete.',
      ],
    },
    levels: {
      title: 'Quattro punti di partenza, sempre dopo un\'analisi',
      items: [
        {
          label: 'ANALISI DEI PROCESSI',
          title: 'Per capire che cosa conviene costruire',
          text: 'Disegniamo la mappa del lavoro di oggi e scriviamo il perimetro di ciò che serve, così decidete con le informazioni davanti.',
        },
        {
          label: 'SOFTWARE ESSENTIAL',
          title: 'Per un processo che oggi fate a mano',
          text: 'Comprende uno strumento per un solo processo, come i conferimenti o le degustazioni, con elenco e scheda, documenti PDF, esportazione in Excel, utenti e permessi.',
        },
        {
          label: 'SOFTWARE COMPLETE',
          title: 'Per due o tre processi che devono parlarsi',
          text: 'Aggiunge ruoli e permessi più articolati, report e un collegamento con un sistema che usate già, se questo lo permette.',
        },
        {
          label: 'SOFTWARE CUSTOM',
          title: 'Per più reparti sullo stesso sistema',
          text: 'Copre regole di lavoro complesse e più collegamenti, con un perimetro definito nella proposta dopo l\'analisi.',
        },
      ],
      // la configurazione di un CRM non è un pacchetto: servizio aggiuntivo
      noteLabel: 'SERVIZIO AGGIUNTIVO',
      note: 'Se usate già un CRM possiamo configurarlo, con proprietà, pipeline, viste, importazione dei contatti e due automazioni.',
    },
    addons: {
      items: ['Altri processi', 'Altri collegamenti, se il sistema esterno ha API documentate', 'Il recupero dei dati dal vecchio programma, dopo averli esaminati', 'La configurazione del CRM che usate già'],
    },
    box: {
      title: 'Che cosa resta dov\'è oggi',
      items: [
        'Le fatture elettroniche si emettono dal gestionale fiscale che usate già.',
        'Il registro telematico SIAN resta sul programma che usate per quell\'adempimento.',
        'Il nostro strumento organizza i dati di lavoro e vi permette di esportarli.',
      ],
    },
    training: FORMAZIONE,
    care: { label: 'AGRIA CARE · OBBLIGATORIO DALLA PUBBLICAZIONE', text: SOFTWARE.care },
    project: 'ristorantino',
    projectNote: { text: 'Con il pannello del Ristorantino della Carne il titolare aggiorna menu e allergeni dal telefono.' },
    faq: [
      {
        q: 'Quanto costa un gestionale per una cantina o un frantoio?',
        a: `Un gestionale parte da ${prices.software}, con Agria Care compreso per tre mesi e poi da ${prices.careSoftware} al mese. La cifra finale dipende da quanti processi deve seguire, da quante persone lo usano e dai collegamenti con altri sistemi. L\'analisi iniziale serve proprio a definire il perimetro.`,
      },
      {
        q: 'Dobbiamo cambiare il gestionale fiscale?',
        a: 'No. Fatture elettroniche e registro SIAN restano sul programma che usate già. Noi costruiamo lo strumento per il lavoro che oggi seguite su Excel o su carta.',
      },
      {
        q: 'Il software si può collegare ai programmi che usiamo?',
        a: 'Si può collegare quando il programma esterno mette a disposizione API documentate. Il livello Complete comprende un collegamento, e prima di iniziare verifichiamo che sia davvero possibile.',
      },
      {
        q: 'Che cosa succede ai dati dei nostri fogli Excel?',
        a: 'Restano vostri e li esaminiamo durante l\'analisi. Il recupero dello storico è un lavoro a parte, perché dipende da come sono scritti i fogli, e lo trovate indicato nella proposta solo se vi serve.',
      },
      {
        q: 'Di chi sono il software e i dati?',
        a: `Sono della vostra azienda. ${COMMON.proprieta} ${SOFTWARE.export.replace(', e i dati sono vostri da subito', '')}`,
      },
      { q: 'Perché Agria Care è obbligatorio con il software?', a: SOFTWARE.carePerche },
    ],
  },
  {
    slug: 'seo-geo-aeo',
    key: 'seo',
    label: 'SERVIZIO',
    title: 'Posizionamento su Google e AI',
    menuTitle: 'Indicizzazione, SEO, GEO e AEO',
    icon: 'search',
    result: 'Indicizzazione, SEO, GEO e AEO: il lavoro per farsi trovare da chi cerca quello che offrite.',
    goal: 'SEO, GEO e AEO',
    updated: '2026-12-26',
    meta: {
      title: 'Posizionamento su Google e AI: SEO, GEO, AEO | Agria System',
      description:
        'Indicizzazione e posizionamento del sito, contenuti che rispondono ai clienti e schede online allineate, per farsi trovare su Google e dagli assistenti AI.',
    },
    hero: {
      h1: 'Posizionamento e indicizzazione su Google e negli assistenti AI',
      sub: 'Si chiamano SEO, GEO e AEO. In pratica sistemiamo sito, contenuti e schede online, così chi cerca dove dormire, mangiare o comprare vino e olio ha più modi di trovarvi.',
    },
    answer: {
      q: 'Come ci si fa trovare su Google e dagli assistenti AI?',
      a: 'Serve un sito che Google riesce a leggere e indicizzare, con pagine che rispondono alle domande dei clienti e informazioni uguali ovunque. Agria System interviene su questi tre punti con il lavoro chiamato SEO, GEO e AEO, poi misura se e dove la vostra azienda compare su Google, ChatGPT, Gemini e Perplexity.',
    },
    // spiegazione per chi non conosce le sigle
    glossary: {
      title: ['Tre sigle che vogliono dire', 'farsi trovare da chi vi sta cercando'],
      text: 'Le usano gli addetti ai lavori, ma il risultato riguarda voi: comparire quando un cliente cerca qualcosa che offrite.',
      items: [
        {
          term: 'SEO',
          full: 'Search Engine Optimization',
          plain: 'Comparire nei risultati di Google',
          text: 'Google legge il sito, lo inserisce nel suo elenco e decide in quale posizione mostrarlo. Il primo passaggio è l\'indicizzazione, il secondo è il posizionamento.',
          icon: 'search',
          example: '«agriturismo con piscina vicino ad Assisi»',
        },
        {
          term: 'GEO',
          full: 'Generative Engine Optimization',
          plain: 'Essere nominati da ChatGPT e dagli altri assistenti',
          text: 'Chi chiede un consiglio a un assistente AI riceve pochi nomi. Lavoriamo perché le informazioni sulla vostra azienda siano chiare, coerenti e facili da citare.',
          icon: 'sparkle',
          example: '«Mi consigli una cantina da visitare in Umbria?»',
        },
        {
          term: 'AEO',
          full: 'Answer Engine Optimization',
          plain: 'Diventare la risposta a una domanda precisa',
          text: 'Alcune domande ricevono una sola risposta, letta o mostrata in cima. Scriviamo pagine che rispondono subito, con le parole che usano i clienti.',
          icon: 'chat',
          example: '«Quando inizia la raccolta delle olive?»',
        },
      ],
    },
    economics: {
      title: ['Chi non compare nella risposta', 'rischia di restare fuori dalla scelta'],
      text: 'I clienti cercano su Google e sempre più spesso chiedono consiglio a un assistente AI, che nomina soltanto poche aziende. Se il vostro sito è lento o le informazioni cambiano da una scheda all\'altra, il cliente conosce prima un portale o un concorrente.',
    },
    audience: [
      { sector: SECTOR.ricettive, text: 'Lavoriamo su ricerche come "dove dormire vicino a", che precedono spesso l\'apertura di un portale.' },
      { sector: SECTOR.vino, text: 'Rispondiamo alle domande di chi organizza una degustazione e non conosce ancora la vostra cantina.' },
      { sector: SECTOR.olio, text: 'Prepariamo le pagine sull\'olio nuovo prima della stagione in cui viene cercato.' },
      { sector: SECTOR.ristorazione, text: 'Rendiamo chiari piatti, orari ed esigenze come il senza glutine per chi sceglie dal telefono.' },
    ],
    flow: {
      title: 'Come lavoriamo sulla vostra visibilità',
      steps: [
        { title: 'Misuriamo da dove partite', text: 'Poniamo a Google e agli assistenti AI le domande dei vostri clienti e annotiamo chi compare.' },
        { title: 'Sistemiamo le basi', text: 'Interveniamo su velocità, struttura, indicizzazione, dati strutturati e schede online.' },
        { title: 'Pubblichiamo le risposte', text: 'Scriviamo contenuti che rispondono in modo diretto alle domande vere dei clienti.' },
        { title: 'Misuriamo di nuovo', text: 'Confrontiamo i risultati con il punto di partenza e vi diciamo che cosa è cambiato.' },
      ],
    },
    benefits: {
      title: 'Che cosa cambia per la vostra azienda',
      items: [
        'Le informazioni sono uguali su sito, Google e portali.',
        'Le pagine rispondono alle domande che i clienti fanno prima di scegliere.',
        'Sapete se e dove siete citati, con la fonte.',
        'Decidete dove investire partendo da una misura.',
      ],
    },
    levels: {
      title: 'Quattro livelli, a partire dalla situazione del vostro sito',
      items: [
        {
          label: 'ANALISI DI VISIBILITÀ',
          title: 'Per chi vuole sapere a che punto è prima di spendere',
          includes: [
            'Dove compare oggi il vostro nome quando qualcuno pone le domande dei vostri clienti',
            'Lo stato tecnico del sito, con velocità da telefono, struttura e lingue',
            'Lo stato delle vostre schede e dei portali del settore',
            'Che cosa si può fare sulla piattaforma che usate',
            'Il nostro consiglio sul livello adatto o sul rifacimento del sito',
          ],
          note: 'Il costo dell\'analisi si scala dal lavoro, se decidete di procedere.',
        },
        {
          label: 'VISIBILITY BASIC',
          title: 'Per chi ha un sito ma non compare quando i clienti chiedono',
          includes: [
            'Interventi su velocità da telefono, struttura, indirizzi, titoli e descrizioni',
            'Le informazioni dell\'azienda in un formato che le IA possono leggere',
            'Un file che spiega agli assistenti AI chi siete e che cosa fate',
            'Le schede online con lo stesso nome, indirizzo, orario e categoria',
            'Le pagine principali riscritte con la risposta diretta in apertura',
            'La prima misura su venti domande poste agli assistenti AI e a Google',
          ],
        },
        {
          label: 'VISIBILITY ESSENTIAL',
          title: 'Per chi vuole rispondere alle domande dei clienti prima dei concorrenti',
          includes: [
            'Tutto il livello Basic',
            'Le domande vere dei vostri clienti trasformate in risposte pubblicate sul sito',
            'Due pagine nuove sui temi che portano richieste',
            'Due articoli di stagione e il calendario di dodici mesi del vostro settore',
            'Una seconda lingua sulle pagine principali e sulle risposte',
            'Un\'ora insieme in videochiamata per leggere i risultati',
          ],
        },
        {
          label: 'VISIBILITY COMPLETE',
          title: 'Per chi vuole essere presente anche fuori dal proprio sito',
          includes: [
            'Tutto il livello Essential',
            'La vostra presenza sui portali e sulle guide del settore e del territorio',
            'I profili che avete già, controllati e resi coerenti fra loro',
            'Due articoli di stagione in più',
            'La misura allargata a trenta domande e il confronto con due concorrenti',
            'Un\'ora insieme in videochiamata per leggere i risultati',
          ],
        },
      ],
      extras: {
        label: 'Si possono aggiungere',
        items: ['una lingua', 'una pagina o un articolo', 'cinque risposte', 'una scheda o un portale', 'un concorrente nel confronto'],
      },
    },
    workOn: {
      title: 'Su che cosa interveniamo',
      items: [
        { icon: 'code', title: 'SEO tecnica', text: 'Curiamo velocità, indicizzazione, reindirizzamenti e dati strutturati.' },
        { icon: 'chat', title: 'Contenuti che rispondono', text: 'Scriviamo risposte, FAQ e articoli partendo dalle domande vere dei vostri clienti.' },
        { icon: 'doc', title: 'Dati leggibili dalle IA', text: 'Prepariamo il file llms.txt e i dati strutturati che descrivono chi siete e che cosa fate.' },
        { icon: 'globe', title: 'Schede allineate', text: 'Portiamo le stesse informazioni su Google, Apple, Bing e TripAdvisor.' },
        { icon: 'target', title: 'Misura dei risultati', text: 'Annotiamo se comparite, in quale posizione e con quale fonte.' },
      ],
    },
    measure: {
      title: 'Come misuriamo i risultati',
      text: 'Poniamo agli assistenti AI e a Google le domande dei vostri clienti e annotiamo se comparite, in quale posizione e con quale fonte. La prima misura è compresa nel progetto, mentre con Agria Care la ripetiamo ogni mese insieme ai dati dei motori di ricerca. Nessuno può garantire una posizione su Google o una citazione in una risposta AI, quindi ci impegniamo sul lavoro consegnato e su una misura onesta.',
    },
    cases: {
      title: 'Come procediamo in base al sito che avete',
      items: [
        {
          title: 'Il sito l\'abbiamo costruito noi',
          text: 'Le basi tecniche sono già comprese nei siti e nei negozi che sviluppiamo. Questo servizio aggiunge le risposte alle domande dei clienti, i contenuti di stagione e la presenza sui portali del settore.',
        },
        {
          title: 'Il sito l\'ha costruito qualcun altro',
          text: 'Iniziamo dall\'analisi, perché dobbiamo sapere che cosa permette la piattaforma prima di proporvi un intervento e un prezzo.',
        },
        {
          title: 'Il sito non si può modificare',
          text: 'Ve lo diciamo dopo l\'analisi e vi proponiamo di rifarlo, oppure lavoriamo su schede, portali e contenuti esterni. Investire sulla visibilità di un sito chiuso non vi converrebbe.',
          link: { label: 'Sviluppo siti web', href: '/servizi/sviluppo-siti-web' },
        },
      ],
    },
    care: { label: 'AGRIA CARE · FACOLTATIVO', text: SEO.care },
    project: 'la-mora',
    projectNote: {
      title: 'Contenuti scritti per gli ospiti, per Google e per le IA',
      text: 'Per l\'Agriturismo La Mora abbiamo curato dati strutturati, llms.txt e articoli sul territorio, in un sito in quattro lingue.',
      // la striscia "In breve" del progetto compare solo qui e nella pagina progetto
      showFacts: true,
    },
    faq: [
      {
        q: 'Che differenza c\'è tra SEO, GEO e AEO?',
        a: 'La SEO riguarda i risultati di Google. La GEO e la AEO riguardano le risposte degli assistenti AI, che per citarvi devono leggere con chiarezza chi siete, che cosa offrite e per chi. Le basi tecniche sono in gran parte comuni.',
      },
      {
        q: 'Potete garantire la prima posizione su Google o una citazione su ChatGPT?',
        a: 'No, e nessuno può farlo onestamente, perché quelle scelte dipendono da Google e dagli assistenti AI. Noi rendiamo le vostre informazioni chiare e coerenti e misuriamo se la vostra presenza cambia.',
      },
      {
        q: 'Quanto tempo serve per vedere i primi risultati?',
        a: 'Le schede online e le risposte delle IA possono cambiare nel giro di qualche settimana, mentre su Google servono di solito tempi più lunghi. Per questo confrontiamo ogni misura con quella iniziale.',
      },
      {
        q: 'Quanto costa un lavoro di SEO, GEO e AEO?',
        a: `Il lavoro parte da ${prices.visibilita}. Per i siti fatti da altri si inizia dall\'analisi, che costa ${prices.analisi} e si scala dal lavoro se decidete di procedere entro 60 giorni. La cifra finale dipende dal livello, dalle lingue e da ciò che la piattaforma del sito permette di modificare.`,
      },
      {
        q: 'Lavorate anche su un sito che non avete fatto voi?',
        a: 'Sì, dopo l\'analisi iniziale, che ci dice che cosa si può modificare e quali interventi conviene fare per primi.',
      },
      {
        q: 'Dobbiamo darvi le password del sito?',
        a: 'No. Create per noi un utente con i permessi necessari, e le vostre password restano vostre. Prima di modificare qualsiasi cosa eseguiamo un backup completo.',
      },
    ],
  },
];

// Agria Care: pagina con forma propria (piani al posto dei livelli)
export const care = {
  slug: 'agria-care',
  key: 'care',
  label: 'ASSISTENZA E MANUTENZIONE',
  title: 'Agria Care',
  menuTitle: 'Assistenza e manutenzione',
  icon: 'care',
  result: 'Il piano che mantiene il sistema attivo, sicuro e aggiornato.',
  goal: 'Agria Care',
  updated: '2026-12-26',
  meta: {
    title: 'Agria Care: assistenza e manutenzione siti | Agria System',
    description:
      'Il piano mensile di assistenza per siti, e-commerce, assistenti AI e software, con aggiornamenti di sicurezza, correzione dei difetti e ore per le richieste.',
  },
  hero: {
    h1: 'Assistenza e manutenzione per siti, e-commerce, assistenti AI e software',
    sub: 'Agria Care mantiene attivi, sicuri e aggiornati gli strumenti che abbiamo costruito per voi, con un referente che li conosce e risponde quando serve una modifica.',
  },
  answer: {
    q: 'Che cos\'è Agria Care?',
    a: 'Agria Care è il piano mensile di assistenza e manutenzione per siti, e-commerce, automazioni, assistenti AI e software costruiti da Agria System. Comprende controlli, aggiornamenti e, nei livelli che le prevedono, ore per le vostre richieste. È obbligatorio con assistenti AI e software, mentre negli altri casi lo scegliete voi.',
  },
  economics: {
    title: ['Uno strumento senza manutenzione', 'può fermarsi quando ne avete più bisogno'],
    text: 'Un sito o un gestionale dipende da server, collegamenti e componenti che cambiano nel tempo. Se nessuno li controlla, un guasto si scopre quando un cliente non riesce a prenotare o a ordinare, e l\'intervento arriva in piena stagione.',
  },
  plans: {
    title: 'Un piano per ogni servizio, con livelli diversi',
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
  all: { title: 'Che cosa vale per tutti i piani', items: [CARE.ore, CARE.difetti, CARE.disdetta] },
  how: {
    title: 'Come funziona una richiesta',
    steps: [
      { title: 'Ci scrivete', text: 'Ci mandate la richiesta per email o WhatsApp, con parole vostre.' },
      { title: 'Vi risponde chi conosce il progetto', text: 'La prende in carico chi ha costruito lo strumento, senza passaggi da un centralino.' },
      { title: 'Interveniamo', text: 'Eseguiamo la modifica e vi diciamo che cosa abbiamo fatto.' },
    ],
  },
  faq: [
    { q: 'Agria Care è obbligatorio?', a: CARE.obbligo },
    {
      q: 'Quanto costa Agria Care?',
      a: 'Il canone mensile dipende dal servizio e dal livello scelto, e lo trovate scritto nella proposta prima dell\'inizio del progetto.',
    },
    { q: 'Che cosa succede se disdiciamo Agria Care?', a: CARE.disdetta },
    { q: 'Che cosa succede alle ore non usate?', a: CARE.oreNonUsate },
    { q: 'Potete seguire un sito fatto da altri?', a: CARE.sitiDiAltri },
    { q: 'Entro quanto rispondete a una richiesta?', a: CARE.tempi },
  ],
};

// Indice /servizi
export const index = {
  meta: {
    title: 'Servizi: siti, e-commerce, software e AI | Agria System',
    description:
      'Siti web, e-commerce su Shopify, assistenti AI, gestionali, SEO e assistenza per strutture ricettive, ristoranti, cantine e frantoi, divisi per obiettivo.',
  },
  updated: '2026-12-26',
  hero: {
    title: ['Servizi digitali per vendere direttamente', 'e togliere lavoro manuale'],
    sub: 'Ogni servizio risolve un problema preciso e può lavorare insieme agli altri. Potete iniziare da quello che vi serve oggi e aggiungere il resto quando avrà senso.',
  },
  servicesLabel: 'SERVIZI',
  solutions: { label: 'SOLUZIONI', title: ['Se avete già un obiettivo,', 'partite da qui'] },
  faq: [
    {
      q: 'Da quale servizio conviene partire?',
      a: 'Conviene partire dal problema che oggi vi costa di più, per esempio le commissioni ai portali, gli ordini ricopiati a mano o le telefonate ripetitive. Nella prima telefonata lo individuiamo insieme.',
    },
    {
      q: 'Dobbiamo cambiare i programmi che usiamo già?',
      a: 'No. Il gestionale fiscale, il booking engine e il channel manager restano quelli che avete. Il sito apre il sistema di prenotazione con un link o un widget, e ogni altro collegamento viene verificato prima della proposta.',
    },
    {
      q: 'Con quali piattaforme lavorate?',
      a: 'Usiamo Shopify per gli e-commerce, Stripe per i pagamenti online e WhatsApp Business per i messaggi con i clienti.',
    },
    {
      q: 'Da che cosa dipende il costo di un progetto?',
      a: 'Dipende da pagine, prodotti, lingue, funzioni e collegamenti necessari. Dopo la prima telefonata ricevete una proposta scritta con perimetro, tempi, condizioni e prezzo.',
    },
    { q: 'Di chi sono i dati e il codice?', a: `Sono della vostra azienda. ${COMMON.proprieta} ${COMMON.dominio}` },
  ],
};

// Tutte le voci (servizi + Care) per menu, tessere e modulo
export const allServices = [...services, care];
export const getService = (slug) => allServices.find((s) => s.slug === slug);
export const servicePath = (slug) => `/servizi/${slug}`;
