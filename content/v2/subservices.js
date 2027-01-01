// =====================================================================
//  SOTTO-SERVIZI v2: le pagine sotto un servizio, /servizi/<servizio>/<slug>
//  (26/12/2026). Nel megamenu compaiono sotto la voce del servizio.
//  Ogni pagina corrisponde a qualcosa che esiste nel catalogo v1.1 (codice nel
//  commento accanto allo slug): prima di aggiungerne una, serve il pacchetto.
//
//  Regole dei testi: frasi complete, registro «voi», nessun prezzo, nessun
//  numero senza fonte. Software di terzi nominati: solo Shopify, Stripe e
//  WhatsApp Business. Le promesse contrattuali arrivano da terms.js.
//
//  @typedef {Object} SubService
//  @property {string} slug
//  @property {string} parent     slug del servizio (content/v2/services.js)
//  @property {string} key        identificatore breve per gli id CTA
//  @property {string} title      voce del megamenu e delle tessere
//  @property {string} line       riga sotto la voce
//  @property {string} icon
//  @property {string} updated
//  @property {string} goal       valore del modulo (lib/contact/fields.js, SERVICES)
//  @property {string} serviceType  dati strutturati
//  @property {{title:string, description:string}} meta
//  @property {{h1:string, sub:string}} hero
//  @property {Object} scene      illustrazione (components/v2/Scene.jsx)
//  @property {{q:string, a:string}} answer   40-60 parole
//  @property {{title:string[], text:string}} economics
//  @property {{title:string, items:string[]}} includes
//  @property {{title:string, text:string}[]} steps   quattro passi
//  @property {{sector:string, text:string}[]} uses   casi per settore
//  @property {{title:string, text:string, link?:{label:string, href:string}}} advice  quando conviene altro
//  @property {{text:string, link?:{label:string, href:string}}} [proof]  un lavoro vero
//  @property {{q:string, a:string}[]} faq
// =====================================================================

import { prices } from './prices.js';
import { AI, COMMON, SECTOR, SOFTWARE } from './terms.js';

const UPDATED = '2026-12-26';
const SITI = 'sviluppo-siti-web';
const SHOP = 'sviluppo-ecommerce';
const SOFT = 'gestionali-e-software';
const CHAT = 'chatbot-e-integrazioni-ai';

export const common = {
  eyebrow: 'SERVIZIO',
  usesTitle: 'Come si usa nel vostro settore',
  stepsTitle: 'Come lavoriamo',
  proofLabel: 'UN CASO REALE',
  adviceLabel: 'QUANDO CONVIENE ALTRO',
  factsTitle: 'Che cosa vale in ogni progetto',
  siblingsTitle: 'Potrebbe servirvi anche',
  overview: 'Panoramica del servizio',
};

/** @type {SubService[]} */
export const subServices = [
  // ------------------------------------------------------------------ SITI
  {
    slug: 'restyling-sito-web', // DP-REST
    parent: SITI,
    key: 'restyling-sito',
    title: 'Restyling siti web',
    line: 'Il sito che avete già, rifatto senza perdere Google.',
    icon: 'layers',
    updated: UPDATED,
    goal: 'Restyling del sito',
    serviceType: 'Restyling di siti web con reindirizzamento dei vecchi indirizzi',
    meta: {
      title: 'Restyling sito web senza perdere posizioni | Agria System',
      description:
        'Rifacciamo il sito di hotel, agriturismi, ristoranti, cantine e frantoi: nuova grafica, testi rivisti e vecchi indirizzi reindirizzati alle pagine nuove.',
    },
    hero: {
      h1: 'Restyling del sito web, senza perdere il posizionamento su Google',
      sub: 'Rinnoviamo la grafica, riordiniamo i contenuti e colleghiamo ogni vecchia pagina a quella nuova, così chi vi trovava prima continua a trovarvi.',
    },
    scene: {
      type: 'map',
      tone: 'bosco',
      title: 'Vecchi indirizzi, pagine nuove',
      rows: [
        ['/camere.html', '/camere'],
        ['/menu.php?id=7', '/menu'],
        ['/offerte_2019', '/offerte'],
        ['/contatti-old', '/contatti'],
      ],
      note: { icon: 'check', title: 'Chi apre un vecchio link', text: 'arriva alla pagina giusta' },
    },
    answer: {
      q: 'Come si rifà un sito senza perdere il posizionamento?',
      a: 'Bisogna sapere quali pagine portano visite prima di cambiarle, conservarne i contenuti utili e reindirizzare ogni vecchio indirizzo a quello nuovo. Agria System segue questo ordine nel restyling: esame del sito attuale, nuova struttura, testi rivisti, reindirizzamenti e controllo dopo la pubblicazione, che avviene solo quando avete approvato il lavoro.',
    },
    economics: {
      title: ['Un sito vecchio allontana i clienti,', 'uno rifatto male li fa sparire da Google'],
      text: 'Un sito lento o difficile da leggere sul telefono fa perdere richieste ogni giorno. Rifarlo senza badare agli indirizzi crea però un danno diverso, perché i risultati di Google portano a pagine che non esistono più e le visite costruite negli anni si interrompono.',
    },
    includes: {
      title: 'Che cosa comprende il restyling',
      items: [
        'Una nuova grafica, progettata prima per il telefono',
        'Contenuti riorganizzati e testi rivisti, fino a 8 pagine in una lingua',
        'I reindirizzamenti dai vecchi indirizzi a quelli nuovi',
        'La SEO e la GEO di base, con sitemap e dati strutturati',
      ],
    },
    steps: [
      { title: 'Esaminiamo il sito attuale', text: 'Raccogliamo gli indirizzi delle pagine, guardiamo quali portano visite e capiamo che cosa va conservato.' },
      { title: 'Riordiniamo i contenuti', text: 'Partiamo dai testi che avete già, li rivediamo e togliamo quello che non serve più.' },
      { title: 'Costruiamo il nuovo sito', text: 'Lavoriamo su una versione separata, che vedete e approvate mentre il vecchio sito resta online.' },
      { title: 'Colleghiamo il vecchio al nuovo', text: 'Pubblichiamo, attiviamo i reindirizzamenti e controlliamo che ogni vecchio link funzioni.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Un sito nato prima degli smartphone diventa facile da leggere e da prenotare dal telefono.' },
      { sector: SECTOR.ristorazione, text: 'Il menu in PDF lascia il posto a pagine che si aprono subito, con orari e allergeni in chiaro.' },
      { sector: SECTOR.vino, text: 'Le schede dei vini e la pagina delle degustazioni tornano a rispondere a chi cerca la vostra zona.' },
      { sector: SECTOR.olio, text: 'Il racconto dell\'azienda si aggiorna e porta alla richiesta o all\'acquisto dell\'olio.' },
    ],
    advice: {
      title: 'Quando basta un intervento più piccolo',
      text: 'Se il sito si legge bene dal telefono e la piattaforma permette di modificarlo, spesso conviene migliorare testi, velocità e struttura invece di rifare tutto. Ve lo diciamo dopo averlo esaminato.',
      link: { label: 'Posizionamento su Google e AI', href: '/servizi/seo-geo-aeo' },
    },
    proof: {
      text: 'Per un agriturismo di Assisi abbiamo realizzato il nuovo sito e reindirizzato il vecchio dominio, così chi usa ancora l\'indirizzo di prima arriva a quello nuovo.',
      link: { label: 'Il progetto dell\'agriturismo di Assisi', href: '/progetti/agriturismo-la-mora' },
    },
    faq: [
      {
        q: 'Potete garantire le stesse posizioni su Google?',
        a: 'No, e nessuno può farlo seriamente. Possiamo ridurre il rischio conservando i contenuti utili e reindirizzando gli indirizzi. Nelle prime settimane qualche oscillazione è possibile, mentre Google legge le nuove pagine.',
      },
      {
        q: 'Il vecchio sito resta online durante i lavori?',
        a: 'Sì. Lavoriamo su una versione separata, che vedete e approvate prima della pubblicazione. Il passaggio avviene quando il nuovo sito è pronto.',
      },
      {
        q: 'Possiamo tenere il nostro dominio?',
        a: `Sì, il dominio non cambia. ${COMMON.dominio}`,
      },
      {
        q: 'Rifate anche siti costruiti da altri?',
        a: 'Sì. Partiamo da un accesso al sito attuale o, se non è disponibile, dalle pagine pubbliche, e vi diciamo prima di iniziare che cosa si può recuperare.',
      },
      {
        q: 'Quanto costa rifare un sito?',
        a: `Il restyling parte da ${prices.restyling}. La cifra finale dipende dal numero di pagine, dalle lingue e da quanto dei testi attuali si può conservare. Dopo l\'esame del sito ricevete una proposta scritta con prezzo, perimetro e tempi.`,
      },
    ],
  },
  {
    slug: 'landing-page', // DP-LAND
    parent: SITI,
    key: 'landing',
    title: 'Sviluppo landing page',
    line: 'Una pagina sola per un lancio, un evento o un\'offerta.',
    icon: 'target',
    updated: UPDATED,
    goal: 'Sviluppo siti web',
    serviceType: 'Sviluppo di landing page',
    meta: {
      title: 'Sviluppo landing page per eventi e offerte | Agria System',
      description:
        'Una pagina sola, veloce da telefono, con i testi scritti da noi e un modulo di richiesta, per lanciare un vino, un evento o un\'offerta di stagione.',
    },
    hero: {
      h1: 'Landing page per lanciare un prodotto, un evento o un\'offerta',
      sub: 'Una pagina sola con un solo obiettivo: far capire subito che cosa proponete e raccogliere la richiesta di chi è interessato.',
    },
    scene: {
      type: 'browser',
      tone: 'grano',
      url: 'vostrodominio.it/olio-nuovo',
      eyebrow: 'Raccolto 2026',
      title: 'L\'olio nuovo è pronto',
      text: 'Prenotate la vostra latta prima dell\'imbottigliamento.',
      button: 'Prenotate',
      note: { icon: 'inbox', title: 'Nuova richiesta', text: '6 latte da 3 litri, consegna a Bologna' },
    },
    answer: {
      q: 'Che cos\'è una landing page e quando serve?',
      a: 'Una landing page è una pagina unica costruita intorno a una sola azione, come chiedere un preventivo, prenotare un tavolo o iscriversi a un evento. Agria System la progetta, ne scrive i testi e la pubblica con un modulo di richiesta. Serve quando un sito completo sarebbe troppo, oppure quando una campagna ha bisogno di una pagina dedicata.',
    },
    economics: {
      title: ['Una campagna che porta alla home', 'disperde chi era già interessato'],
      text: 'Chi tocca un annuncio o inquadra un codice QR cerca una cosa precisa. Se arriva su una pagina generica deve trovarla da solo, e spesso rinuncia. Una pagina dedicata gli mostra subito l\'offerta, risponde ai dubbi principali e gli chiede una sola cosa.',
    },
    includes: {
      title: 'Che cosa comprende la landing page',
      items: [
        'Una pagina in una lingua, progettata prima per il telefono',
        'I testi scritti da noi e approvati da voi',
        'Un modulo di contatto o di richiesta di prenotazione',
        'La SEO e la GEO di base',
      ],
    },
    steps: [
      { title: 'Scegliamo un solo obiettivo', text: 'Decidiamo insieme quale azione deve compiere chi arriva sulla pagina, e da dove arriverà.' },
      { title: 'Scriviamo i testi', text: 'Mettiamo in ordine offerta, vantaggi, dubbi e richiesta, con parole che il vostro cliente riconosce.' },
      { title: 'Costruiamo la pagina', text: 'La vedete e la correggete insieme a noi prima che vada online.' },
      { title: 'La pubblichiamo', text: 'Va online sul vostro dominio, e il collegamento si può usare in annunci, email, social e codici QR.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Un pacchetto per il ponte, i matrimoni in struttura o l\'apertura della nuova spa.' },
      { sector: SECTOR.ristorazione, text: 'Il menu delle feste, una serata a tema o l\'apertura di un secondo locale.' },
      { sector: SECTOR.vino, text: 'La nuova annata, una verticale o un evento in cantina con i posti contati.' },
      { sector: SECTOR.olio, text: 'La prevendita dell\'olio nuovo, nelle settimane in cui viene cercato.' },
    ],
    advice: {
      title: 'Quando serve un sito completo',
      text: 'Se dovete raccontare camere, vini e servizi diversi, magari in più lingue, una pagina sola non basta. In quel caso vi proponiamo un sito professionale, e la landing resta utile per le singole campagne.',
      link: { label: 'Sviluppo siti web', href: '/servizi/sviluppo-siti-web' },
    },
    faq: [
      {
        q: 'Che differenza c\'è tra una landing page e un sito?',
        a: 'Un sito racconta tutta l\'azienda con più pagine e un menu. Una landing page parla di una cosa sola e porta a una sola azione, per questo si usa per campagne, eventi e lanci.',
      },
      {
        q: 'Possiamo avere una landing page anche se abbiamo già un sito?',
        a: 'Sì. La pubblichiamo su un indirizzo del vostro dominio, senza toccare il sito che avete. Se il sito lo abbiamo costruito noi, la landing usa la stessa grafica.',
      },
      {
        q: 'Sulla landing page si può pagare online?',
        a: 'La landing raccoglie richieste e prenotazioni. Se volete vendere e incassare direttamente dalla pagina, la soluzione adatta è un e-commerce monopagina.',
      },
      {
        q: 'Una landing page si posiziona su Google?',
        a: 'Può farlo per una ricerca molto precisa, perché la SEO di base è compresa. Il suo lavoro principale resta però convertire chi arriva da un annuncio, un\'email o un codice QR.',
      },
      {
        q: 'Quanto costa una landing page?',
        a: `Una landing page parte da ${prices.landing}. La cifra finale dipende dalle lingue e dalle funzioni che servono, ed è scritta nella proposta che ricevete dopo la prima telefonata.`,
      },
    ],
  },
  // ------------------------------------------------------------ E-COMMERCE
  {
    slug: 'restyling-ecommerce', // COM-* + COM-ADD-MIGRA
    parent: SHOP,
    key: 'restyling-shop',
    title: 'Restyling e-commerce',
    line: 'Il vostro negozio rifatto su Shopify, con i dati di sempre.',
    icon: 'layers',
    updated: UPDATED,
    goal: 'Sviluppo e-commerce',
    serviceType: 'Restyling e migrazione di e-commerce su Shopify',
    meta: {
      title: 'Restyling e-commerce e migrazione su Shopify | Agria System',
      description:
        'Rifacciamo il vostro negozio online su Shopify trasferendo prodotti, clienti e ordini e reindirizzando i vecchi indirizzi, per vendere anche da telefono.',
    },
    hero: {
      h1: 'Restyling e-commerce: un negozio nuovo con i dati che avete già',
      sub: 'Rifacciamo il vostro negozio su Shopify e trasferiamo prodotti, clienti e ordini, così ripartite da quello che avete costruito.',
    },
    scene: {
      type: 'transfer',
      tone: 'vino',
      from: { title: 'Negozio attuale', text: 'Lento da telefono' },
      to: { title: 'Nuovo negozio', text: 'Su Shopify, a vostro nome' },
      rows: ['Prodotti e fotografie', 'Clienti', 'Storico degli ordini', 'Vecchi indirizzi'],
    },
    answer: {
      q: 'In che cosa consiste il restyling di un e-commerce?',
      a: 'Consiste nel ricostruire il negozio con una grafica e un percorso d\'acquisto nuovi, conservando prodotti, clienti e ordini. Agria System lo realizza su Shopify, trasferisce i dati che la piattaforma attuale permette di esportare e reindirizza i vecchi indirizzi. Il negozio è intestato alla vostra azienda e va online solo quando lo avete approvato.',
    },
    economics: {
      title: ['Un carrello scomodo costa vendite', 'che non vedrete in nessun report'],
      text: 'Chi compra dal telefono abbandona quando la pagina è lenta, le spese compaiono all\'ultimo passaggio o il pagamento chiede troppi dati. Il cliente non vi avvisa: compra altrove. Rifare il percorso d\'acquisto serve a togliere questi ostacoli.',
    },
    includes: {
      title: 'Che cosa comprende il passaggio',
      items: [
        'Un nuovo negozio su Shopify, nel livello che serve al vostro catalogo',
        'Il trasferimento di prodotti, clienti e ordini, dove la piattaforma attuale lo permette',
        'I reindirizzamenti dai vecchi indirizzi dei prodotti',
        'Schede prodotto riviste, pagamenti e spedizioni configurati',
      ],
    },
    steps: [
      { title: 'Verifichiamo che cosa si esporta', text: 'Controlliamo la piattaforma attuale e vi scriviamo quali dati si possono trasferire.' },
      { title: 'Ridisegniamo il percorso', text: 'Dalla scheda al pagamento, togliamo i passaggi che non servono al cliente.' },
      { title: 'Costruiamo e trasferiamo', text: 'Prepariamo il nuovo negozio mentre quello attuale continua a vendere.' },
      { title: 'Facciamo il cambio', text: 'Pubblichiamo nel momento che scegliete, lontano dai periodi di maggiore vendita.' },
    ],
    uses: [
      { sector: SECTOR.vino, text: 'Le annate esaurite si archiviano, il wine club diventa un abbonamento e la maggiore età si verifica all\'ingresso.' },
      { sector: SECTOR.olio, text: 'Formati, latte e confezioni regalo diventano varianti della stessa scheda, più semplici da scegliere.' },
      { sector: SECTOR.ristorazione, text: 'Prodotti propri e confezioni si comprano senza telefonare e senza passare dalla cassa.' },
    ],
    advice: {
      title: 'Quando non serve cambiare piattaforma',
      text: 'Se il negozio attuale funziona e il problema sono poche schede o la visibilità su Google, rifarlo da zero non vi conviene. Lo guardiamo prima, e vi diciamo quale dei due casi è il vostro.',
      link: { label: 'Posizionamento su Google e AI', href: '/servizi/seo-geo-aeo' },
    },
    faq: [
      {
        q: 'Perdiamo i clienti e gli ordini passati?',
        a: 'No, se la piattaforma attuale permette di esportarli. Lo verifichiamo prima di iniziare e scriviamo nella proposta che cosa viene trasferito e che cosa no.',
      },
      {
        q: 'I clienti dovranno creare un nuovo account?',
        a: 'I dati dei clienti si trasferiscono, ma le password no, perché per sicurezza le piattaforme non permettono di esportarle. Nel nuovo negozio il cliente entra con la propria email.',
      },
      {
        q: 'Il negozio resta chiuso durante il passaggio?',
        a: 'No. Il negozio attuale continua a vendere mentre prepariamo quello nuovo, e il cambio avviene nel giorno che scegliete insieme a noi.',
      },
      {
        q: 'Perché passare a Shopify?',
        a: 'Perché pagamenti, sicurezza e aggiornamenti sono gestiti dalla piattaforma e l\'account è vostro. Potete continuare a usarlo anche se un giorno cambiate fornitore.',
      },
      {
        q: 'Quanto costa rifare un e-commerce?',
        a: 'Il costo dipende dal numero di prodotti, dalle lingue e dai dati da trasferire. A parte pagate direttamente a Shopify il piano mensile e le commissioni sui pagamenti.',
      },
    ],
  },
  {
    slug: 'ecommerce-monopagina', // COM-BASIC
    parent: SHOP,
    key: 'monopagina',
    title: 'E-commerce monopagina',
    line: 'Un prodotto, una pagina, un pagamento veloce.',
    icon: 'card',
    updated: UPDATED,
    goal: 'Sviluppo e-commerce',
    serviceType: 'Sviluppo di e-commerce monopagina e monoprodotto',
    meta: {
      title: 'E-commerce monopagina per un solo prodotto | Agria System',
      description:
        'Una pagina che racconta il prodotto e lo vende, con pagamento e spedizione già configurati su Shopify: per un vino, un olio o un\'edizione limitata.',
    },
    hero: {
      h1: 'E-commerce monopagina per vendere un solo prodotto, bene',
      sub: 'Il cliente legge, sceglie la quantità e paga nella stessa pagina. Dietro c\'è un negozio Shopify completo, intestato a voi.',
    },
    scene: {
      type: 'shop',
      tone: 'olio',
      product: 'Olio extravergine, raccolto 2026',
      detail: 'Latta da 3 litri',
      options: ['1 litro', '3 litri', '5 litri'],
      button: 'Acquistate',
      note: { icon: 'card', title: 'Pagamento ricevuto', text: 'Ordine pronto per il corriere' },
    },
    answer: {
      q: 'Che cos\'è un e-commerce monopagina?',
      a: 'È un negozio online che presenta e vende un prodotto, o pochissimi, in una sola pagina. Il cliente legge, sceglie formato e quantità e paga senza passare da un catalogo. Agria System lo costruisce su Shopify, con pagamenti e spedizioni configurati, e lo può ampliare quando i prodotti aumentano, senza ricominciare da capo.',
    },
    economics: {
      title: ['Un catalogo intero per un solo prodotto', 'complica l\'acquisto e costa di più'],
      text: 'Chi vende una sola etichetta, l\'olio della stagione o una confezione regalo non ha bisogno di categorie, filtri e decine di pagine. Ogni passaggio in più tra la curiosità e il pagamento è un\'occasione per rinunciare.',
    },
    includes: {
      title: 'Che cosa comprende il negozio',
      items: [
        'Una pagina principale costruita intorno al prodotto, con i testi scritti da noi',
        'Pagamenti online e spedizioni in Italia già configurati',
        'La verifica della maggiore età, se vendete vino',
        'Un\'ora di formazione per gestire ordini e disponibilità',
      ],
    },
    steps: [
      { title: 'Partiamo dal prodotto', text: 'Capiamo a chi si rivolge, che cosa lo distingue e quali domande fa chi sta per comprarlo.' },
      { title: 'Scriviamo la pagina', text: 'Racconto, formati, spedizione e risposte ai dubbi stanno nell\'ordine in cui servono al cliente.' },
      { title: 'Configuriamo la vendita', text: 'Impostiamo pagamenti, tariffe e zone di spedizione nel vostro account Shopify.' },
      { title: 'Apriamo il negozio', text: 'Facciamo insieme un ordine di prova e vi mostriamo come seguire quelli veri.' },
    ],
    uses: [
      { sector: SECTOR.olio, text: 'L\'olio appena franto si vende nelle settimane di raccolta, poi la pagina mostra quando torna disponibile.' },
      { sector: SECTOR.vino, text: 'Una riserva, un magnum numerato o una cassa mista per le feste.' },
      { sector: SECTOR.ristorazione, text: 'Il panettone della casa, un condimento o la confezione regalo di Natale.' },
      { sector: SECTOR.ricettive, text: 'Il buono regalo per un soggiorno o per una giornata in spa.' },
    ],
    advice: {
      title: 'Quando serve un negozio vero e proprio',
      text: 'Se avete molte etichette, clienti professionali o volete vendere all\'estero, una pagina sola diventa stretta. La base è la stessa, quindi potete iniziare così e passare a un catalogo più avanti.',
      link: { label: 'Sviluppo e-commerce', href: '/servizi/sviluppo-ecommerce' },
    },
    faq: [
      {
        q: 'Possiamo aggiungere altri prodotti in seguito?',
        a: 'Sì. Dietro la pagina c\'è un negozio Shopify completo, quindi si possono aggiungere prodotti, categorie e lingue senza rifare il lavoro già fatto.',
      },
      {
        q: 'Che differenza c\'è con una landing page?',
        a: 'La landing page raccoglie richieste, mentre l\'e-commerce monopagina incassa il pagamento e registra l\'ordine. Se dovete spedire un prodotto vi serve il secondo.',
      },
      {
        q: 'Quali pagamenti si possono accettare?',
        a: 'Carte e portafogli digitali tramite Shopify, e PayPal. Gli incassi arrivano sul vostro conto, perché l\'account è intestato alla vostra azienda.',
      },
      {
        q: 'Possiamo vendere buoni regalo?',
        a: 'Sì. Il cliente compra il buono online e lo riceve per email, e voi lo riconoscete quando viene usato. Le condizioni di utilizzo le stabilite voi.',
      },
      {
        q: 'Quanto costa un e-commerce monopagina?',
        a: `Parte da ${prices.shop} ed è il modo più contenuto di iniziare a vendere online. A parte ci sono il piano mensile di Shopify e le commissioni sui pagamenti.`,
      },
    ],
  },
  // ---------------------------------------------------------------- SOFTWARE
  {
    slug: 'software-su-misura', // SW-ESS, SW-COMP, SW-CUSTOM
    parent: SOFT,
    key: 'software-dedicato',
    title: 'Sviluppo software su misura',
    line: 'Un programma costruito sul modo in cui lavorate.',
    icon: 'code',
    updated: UPDATED,
    goal: 'Gestionali e software',
    serviceType: 'Sviluppo di software su misura',
    meta: {
      title: 'Software su misura per hotel, cantine e frantoi | Agria System',
      description:
        'Progettiamo e sviluppiamo software su misura per hotel, ristoranti, cantine e frantoi, partendo dall\'analisi del lavoro e collegandoci ai programmi che usate.',
    },
    hero: {
      h1: 'Sviluppo di software su misura per il lavoro che nessun programma copre',
      sub: 'Quando i programmi in commercio vi obbligano a cambiare metodo, ne costruiamo uno che segue il vostro, e il codice diventa vostro al saldo.',
    },
    scene: {
      type: 'table',
      tone: 'notte',
      title: 'Conferimenti di oggi',
      columns: ['Cliente', 'Quantità', 'Stato'],
      rows: [
        ['Az. Agr. Rossi', '840 kg', 'In lavorazione'],
        ['Podere Belvedere', '1.250 kg', 'Prenotato'],
        ['Fratelli Conti', '610 kg', 'Pronto'],
      ],
      note: { icon: 'doc', title: 'Ricevuta in PDF', text: 'creata dalla scheda, senza ricopiare' },
    },
    answer: {
      q: 'Che cos\'è un software su misura?',
      a: 'È un programma progettato intorno ai processi di una singola azienda, invece di adattare l\'azienda a un prodotto già pronto. Agria System lo sviluppa per strutture ricettive, ristoranti, cantine e frantoi: analizza il lavoro, scrive il perimetro, costruisce lo strumento e forma chi lo userà. Dati e codice appartengono al cliente.',
    },
    economics: {
      title: ['Un programma che non segue il vostro lavoro', 'si paga due volte'],
      text: 'La prima è il canone, la seconda sono i fogli Excel e i messaggi che le persone continuano a usare perché il programma non prevede il loro caso. Uno strumento costruito sul processo vero elimina il doppio lavoro invece di aggiungerne altro.',
    },
    includes: {
      title: 'Che cosa può comprendere',
      items: [
        'L\'analisi dei processi, con il perimetro scritto prima di sviluppare',
        'Schede, elenchi, ricerche, documenti in PDF ed esportazioni in Excel',
        'Accessi personali, con ruoli e permessi diversi per reparto',
        'Collegamenti con i sistemi che usate già, se hanno API documentate',
      ],
    },
    steps: [
      { title: 'Osserviamo il lavoro', text: 'Parliamo con chi lo svolge e disegniamo i passaggi, compresi quelli che nessuno ha mai scritto.' },
      { title: 'Definiamo il perimetro', text: 'Mettiamo nero su bianco che cosa farà il programma, in quali tempi e con quali condizioni.' },
      { title: 'Sviluppiamo a tappe', text: 'Vedete il programma crescere e lo provate sui vostri casi prima che sia finito.' },
      { title: 'Formiamo e manteniamo', text: 'Insegniamo a usarlo in videochiamata e lo teniamo aggiornato con Agria Care.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Esperienze, transfer, turni e fornitori si gestiscono accanto al sistema di prenotazione, senza sostituirlo.' },
      { sector: SECTOR.ristorazione, text: 'Menu, allergeni, eventi e tavolate si aggiornano da un solo pannello.' },
      { sector: SECTOR.vino, text: 'Ordini degli agenti, degustazioni e disponibilità stanno nello stesso posto.' },
      { sector: SECTOR.olio, text: 'Prenotazioni della molitura, conferimenti e ritiri si seguono per cliente e per data.' },
    ],
    advice: {
      title: 'Quando un programma già pronto basta',
      text: 'Contabilità, fatture elettroniche e registro SIAN hanno già ottimi programmi, e rifarli non vi conviene. Costruiamo quello che manca intorno a loro, e se un prodotto in commercio risolve il vostro caso ve lo diciamo.',
    },
    proof: {
      text: 'Per un ristorante di Milano abbiamo costruito il pannello con cui il titolare aggiorna piatti e allergeni dal telefono, insieme sul sito e sul menu al tavolo.',
      link: { label: 'Il progetto del ristorante di Milano', href: '/progetti/il-ristorantino-della-carne' },
    },
    faq: [
      {
        q: 'Quanto costa un software su misura?',
        a: `Un software parte da ${prices.software}, con Agria Care compreso per tre mesi e poi da ${prices.careSoftware} al mese. La cifra finale dipende da quanti processi copre, da quante persone lo usano e dai collegamenti. L\'analisi iniziale serve a definirla con precisione, e per i progetti più grandi si può pagare a tappe.`,
      },
      {
        q: 'Quanto tempo serve per svilupparlo?',
        a: 'Dipende dal perimetro. Uno strumento per un solo processo è molto più rapido di un sistema per più reparti, e la data di consegna è scritta nella proposta.',
      },
      {
        q: 'Il codice sorgente è nostro?',
        a: `Sì. ${COMMON.proprieta} Potete affidarlo anche ad altri, se un giorno lo vorrete.`,
      },
      {
        q: 'Si può iniziare in piccolo?',
        a: 'Sì, ed è il modo che consigliamo. Si parte dal processo che oggi vi costa di più e si aggiungono gli altri quando il primo funziona.',
      },
      {
        q: 'Che cosa succede dopo la consegna?',
        a: SOFTWARE.care,
      },
    ],
  },
  {
    slug: 'sviluppo-crm', // SW-COMP, SW-CUSTOM, SW-ADD-CRM
    parent: SOFT,
    key: 'crm',
    title: 'Sviluppo CRM',
    line: 'Clienti, trattative e richiami in un solo posto.',
    icon: 'users',
    updated: UPDATED,
    goal: 'Gestionali e software',
    serviceType: 'Sviluppo e configurazione di CRM',
    meta: {
      title: 'Sviluppo CRM per cantine, hotel e ristoranti | Agria System',
      description:
        'Costruiamo o configuriamo il CRM che raccoglie clienti, richieste, ordini e richiami, collegato al sito e ai canali da cui i clienti vi scrivono ogni giorno.',
    },
    hero: {
      h1: 'Sviluppo CRM: ogni cliente, ogni richiesta e ogni richiamo in un solo posto',
      sub: 'Costruiamo il CRM intorno al vostro modo di vendere, oppure configuriamo quello che avete già e che nessuno usa.',
    },
    scene: {
      type: 'table',
      tone: 'bosco',
      title: 'Da richiamare oggi',
      columns: ['Cliente', 'Richiesta', 'Prossimo passo'],
      rows: [
        ['Enoteca del Corso', 'Listino 2027', 'Chiamata alle 10'],
        ['Hotel Miralago', '120 bottiglie', 'Offerta da inviare'],
        ['Famiglia Weber', 'Visita in cantina', 'Confermata'],
      ],
      note: { icon: 'users', title: 'Nuovo contatto dal sito', text: 'già assegnato a chi lo segue' },
    },
    answer: {
      q: 'A che cosa serve un CRM?',
      a: 'Un CRM raccoglie in un solo posto i clienti, le loro richieste e quello che vi siete detti, e ricorda a chi vende il passo successivo. Agria System sviluppa CRM per cantine, strutture ricettive, ristoranti e frantoi e li collega al sito, così ogni richiesta diventa un contatto assegnato a una persona.',
    },
    economics: {
      title: ['Il cliente perso non protesta,', 'semplicemente nessuno lo ha richiamato'],
      text: 'Quando i contatti vivono in un\'agenda, in una casella di posta e nella memoria di chi vende, basta un\'assenza per perdere una trattativa. Un CRM rende visibile ogni richiesta aperta e chi se ne sta occupando.',
    },
    includes: {
      title: 'Che cosa può comprendere',
      items: [
        'Schede di clienti e aziende con storico, note e documenti',
        'Trattative divise per fase, con promemoria per il richiamo',
        'L\'arrivo automatico dei contatti dal modulo del sito',
        'Elenchi, filtri e report esportabili in Excel',
      ],
    },
    steps: [
      { title: 'Disegniamo le vostre fasi', text: 'Capiamo come nasce una vendita da voi e dove oggi si perdono i contatti.' },
      { title: 'Scegliamo la strada', text: 'Decidiamo se conviene configurare il CRM che avete o costruirne uno più semplice.' },
      { title: 'Importiamo i contatti', text: 'Ripuliamo gli elenchi, togliamo i doppioni e li carichiamo nel nuovo strumento.' },
      { title: 'Colleghiamo i canali', text: 'Le richieste del sito entrano da sole e le notifiche arrivano a chi deve rispondere.' },
    ],
    uses: [
      { sector: SECTOR.vino, text: 'Enoteche, ristoranti e importatori hanno listino, ordini passati e data del prossimo contatto.' },
      { sector: SECTOR.ricettive, text: 'Gruppi, matrimoni e aziende si seguono dalla prima email al contratto.' },
      { sector: SECTOR.ristorazione, text: 'Eventi, tavolate e clienti abituali restano in ordine anche quando cambia chi risponde.' },
      { sector: SECTOR.olio, text: 'Negozi e privati ricevono la proposta giusta quando arriva l\'olio nuovo.' },
    ],
    advice: {
      title: 'Quando conviene configurare quello che avete',
      text: 'Se pagate già un CRM e il problema è che nessuno lo usa, spesso basta semplificarlo: meno campi, viste chiare, contatti importati bene. È un lavoro più breve, e ve lo proponiamo per primo.',
    },
    proof: {
      text: 'Il CRM con cui lavora il nostro reparto commerciale lo abbiamo progettato e sviluppato internamente: raccoglie i contatti dal sito, organizza le chiamate e segue ogni proposta fino al pagamento.',
    },
    faq: [
      {
        q: 'Meglio un CRM già pronto o uno sviluppato per noi?',
        a: 'Un prodotto già pronto conviene quando le vostre fasi di vendita sono standard. Uno sviluppato per voi conviene quando dovete unire ordini, visite, listini e agenti, oppure quando quello in uso è troppo complicato per chi lavora.',
      },
      {
        q: 'Potete configurare il CRM che usiamo già?',
        a: 'Sì. Sistemiamo campi, fasi, viste, importazione dei contatti e due automazioni, così il gruppo di lavoro ritrova solo quello che gli serve.',
      },
      {
        q: 'Il CRM si collega al sito e a WhatsApp?',
        a: 'I contatti dal modulo del sito arrivano in automatico. Per WhatsApp il collegamento passa da WhatsApp Business e si valuta caso per caso, prima della proposta.',
      },
      {
        q: 'I dati dei clienti restano nostri?',
        a: `Sì. ${SOFTWARE.export}`,
      },
      {
        q: 'Il CRM si usa anche dal telefono?',
        a: 'Sì, le schede e i richiami si aprono dal browser del telefono, così chi è in giro dai clienti trova le stesse informazioni di chi è in ufficio.',
      },
    ],
  },
  {
    slug: 'portale-clienti', // SW-COMP, SW-CUSTOM
    parent: SOFT,
    key: 'portale',
    title: 'Portali e aree riservate',
    line: 'Clienti, agenti e fornitori entrano e fanno da soli.',
    icon: 'key',
    updated: UPDATED,
    goal: 'Gestionali e software',
    serviceType: 'Sviluppo di portali clienti e aree riservate',
    meta: {
      title: 'Portali clienti e aree riservate per aziende | Agria System',
      description:
        'Un accesso riservato dove clienti, agenti e fornitori trovano documenti, ordini e disponibilità aggiornati, senza telefonare e senza aspettare una risposta.',
    },
    hero: {
      h1: 'Portali e aree riservate per clienti, agenti e fornitori',
      sub: 'Ognuno entra con il proprio accesso e trova ordini, documenti e disponibilità aggiornati, senza doverveli chiedere.',
    },
    scene: {
      type: 'table',
      tone: 'vino',
      title: 'Area riservata · Trattoria del Porto',
      columns: ['Documento', 'Data', 'Stato'],
      rows: [
        ['Ordine 1048', '12 marzo', 'Spedito'],
        ['Listino riservato', '1 marzo', 'Aggiornato'],
        ['Scheda tecnica', '1 marzo', 'Scaricabile'],
      ],
      note: { icon: 'key', title: 'Accesso personale', text: 'ognuno vede solo i propri dati' },
    },
    answer: {
      q: 'Che cos\'è un portale clienti?',
      a: 'È un\'area del sito protetta da un accesso personale, dove un cliente, un agente o un fornitore trova le informazioni che lo riguardano: ordini, listini, documenti, disponibilità. Agria System sviluppa portali per cantine, frantoi, strutture ricettive e ristoranti e stabilisce con voi che cosa può vedere e fare ogni tipo di utente.',
    },
    economics: {
      title: ['Ogni telefonata per un documento', 'interrompe due persone'],
      text: 'Un agente chiede la disponibilità, un ristorante il listino aggiornato, un fornitore lo stato di un ritiro. Sono risposte brevi, ma qualcuno deve fermarsi per cercarle. Con un accesso riservato la risposta è già lì, a qualsiasi ora.',
    },
    includes: {
      title: 'Che cosa può comprendere',
      items: [
        'Accessi personali con permessi diversi per clienti, agenti e fornitori',
        'Documenti, listini e schede tecniche sempre nella versione giusta',
        'Ordini e richieste inviati dal portale, con lo stato aggiornato',
        'Un pannello interno da cui decidete chi vede che cosa',
      ],
    },
    steps: [
      { title: 'Elenchiamo le richieste ricorrenti', text: 'Partiamo da ciò che oggi vi chiedono per telefono o per email.' },
      { title: 'Definiamo gli accessi', text: 'Stabiliamo insieme che cosa può vedere, scaricare o inviare ogni tipo di utente.' },
      { title: 'Costruiamo il portale', text: 'Lo provate con pochi clienti scelti prima di aprirlo a tutti.' },
      { title: 'Invitiamo gli utenti', text: 'Prepariamo gli accessi e i messaggi di invito, e formiamo chi li gestirà.' },
    ],
    uses: [
      { sector: SECTOR.vino, text: 'Agenti e importatori scaricano schede e listini e vedono le etichette disponibili.' },
      { sector: SECTOR.olio, text: 'Chi conferisce le olive ritrova quantità, date e documenti della propria campagna.' },
      { sector: SECTOR.ricettive, text: 'Gruppi e tour operator seguono contratti, liste ospiti e scadenze in un solo posto.' },
      { sector: SECTOR.ristorazione, text: 'Chi organizza un evento approva menu, numeri e orari senza decine di email.' },
    ],
    advice: {
      title: 'Quando basta un listino riservato',
      text: 'Se vi serve soltanto far ordinare ristoranti ed enoteche a prezzi dedicati, un portale è più del necessario. Il listino riservato di un e-commerce fa lo stesso lavoro, e lo fa prima.',
      link: { label: 'Vendere a privati e ristoranti', href: '/soluzioni/vendita-online-e-horeca' },
    },
    faq: [
      {
        q: 'I dati di un cliente possono essere visti da un altro?',
        a: 'No. Ogni utente entra con il proprio accesso e il sistema mostra solo i dati collegati a lui. I permessi si decidono all\'inizio e li potete modificare dal pannello.',
      },
      {
        q: 'Il portale si può collegare al gestionale che usiamo?',
        a: 'Si può quando il gestionale mette a disposizione API documentate, e lo verifichiamo prima della proposta. In caso contrario documenti e disponibilità si caricano dal pannello.',
      },
      {
        q: 'Serve un\'app da scaricare?',
        a: 'No. Il portale si apre dal browser, su computer e telefono, e non richiede installazioni ai vostri clienti.',
      },
      {
        q: 'Possiamo aprirlo solo ad alcuni clienti?',
        a: 'Sì. Gli accessi li create voi, uno per uno, e potete sospenderli in qualsiasi momento.',
      },
      {
        q: 'Quanto costa un portale clienti?',
        a: 'Dipende dai tipi di utente, dalle funzioni e dai collegamenti. Dopo l\'analisi ricevete una proposta scritta con prezzo, perimetro e tempi.',
      },
    ],
  },
  {
    slug: 'web-app', // SW-ESS, SW-COMP
    parent: SOFT,
    key: 'web-app',
    title: 'Sviluppo web app',
    line: 'Funziona come un\'app, senza passare dagli store.',
    icon: 'phone',
    updated: UPDATED,
    goal: 'Gestionali e software',
    serviceType: 'Sviluppo di web app',
    meta: {
      title: 'Sviluppo web app per ristoranti e hotel | Agria System',
      description:
        'Menu digitali, pannelli e strumenti di lavoro che si aprono dal telefono come un\'app, senza store né installazioni, per ristoranti, hotel, cantine e frantoi.',
    },
    hero: {
      h1: 'Sviluppo web app che si aprono dal telefono, senza store',
      sub: 'I vostri clienti inquadrano un codice, il vostro gruppo di lavoro tocca un\'icona, e tutti usano sempre l\'ultima versione.',
    },
    scene: {
      type: 'phone',
      tone: 'terra',
      title: 'Menu della sera',
      rows: [
        ['Tagliatelle al ragù', 'Glutine, uova'],
        ['Tagliata di manzo', 'Senza glutine'],
        ['Crostata della casa', 'Esaurita'],
      ],
      note: { icon: 'click', title: 'Piatto esaurito', text: 'aggiornato dalla cucina con un tocco' },
    },
    answer: {
      q: 'Che cos\'è una web app?',
      a: 'È un\'applicazione che si apre da un indirizzo o da un codice QR e funziona nel browser del telefono o del computer, come un\'app ma senza installazione. Agria System sviluppa web app per ristoranti, strutture ricettive, cantine e frantoi, dal menu digitale agli strumenti con cui il personale lavora ogni giorno.',
    },
    economics: {
      title: ['Un\'app negli store costa di più,', 'e molti clienti non la scaricano'],
      text: 'Un\'app tradizionale va sviluppata per due sistemi, approvata dagli store e aggiornata da ogni utente. Per un ospite che resta tre notti, o per un cliente seduto al tavolo, scaricarla è un ostacolo. Una web app si apre subito.',
    },
    includes: {
      title: 'Che cosa può comprendere',
      items: [
        'Un\'interfaccia progettata per il telefono, con la grafica della vostra azienda',
        'Un codice QR o un\'icona sulla schermata principale per aprirla',
        'Un pannello da cui aggiornate i contenuti in autonomia',
        'Accessi riservati, quando la usa soltanto il personale',
      ],
    },
    steps: [
      { title: 'Capiamo chi la userà', text: 'Un cliente al tavolo e un cameriere in servizio hanno bisogni diversi, e partiamo da lì.' },
      { title: 'Disegniamo le schermate', text: 'Le vedete e le correggete prima che inizi lo sviluppo.' },
      { title: 'Sviluppiamo e proviamo', text: 'La provate sui telefoni veri, nei luoghi in cui verrà usata.' },
      { title: 'La mettiamo al lavoro', text: 'Prepariamo codici QR e accessi, e la teniamo aggiornata con Agria Care.' },
    ],
    uses: [
      { sector: SECTOR.ristorazione, text: 'Il menu al tavolo mostra piatti, allergeni e lingue, e si aggiorna dal telefono del titolare.' },
      { sector: SECTOR.ricettive, text: 'La guida della struttura raccoglie orari, servizi e consigli sulla zona, nella lingua dell\'ospite.' },
      { sector: SECTOR.vino, text: 'Chi accoglie i visitatori registra gruppi, degustazioni e ordini mentre cammina in cantina.' },
      { sector: SECTOR.olio, text: 'Il peso delle olive si inserisce al momento dello scarico, non la sera in ufficio.' },
    ],
    advice: {
      title: 'Quando serve un\'app negli store',
      text: 'Un\'app tradizionale ha senso se dovete usare funzioni particolari del telefono o lavorare a lungo senza connessione. È un progetto diverso, più lungo e costoso, e prima di consigliarvelo verifichiamo che serva davvero.',
    },
    proof: {
      text: 'In un ristorante di Milano i clienti inquadrano il QR e leggono il menu in cinque lingue, con gli allergeni che il titolare aggiorna dal telefono.',
      link: { label: 'Il progetto del ristorante di Milano', href: '/progetti/il-ristorantino-della-carne' },
    },
    faq: [
      {
        q: 'Che differenza c\'è tra una web app e un\'app normale?',
        a: 'Un\'app normale si scarica dallo store e va aggiornata da ogni utente. Una web app si apre dal browser, è sempre nell\'ultima versione e funziona allo stesso modo su iPhone, Android e computer.',
      },
      {
        q: 'Si può mettere l\'icona sul telefono?',
        a: 'Sì. Chi la usa spesso può aggiungerla alla schermata principale e aprirla con un tocco, come le altre app.',
      },
      {
        q: 'Funziona senza connessione?',
        a: 'In genere serve la connessione. Se alcune funzioni devono restare disponibili anche senza rete lo valutiamo durante l\'analisi, perché cambia il lavoro da fare.',
      },
      {
        q: 'Chi aggiorna i contenuti?',
        a: 'Voi, da un pannello semplice pensato per il telefono. La formazione è compresa, e per le modifiche più grandi ci siamo noi.',
      },
      {
        q: 'Quanto costa sviluppare una web app?',
        a: 'Dipende da schermate, utenti e funzioni. Costa in genere meno di un\'app per gli store, perché si sviluppa una volta sola, e il prezzo è scritto nella proposta.',
      },
    ],
  },
  // ---------------------------------------------------------------------- AI
  {
    slug: 'chatbot-ai', // AUT-ESS (canale: sito)
    parent: CHAT,
    key: 'chatbot',
    title: 'Realizzazione chatbot AI',
    line: 'Risponde ai clienti sul vostro sito, a ogni ora.',
    icon: 'chat',
    updated: UPDATED,
    goal: 'Chatbot e integrazioni AI',
    serviceType: 'Realizzazione di chatbot AI per siti web',
    meta: {
      title: 'Realizzazione chatbot AI per hotel e cantine | Agria System',
      description:
        'Un chatbot AI sul vostro sito risponde ai clienti nella loro lingua con le informazioni che avete approvato, e passa a una persona le richieste importanti.',
    },
    hero: {
      h1: 'Realizzazione di chatbot AI per hotel, ristoranti, cantine e frantoi',
      sub: 'Il chatbot conosce la vostra azienda, risponde sul sito a ogni ora e passa la conversazione a voi quando serve una persona.',
    },
    scene: {
      type: 'chat',
      tone: 'bosco',
      channel: 'Assistente sul sito',
      messages: [
        { me: true, text: 'Haben Sie am 14. Juni noch ein Zimmer frei? Wir reisen mit Hund.' },
        { text: 'Ja, Hunde sind willkommen. Soll ich Ihre Anfrage für zwei Nächte vorbereiten?' },
      ],
      card: { icon: 'inbox', title: 'Richiesta raccolta', text: '14 giugno, due notti, con cane. Da confermare.' },
    },
    answer: {
      q: 'Come funziona un chatbot AI per un\'azienda?',
      a: 'Il chatbot legge la domanda del cliente, cerca la risposta nelle informazioni che avete approvato e risponde nella sua lingua. Agria System lo realizza per strutture ricettive, ristoranti, cantine e frantoi, lo prova su 30 domande vere prima della consegna e stabilisce con voi quando deve fermarsi e passare la parola a una persona.',
    },
    economics: {
      title: ['Chi scrive di sera', 'spesso prenota da chi gli risponde per primo'],
      text: 'Orari, animali, parcheggio, allergeni, spedizioni: molte domande sono sempre le stesse, e arrivano quando siete occupati o chiusi. Una risposta immediata trattiene il cliente sul vostro sito, e a voi restano le conversazioni in cui servite davvero.',
    },
    includes: {
      title: 'Che cosa comprende il chatbot',
      items: [
        'Una base di conoscenza fino a 15 documenti, scritta e approvata con voi',
        'Un canale a scelta, sito oppure WhatsApp',
        'Il passaggio a una persona, con la conversazione già pronta da leggere',
        'Un tetto di spesa mensile e la prova su 30 domande vere',
      ],
    },
    steps: [
      { title: 'Raccogliamo le domande vere', text: 'Partiamo da email, messaggi e telefonate, non da un elenco immaginato.' },
      { title: 'Scriviamo le risposte', text: 'Prepariamo la base di conoscenza, e voi controllate ogni informazione.' },
      { title: 'Lo proviamo insieme', text: 'Il chatbot risponde a 30 domande vere e correggiamo quello che non va prima della pubblicazione.' },
      { title: 'Lo teniamo sotto controllo', text: 'Con Agria Care controlliamo collegamenti e spesa e aggiorniamo il modello quando serve.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Risponde su camere, colazione, animali e dintorni, e raccoglie le richieste di soggiorno.' },
      { sector: SECTOR.ristorazione, text: 'Spiega orari, allergeni e menu mentre la sala è piena, e indica come prenotare.' },
      { sector: SECTOR.vino, text: 'Racconta vini e visite, propone gli orari delle degustazioni e chiarisce le spedizioni.' },
      { sector: SECTOR.olio, text: 'Aiuta a scegliere formato e quantità e dice quando arriva l\'olio nuovo.' },
    ],
    advice: {
      title: 'Quando non vi serve un chatbot',
      text: 'Se ricevete poche domande al giorno, una buona pagina di risposte sul sito fa quasi lo stesso lavoro con una spesa molto minore. Il chatbot conviene quando le richieste sono tante, in più lingue o fuori orario.',
    },
    proof: {
      text: 'Sul sito di un agriturismo di Assisi un concierge AI risponde alle domande degli ospiti su camere, servizi e dintorni.',
      link: { label: 'Il progetto dell\'agriturismo di Assisi', href: '/progetti/agriturismo-la-mora' },
    },
    faq: [
      {
        q: 'Il chatbot può inventare una risposta?',
        a: 'Il rischio esiste con qualsiasi intelligenza artificiale. Lo riduciamo limitando il chatbot alle informazioni approvate, provandolo su domande vere e facendogli passare a voi ciò che non conosce.',
      },
      {
        q: 'Il cliente sa che sta parlando con un\'intelligenza artificiale?',
        a: 'Sì. Il chatbot si presenta come assistente automatico, come richiedono le regole europee sulla trasparenza, e in qualsiasi momento il cliente può chiedere di parlare con una persona.',
      },
      {
        q: 'In quante lingue può rispondere?',
        a: 'Le lingue si scelgono all\'inizio, in base ai vostri clienti, e si possono aggiungere in seguito.',
      },
      {
        q: 'Il chatbot funziona sul sito che abbiamo già?',
        a: 'Nella maggior parte dei casi sì, perché si aggiunge con poche righe di codice. Serve un accesso al sito, e lo verifichiamo prima di iniziare.',
      },
      {
        q: 'Quanto costa un chatbot AI?',
        a: `Un chatbot AI parte da ${prices.assistente}. La cifra finale dipende da canali, documenti e collegamenti. ${AI.consumi} Agria Care è necessario: i primi tre mesi sono compresi nel progetto, poi parte da ${prices.careAssistente} al mese.`,
      },
    ],
  },
  {
    slug: 'chatbot-whatsapp', // AUT-ESS (canale: WhatsApp)
    parent: CHAT,
    key: 'whatsapp',
    title: 'Chatbot per WhatsApp',
    line: 'Risponde dove i clienti vi scrivono già.',
    icon: 'message',
    updated: UPDATED,
    goal: 'Chatbot e integrazioni AI',
    serviceType: 'Sviluppo di chatbot AI per WhatsApp Business',
    meta: {
      title: 'Chatbot WhatsApp per prenotazioni e richieste | Agria System',
      description:
        'Un assistente AI risponde su WhatsApp Business alle domande dei clienti, raccoglie prenotazioni e ordini e vi avvisa quando la conversazione richiede voi.',
    },
    hero: {
      h1: 'Chatbot WhatsApp per rispondere a prenotazioni e richieste',
      sub: 'I clienti scrivono dove sono già abituati a farlo, l\'assistente risponde subito e voi entrate nella conversazione quando volete.',
    },
    scene: {
      type: 'chat',
      tone: 'grano',
      channel: 'WhatsApp Business',
      messages: [
        { me: true, text: 'Ciao, avete posto sabato sera per 8? Una persona è celiaca.' },
        { text: 'Buonasera! Per otto persone passo la richiesta al ristorante. Il menu senza glutine c\'è: le mando i piatti?' },
      ],
      card: { icon: 'calendar', title: 'Tavolo da confermare', text: 'Sabato, 8 persone, una senza glutine.' },
    },
    answer: {
      q: 'Come funziona un chatbot su WhatsApp?',
      a: 'Il cliente scrive al numero WhatsApp Business dell\'azienda e l\'assistente AI risponde con le informazioni che avete approvato. Raccoglie date, persone e richieste particolari, poi avvisa chi deve confermare. Agria System configura l\'account a nome vostro, prepara l\'assistente e lo prova su 30 domande vere prima di attivarlo.',
    },
    economics: {
      title: ['Un messaggio senza risposta', 'è un cliente che scrive al successivo'],
      text: 'Su WhatsApp ci si aspetta una risposta in pochi minuti, anche durante il servizio o la sera tardi. Tenere sempre il telefono in mano toglie attenzione ai clienti che avete davanti, e non rispondere la toglie a quelli che stanno per arrivare.',
    },
    includes: {
      title: 'Che cosa comprende',
      items: [
        'L\'account WhatsApp Business intestato alla vostra azienda',
        'L\'assistente AI con una base di conoscenza fino a 15 documenti',
        'Un avviso quando una conversazione ha bisogno di voi',
        'Il tetto di spesa mensile, con un messaggio prima di raggiungerlo',
      ],
    },
    steps: [
      { title: 'Prepariamo l\'account', text: 'Configuriamo WhatsApp Business e seguiamo con voi la verifica dell\'azienda richiesta da Meta.' },
      { title: 'Scriviamo le regole', text: 'Decidiamo che cosa può dire l\'assistente, che cosa deve chiedere e quando deve fermarsi.' },
      { title: 'Lo proviamo', text: 'Gli scriviamo come farebbero i vostri clienti, compresi errori di battitura e messaggi a metà.' },
      { title: 'Lo attiviamo', text: 'Restate liberi di rispondere di persona in qualsiasi conversazione.' },
    ],
    uses: [
      { sector: SECTOR.ristorazione, text: 'Raccoglie prenotazioni e tavolate, risponde sugli allergeni e manda il collegamento al menu.' },
      { sector: SECTOR.ricettive, text: 'Risponde prima e durante il soggiorno su orari, indicazioni e servizi della struttura.' },
      { sector: SECTOR.vino, text: 'Fissa le richieste di visita e informa sulle spedizioni in corso.' },
      { sector: SECTOR.olio, text: 'Avvisa sulla disponibilità e raccoglie gli ordini dei clienti abituali.' },
    ],
    advice: {
      title: 'Quando conviene iniziare dal sito',
      text: 'Se i clienti vi trovano su Google e non hanno ancora il vostro numero, il primo contatto avviene sul sito, ed è lì che il chatbot serve di più. WhatsApp si può aggiungere come secondo canale.',
      link: { label: 'Realizzazione chatbot AI', href: '/servizi/chatbot-e-integrazioni-ai/chatbot-ai' },
    },
    faq: [
      {
        q: 'WhatsApp permette di usare un chatbot AI?',
        a: 'Sì, per l\'assistenza e le richieste rivolte alla vostra azienda. Dal gennaio 2026 le regole di Meta vietano sulla piattaforma gli assistenti generici, quelli che rispondono a qualsiasi domanda, e il nostro parla solo della vostra attività.',
      },
      {
        q: 'Possiamo continuare a usare il numero che abbiamo?',
        a: 'Spesso sì, ma dipende da come è registrato oggi. Lo verifichiamo prima di iniziare, perché il passaggio a WhatsApp Business può richiedere alcuni accorgimenti.',
      },
      {
        q: 'Quanto costano i messaggi?',
        a: `Li paga direttamente la vostra azienda. ${AI.consumi} ${AI.tetto}`,
      },
      {
        q: 'Il chatbot conferma le prenotazioni da solo?',
        a: 'No. Raccoglie i dati e vi avvisa, poi la conferma parte solo dopo la vostra approvazione.',
      },
      {
        q: 'Possiamo rispondere noi quando vogliamo?',
        a: 'Sì. Potete entrare in ogni conversazione, e da quel momento l\'assistente lascia parlare voi.',
      },
    ],
  },
  {
    slug: 'agenti-ai', // AUT-COMP
    parent: CHAT,
    key: 'agenti',
    title: 'Agenti AI',
    line: 'Preparano prenotazioni e preventivi, voi confermate.',
    icon: 'sparkle',
    updated: UPDATED,
    goal: 'Chatbot e integrazioni AI',
    serviceType: 'Sviluppo di agenti AI con conferma umana',
    meta: {
      title: 'Agenti AI per prenotazioni e preventivi | Agria System',
      description:
        'Un agente AI legge la richiesta, controlla il calendario o il listino e prepara prenotazione, ordine o preventivo. Niente parte senza la vostra conferma.',
    },
    hero: {
      h1: 'Agenti AI che preparano prenotazioni e preventivi al posto vostro',
      sub: 'L\'agente legge la richiesta, consulta i vostri sistemi e vi presenta il lavoro già pronto, che parte solo dopo la vostra conferma.',
    },
    scene: {
      type: 'flow',
      tone: 'notte',
      steps: [
        { icon: 'inbox', title: 'Richiesta', text: 'Matrimonio per 80 persone, a settembre' },
        { icon: 'calendar', title: 'L\'agente controlla', text: 'Date libere, sale e menu' },
        { icon: 'doc', title: 'Preventivo pronto', text: 'Con tre date e due proposte' },
        { icon: 'click', title: 'Confermate voi', text: 'Poi parte l\'email al cliente', human: true },
      ],
    },
    answer: {
      q: 'Che cos\'è un agente AI?',
      a: 'Un agente AI non si limita a rispondere: esegue alcuni passaggi, come consultare un calendario, compilare una scheda o preparare un preventivo. Agria System sviluppa agenti per strutture ricettive, ristoranti, cantine e frantoi, li limita alle azioni che autorizzate e lascia sempre a una persona la conferma di prenotazioni, ordini e pagamenti.',
    },
    economics: {
      title: ['Un preventivo preparato con cura', 'arriva spesso dopo quello di un altro'],
      text: 'Per rispondere a una richiesta articolata bisogna controllare date, prezzi e disponibilità, poi scrivere tutto con cura. Se il lavoro si accumula, la proposta arriva quando il cliente ha già scelto. Un agente la prepara subito, e a voi resta la decisione.',
    },
    includes: {
      title: 'Che cosa comprende',
      items: [
        'Fino a 2 agenti con le sole azioni che avete autorizzato',
        'Fino a 5 sistemi collegati, se lo permettono',
        'La conferma di una persona prima di ogni invio',
        'Il registro di tutto ciò che l\'agente ha fatto',
      ],
    },
    steps: [
      { title: 'Scegliamo un\'attività', text: 'Partiamo da un lavoro ripetitivo con regole chiare, come i preventivi per i gruppi.' },
      { title: 'Verifichiamo i collegamenti', text: 'Controlliamo quali sistemi può leggere l\'agente e ve lo scriviamo prima della proposta.' },
      { title: 'Stabiliamo i limiti', text: 'Decidiamo che cosa può fare da solo, che cosa deve chiedere e che cosa non deve mai toccare.' },
      { title: 'Lo seguiamo nel tempo', text: 'Con Agria Care controlliamo le risposte e aggiorniamo l\'agente quando cambiano i sistemi.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Prepara preventivi per gruppi e soggiorni con extra, con date e servizi già controllati.' },
      { sector: SECTOR.ristorazione, text: 'Raccoglie numeri, menu e intolleranze per un evento e compila la proposta.' },
      { sector: SECTOR.vino, text: 'Trasforma l\'email di un\'enoteca in un ordine pronto, con il suo listino.' },
      { sector: SECTOR.olio, text: 'Organizza le prenotazioni della molitura in base a quantità e giorni liberi.' },
    ],
    advice: {
      title: 'Quando bastano regole fisse',
      text: 'Se il passaggio è sempre uguale, un\'automazione senza intelligenza artificiale è più semplice, più economica e più prevedibile. L\'agente serve quando le richieste arrivano scritte in modi diversi.',
      link: { label: 'Automazione dei processi', href: '/servizi/chatbot-e-integrazioni-ai/automazione-processi' },
    },
    faq: [
      {
        q: 'Che differenza c\'è tra un chatbot e un agente AI?',
        a: 'Il chatbot risponde alle domande. L\'agente svolge anche alcune azioni, come controllare una data o preparare un documento, e poi chiede la conferma a una persona.',
      },
      {
        q: 'L\'agente può fare danni nei nostri sistemi?',
        a: 'Può eseguire solo le azioni che avete autorizzato, una per una, e quelle delicate richiedono la vostra conferma. Ogni operazione resta scritta in un registro che potete controllare.',
      },
      {
        q: 'Può collegarsi al nostro gestionale?',
        a: 'Dipende dal gestionale. Verifichiamo se mette a disposizione API documentate e vi scriviamo l\'esito prima di iniziare. Se non è possibile, cerchiamo un\'altra strada o vi diciamo che non conviene.',
      },
      {
        q: 'I nostri dati vengono usati per addestrare l\'intelligenza artificiale?',
        a: 'Gli account dei modelli sono intestati alla vostra azienda e scegliamo servizi professionali, le cui condizioni escludono di norma l\'uso dei dati per l\'addestramento. Le verifichiamo insieme prima di iniziare.',
      },
      {
        q: 'Quanto costa un agente AI?',
        a: `Dipende dalle azioni e dai sistemi da collegare. ${AI.consumi} Il prezzo del progetto è scritto nella proposta, insieme ai limiti dell'agente.`,
      },
    ],
  },
  {
    slug: 'automazione-processi', // AUT-BASIC
    parent: CHAT,
    key: 'automazioni',
    title: 'Automazione dei processi',
    line: 'I passaggi ripetitivi si fanno da soli.',
    icon: 'database',
    updated: UPDATED,
    goal: 'Chatbot e integrazioni AI',
    serviceType: 'Automazione di processi aziendali',
    meta: {
      title: 'Automazione dei processi per hotel e cantine | Agria System',
      description:
        'Email, conferme, promemoria e schede cliente si aggiornano da soli tra sito, posta e gestionale, per hotel, ristoranti, cantine e frantoi, con regole chiare.',
    },
    hero: {
      h1: 'Automazione dei processi per smettere di ricopiare dati ed email',
      sub: 'Colleghiamo gli strumenti che usate già, così conferme, promemoria e schede si aggiornano da soli e ogni operazione resta registrata.',
    },
    scene: {
      type: 'flow',
      tone: 'olio',
      steps: [
        { icon: 'web', title: 'Modulo del sito', text: 'Arriva una richiesta di visita' },
        { icon: 'users', title: 'Scheda cliente', text: 'Creata con nome, data e lingua' },
        { icon: 'mail', title: 'Email di conferma', text: 'Inviata con il testo che avete scelto' },
        { icon: 'calendar', title: 'Promemoria', text: 'Il giorno prima, al cliente e a voi' },
      ],
    },
    answer: {
      q: 'Che cosa significa automatizzare un processo?',
      a: 'Significa affidare a un programma i passaggi che si ripetono sempre uguali, come inviare una conferma, creare una scheda cliente o avvisare un collega. Agria System disegna il processo, collega gli strumenti che lo permettono e tiene un registro di ogni operazione, così sapete sempre che cosa è partito e quando.',
    },
    economics: {
      title: ['Pochi minuti per ogni richiesta', 'diventano giornate intere a fine stagione'],
      text: 'Copiare un nome dal modulo al foglio, scrivere la stessa email, ricordarsi del promemoria: ogni passaggio sembra piccolo, ma si ripete per ogni cliente. Il tempo che ci passa chi lavora con voi è un costo che non compare in nessuna fattura.',
    },
    includes: {
      title: 'Che cosa comprende il livello di partenza',
      items: [
        'La mappa del lavoro di oggi, con i passaggi che conviene automatizzare',
        'Fino a 2 automazioni e 2 sistemi collegati',
        'Email, notifiche e contatti nel CRM',
        'Il registro delle operazioni e la documentazione',
      ],
    },
    steps: [
      { title: 'Contiamo i passaggi', text: 'Seguiamo una richiesta dall\'arrivo alla chiusura e segniamo ogni copia e incolla.' },
      { title: 'Scegliamo da dove partire', text: 'Iniziamo dal passaggio che si ripete più spesso e che ha regole chiare.' },
      { title: 'Colleghiamo gli strumenti', text: 'Costruiamo l\'automazione e la proviamo con casi veri, compresi quelli insoliti.' },
      { title: 'Controlliamo il registro', text: 'Ogni operazione è scritta, e se qualcosa si ferma lo si vede subito.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Conferma, indicazioni per l\'arrivo e richiesta di recensione partono nei giorni giusti.' },
      { sector: SECTOR.ristorazione, text: 'Il promemoria della prenotazione aiuta a evitare i tavoli rimasti vuoti.' },
      { sector: SECTOR.vino, text: 'Chi prenota una degustazione riceve istruzioni e, dopo la visita, il collegamento al negozio.' },
      { sector: SECTOR.olio, text: 'Chi porta le olive viene avvisato quando l\'olio è pronto per il ritiro.' },
    ],
    advice: {
      title: 'Quando non conviene automatizzare',
      text: 'Un passaggio che capita due volte al mese, o che cambia ogni volta, è più veloce farlo a mano. Nell\'analisi vi diciamo anche quali attività è meglio lasciare come sono.',
    },
    faq: [
      {
        q: 'Serve l\'intelligenza artificiale per automatizzare?',
        a: 'No. Molte automazioni seguono regole fisse e funzionano meglio senza. L\'intelligenza artificiale serve quando bisogna capire un testo scritto liberamente, come un\'email.',
      },
      {
        q: 'Quali programmi si possono collegare?',
        a: 'Quelli che mettono a disposizione API documentate, oltre a posta, moduli del sito, Shopify, Stripe e WhatsApp Business. Per gli altri facciamo prima una verifica e vi scriviamo l\'esito.',
      },
      {
        q: 'E se un\'automazione si blocca?',
        a: `Il registro mostra dove si è fermata. ${AI.collegamenti}`,
      },
      {
        q: 'Dobbiamo cambiare gli strumenti che usiamo?',
        a: 'No, partiamo da quelli che avete. Vi proponiamo di cambiarne uno solo se impedisce il lavoro e l\'alternativa costa meno del problema.',
      },
      {
        q: 'Quanto costa automatizzare un processo?',
        a: `Si parte da ${prices.automazione}. La cifra finale dipende da quante automazioni e sistemi servono. La mappa iniziale chiarisce da dove conviene partire, e il prezzo è scritto nella proposta.`,
      },
    ],
  },
  {
    slug: 'consulenza-ai', // AUT-ADD-FATTIB
    parent: CHAT,
    key: 'consulenza-ai',
    title: 'Consulenza AI',
    line: 'Che cosa conviene fare con l\'AI, prima di spendere.',
    icon: 'search',
    updated: UPDATED,
    goal: 'Chatbot e integrazioni AI',
    serviceType: 'Consulenza sull\'intelligenza artificiale per le aziende',
    meta: {
      title: 'Consulenza AI per hotel, ristoranti e cantine | Agria System',
      description:
        'Un\'analisi del vostro lavoro per capire dove l\'intelligenza artificiale fa risparmiare tempo, che cosa si può collegare e che cosa è meglio lasciare com\'è.',
    },
    hero: {
      h1: 'Consulenza AI per capire che cosa conviene fare, prima di spendere',
      sub: 'Guardiamo come lavorate, verifichiamo i vostri programmi e vi consegniamo un documento con le attività da affidare all\'AI e quelle da lasciare a voi.',
    },
    scene: {
      type: 'table',
      tone: 'terra',
      title: 'Che cosa abbiamo trovato',
      columns: ['Attività', 'Adatta all\'AI', 'Da dove partire'],
      rows: [
        ['Risposte ripetitive', 'Sì', 'Chatbot sul sito'],
        ['Preventivi per gruppi', 'Sì, con conferma', 'Agente AI'],
        ['Scelta dei fornitori', 'No', 'Resta a voi'],
      ],
      note: { icon: 'doc', title: 'Un documento scritto', text: 'da leggere con calma, anche con altri' },
    },
    answer: {
      q: 'In che cosa consiste una consulenza AI?',
      a: 'È un\'analisi che individua le attività in cui l\'intelligenza artificiale fa risparmiare tempo e quelle in cui non serve. Agria System osserva il vostro lavoro, controlla che cosa permettono di collegare i vostri programmi e vi consegna un documento con priorità, limiti e passi consigliati. Il documento resta vostro, anche se poi non proseguite con noi.',
    },
    economics: {
      title: ['Comprare uno strumento AI è facile,', 'usarlo ogni giorno è un\'altra cosa'],
      text: 'Molte aziende pagano abbonamenti che nessuno apre, perché sono partite dallo strumento invece che dal problema. Un\'analisi breve costa meno di un progetto sbagliato, e a volte la risposta giusta è che l\'AI non vi serve.',
    },
    includes: {
      title: 'Che cosa ricevete',
      items: [
        'L\'elenco delle attività adatte all\'AI, in ordine di utilità',
        'La verifica di ciò che i vostri programmi permettono di collegare',
        'I limiti, i dati coinvolti e che cosa deve restare a una persona',
        'Il primo passo che vi consigliamo, con il suo perimetro',
      ],
    },
    steps: [
      { title: 'Ci raccontate la giornata', text: 'Parliamo con chi risponde ai clienti, prepara preventivi e inserisce i dati.' },
      { title: 'Verifichiamo gli strumenti', text: 'Controlliamo programmi, accessi e collegamenti possibili.' },
      { title: 'Scriviamo il documento', text: 'Mettiamo in ordine le opportunità, dalla più utile alla meno conveniente.' },
      { title: 'Lo leggiamo insieme', text: 'Rispondiamo alle domande, e decidete voi se, quando e con chi proseguire.' },
    ],
    uses: [
      { sector: SECTOR.ricettive, text: 'Capire se conviene partire dalle domande degli ospiti, dai preventivi o dalle recensioni.' },
      { sector: SECTOR.ristorazione, text: 'Valutare prenotazioni, allergeni e richieste per eventi, senza complicare il servizio.' },
      { sector: SECTOR.vino, text: 'Decidere tra assistente per i visitatori, ordini via email e schede dei vini in più lingue.' },
      { sector: SECTOR.olio, text: 'Stabilire se pesano di più le telefonate della campagna o gli ordini dei clienti abituali.' },
    ],
    advice: {
      title: 'Quando potete saltarla',
      text: 'Se sapete già che cosa volete, per esempio un chatbot sul sito, l\'analisi non serve: ne parliamo nella prima telefonata e passiamo alla proposta. Il costo della verifica preliminare, quando c\'è, si scala dal progetto.',
      link: { label: 'Realizzazione chatbot AI', href: '/servizi/chatbot-e-integrazioni-ai/chatbot-ai' },
    },
    faq: [
      {
        q: 'La consulenza AI è gratuita?',
        a: 'La prima telefonata è gratuita e serve a capire se l\'analisi vi è utile. L\'analisi scritta è un lavoro a pagamento, con il prezzo indicato prima di iniziare. Se poi proseguite con un progetto, il suo costo si scala.',
      },
      {
        q: 'La consulenza ci obbliga a fare il progetto con voi?',
        a: 'No. Il documento è vostro e potete usarlo con chi preferite, anche con un altro fornitore.',
      },
      {
        q: 'Dobbiamo conoscere l\'intelligenza artificiale?',
        a: 'No. Vi chiediamo di raccontarci il lavoro di tutti i giorni, e il documento è scritto in parole semplici.',
      },
      {
        q: 'Si può usare l\'AI rispettando la privacy dei clienti?',
        a: 'Sì, scegliendo quali dati usare, dove vengono trattati e per quanto tempo si conservano. Nell\'analisi li elenchiamo, così potete verificarli anche con il vostro consulente privacy.',
      },
      {
        q: 'L\'AI può sostituire le persone che lavorano con noi?',
        a: 'Non è l\'obiettivo che proponiamo. Le attività adatte sono quelle ripetitive, e il tempo che si libera torna ai clienti e alle decisioni che richiedono esperienza.',
      },
      {
        q: 'Lavorate anche con aziende piccole?',
        a: 'Sì. Un agriturismo o un ristorante a conduzione familiare ha spesso più da guadagnare, perché chi risponde ai messaggi è la stessa persona che accoglie i clienti.',
      },
    ],
  },
];

// Voci del megamenu che portano a pagine già esistenti
export const menuExtras = {
  [SHOP]: [{ title: 'Vendita a privati e ristoranti', line: 'Un negozio pubblico e un listino riservato.', icon: 'users', href: '/soluzioni/vendita-online-e-horeca' }],
  [SOFT]: [{ title: 'Integrazioni tra programmi', line: 'Sito, ordini e gestionale collegati.', icon: 'database', href: '/soluzioni/collegare-gestionale-e-sito' }],
};

export const subServicePath = (item) => `/servizi/${item.parent}/${item.slug}`;
export const getSubService = (parent, slug) => subServices.find((item) => item.parent === parent && item.slug === slug);
export const subServicesOf = (parent) => subServices.filter((item) => item.parent === parent);
