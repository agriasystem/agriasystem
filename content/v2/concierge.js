// =====================================================================
//  CONCIERGE — testi e risposte (26/12/2026).
//  Il concierge risponde solo con testi già approvati: le domande e risposte
//  delle pagine (lib/concierge/knowledge.js le raccoglie da sole) più quelle
//  scritte qui sotto. Nessun modello di intelligenza artificiale, nessun testo
//  generato: se la risposta non c'è, lo dice e passa la domanda a una persona.
//  Le condizioni commerciali arrivano da content/v2/terms.js.
// =====================================================================

import { COMMON, FORMAZIONE } from './terms.js';
import { contact } from './site.js';

const CALLER = 'Alessandro Poponi';

export const concierge = {
  trigger: 'Parlate con il concierge',
  title: 'Concierge di Agria System',
  // detto prima di ogni conversazione: chi scrive sa che non parla con una persona
  subtitle: 'Risposte automatiche, scritte da noi',
  close: 'Chiudete il concierge',
  log: 'Conversazione con il concierge',
  welcome: 'Buongiorno. Toccate una domanda e avete subito la risposta, senza lasciare i vostri dati.',
  suggestions: 'Domande frequenti',
  more: 'Altre domande',
  composer: {
    label: 'La vostra domanda',
    placeholder: 'Scrivete la vostra domanda',
    send: 'Inviate la domanda',
    // sotto la casella, finché non ci sono i recapiti
    hint: 'Per una domanda scritta da voi vi chiediamo prima i recapiti.',
    // dopo
    hintAfter: 'Non scrivete dati sanitari, bancari o password.',
  },
  prechat: {
    title: 'Prima di rispondervi, con chi parliamo?',
    titlePerson: 'A quale recapito vi ricontattiamo?',
    text: `La vostra domanda e questi recapiti arrivano a ${CALLER}, che può richiamarvi. Le domande successive restano in questa pagina, finché non chiedete di parlare con una persona.`,
    textPerson: `Questi recapiti e la conversazione arrivano a ${CALLER}, che segue i clienti di Agria System.`,
    labels: { nome: 'Nome e cognome', azienda: 'Azienda', settore: 'Settore', email: 'Email', telefono: 'Telefono', prefisso: 'Prefisso internazionale' },
    choose: 'Scegliete il settore',
    errors: { nome: 'Inserite nome e cognome.' },
    submit: 'Avviate la conversazione',
    submitPerson: 'Fatevi ricontattare',
    sending: 'Invio in corso…',
    back: 'Tornate alle domande',
    error: 'Non siamo riusciti a registrare i recapiti. Riprovate tra qualche istante, chiamateci oppure scriveteci su WhatsApp.',
  },
  started: (nome) => `Grazie ${nome}, i vostri recapiti sono arrivati a ${CALLER}.`,
  // risposta non trovata
  fallback: `Su questo punto non abbiamo una risposta pronta e preferiamo non improvvisare. Possiamo passare la domanda a ${CALLER}, che vi ricontatta, oppure potete chiamarci adesso.`,
  // risposta incerta: si propongono le domande più vicine
  maybe: 'Non siamo sicuri di avere capito. Cercate una di queste risposte?',
  person: 'Parlate con una persona',
  personSend: 'Passate la domanda a una persona',
  personSent: `Fatto. ${CALLER} ha ricevuto la conversazione e vi ricontatta ai recapiti che avete lasciato.`,
  personDone: 'Richiesta inviata',
  call: 'Chiamate ora',
  whatsapp: 'WhatsApp',
  newTab: '(si apre in una nuova scheda)',
  openPage: 'Aprite la pagina',
  typing: 'Il concierge sta rispondendo',
  restart: 'Cancellate tutto',
  unavailable: 'Le risposte non si sono caricate. Riprovate, oppure chiamateci.',
};

// Domande proposte all'apertura. La chiave è l'inizio del percorso: vince la più
// lunga che corrisponde. I testi sono quelli esatti delle domande in archivio.
export const suggested = {
  '/': ['Di che cosa si occupa Agria System?', 'Quanto costa un progetto con Agria System?', 'Quanto tempo serve per avere il sito online?', 'Dobbiamo cambiare il gestionale o il channel manager?'],
  '/servizi/sviluppo-siti-web': ['Quanto costa sviluppare un sito web per un\'azienda?', 'Quanto tempo serve per avere il sito online?', 'Rifare il sito fa perdere il posizionamento su Google?', 'Chi scrive i testi del sito?'],
  '/servizi/sviluppo-ecommerce': ['Quanto costa un e-commerce per vendere vino o olio?', 'Perché costruite gli e-commerce su Shopify?', 'Si può vendere vino online all\'estero?', 'Possiamo spostare su Shopify il negozio che abbiamo già?'],
  '/servizi/chatbot-e-integrazioni-ai': ['Che cos\'è un assistente AI per un\'azienda?', 'Quanto costa un assistente AI per un\'azienda?', 'L\'assistente funziona su WhatsApp?', 'Un assistente AI può dare risposte sbagliate?'],
  '/servizi/gestionali-e-software': ['Che cosa fa un gestionale costruito da Agria System?', 'Quanto costa un gestionale per una cantina o un frantoio?', 'Dobbiamo cambiare il gestionale fiscale?', 'Di chi sono il software e i dati?'],
  '/servizi/seo-geo-aeo': ['Come ci si fa trovare su Google e dagli assistenti AI?', 'Quanto tempo serve per vedere i primi risultati?', 'Lavorate anche su un sito che non avete fatto voi?', 'Quanto costa un lavoro di SEO, GEO e AEO?'],
  '/servizi/agria-care': ['Che cos\'è Agria Care?', 'Agria Care è obbligatorio?', 'Che cosa succede se disdiciamo Agria Care?', 'Entro quanto rispondete a una richiesta?'],
  '/progetti-complessi': ['Quante persone seguono un progetto?', 'Seguite più progetti nello stesso periodo?', 'Si può partire da una sola sede o da un solo reparto?', 'Che cosa succede al progetto se un domani cambiamo fornitore?'],
  '/contatti': ['Che cosa succede dopo l\'invio del modulo?', 'Che cosa serve per la prima telefonata?', 'Come trattate i dati che vi inviamo?', 'Quanto costa un progetto con Agria System?'],
  '/su-di-noi': ['Chi sviluppa i progetti?', 'Agria System può seguire progetti complessi e più progetti insieme?', 'Dove si trova Agria System e con quali aziende lavora?', 'Quanto costa un progetto con Agria System?'],
};

// Risposte che le pagine non hanno in forma di domanda. Solo fatti già scritti
// nel sito. ask: altri modi in cui i clienti lo chiedono.
export const answers = [
  {
    q: 'Come vi contattiamo?',
    a: `Potete chiamarci al ${contact.phone}, scriverci su WhatsApp allo stesso numero oppure compilare il modulo della pagina Contatti. Se preferite, passiamo noi la vostra domanda a una persona.`,
    href: '/contatti',
    ask: ['numero di telefono', 'contatti', 'come vi chiamo', 'posso telefonarvi', 'avete un recapito', 'avete una email'],
  },
  {
    q: 'Sto parlando con una persona?',
    a: 'No. Il concierge sceglie tra risposte scritte e approvate dal nostro team, e non scrive testi nuovi. Se vi serve una persona, usate "Parlate con una persona" qui sotto e vi ricontattiamo.',
    ask: ['sei un robot', 'siete una persona vera', 'sei una intelligenza artificiale', 'chi mi risponde', 'chi sei'],
  },
  {
    q: 'Quali servizi offrite?',
    a: 'Siti web, e-commerce su Shopify, assistenti AI e automazioni, gestionali e software, posizionamento su Google e sugli assistenti AI. Dopo la consegna c\'è Agria Care, il piano di assistenza mensile.',
    href: '/servizi',
    ask: ['cosa fate', 'che servizi avete', 'elenco servizi', 'in cosa potete aiutarci'],
  },
  {
    q: 'Con quali settori lavorate?',
    a: 'Con strutture ricettive, ristoranti, cantine, frantoi e aziende olivicole.',
    href: '/settori',
    ask: ['lavorate con hotel', 'lavorate con agriturismi', 'lavorate con ristoranti', 'lavorate con cantine', 'lavorate con frantoi', 'lavorate con bed and breakfast', 'per chi lavorate'],
  },
  {
    q: 'Possiamo vedere i progetti che avete realizzato?',
    a: 'Sì, nella pagina Progetti trovate i lavori per Villa Relax e per l\'Agriturismo La Mora, ad Assisi, e quello per Il Ristorantino della Carne di Milano.',
    href: '/progetti',
    ask: ['portfolio', 'esempi di lavori', 'referenze', 'clienti con cui avete lavorato', 'lavori fatti'],
  },
  {
    q: 'Come si inizia un progetto?',
    a: 'Si inizia con una telefonata gratuita, in cui ci raccontate come lavorate oggi. Dopo ricevete una proposta scritta con perimetro, tempi, condizioni e prezzo, e decidete voi se procedere.',
    href: '/contatti',
    ask: ['come funziona', 'quali sono i passi', 'vorrei un preventivo', 'da dove si parte', 'la consulenza è gratuita', 'la consulenza è gratis', 'la prima telefonata si paga', 'vorrei iniziare'],
  },
  {
    q: 'Quante revisioni sono comprese?',
    a: COMMON.revisioni,
    ask: ['posso chiedere modifiche', 'quante modifiche posso fare durante il progetto', 'giri di revisione', 'se non ci piace'],
  },
  {
    q: 'C\'è una garanzia sul lavoro?',
    a: COMMON.garanzia,
    ask: ['garanzia', 'se qualcosa non funziona dopo la consegna', 'correzione difetti bug'],
  },
  {
    q: 'La formazione è compresa?',
    a: FORMAZIONE,
    ask: ['ci insegnate a usarlo', 'fate un corso', 'formazione al personale'],
  },
];

// Altri modi in cui i clienti fanno le domande già presenti nelle pagine.
// La chiave è il testo esatto della domanda in archivio.
export const aliases = {
  'Quanto costa un progetto con Agria System?': ['quanto costa', 'quali sono i prezzi', 'costi e tariffe', 'quanto si spende'],
  'Quanto costa sviluppare un sito web per un\'azienda?': ['quanto costa un sito', 'prezzo di un sito web', 'quanto costa un sito internet nuovo'],
  'Quanto costa un e-commerce per vendere vino o olio?': ['quanto costa un e-commerce', 'prezzo di un negozio online'],
  'Quanto costa un assistente AI per un\'azienda?': ['quanto costa un assistente', 'quanto costa un assistente ai', 'quanto costa l\'intelligenza artificiale'],
  'Quanto costa un chatbot AI?': ['quanto costa un chatbot', 'quanto costa un bot'],
  'Quanto costa un gestionale per una cantina o un frantoio?': ['quanto costa un gestionale', 'prezzo di un software gestionale'],
  'Quanto costa un lavoro di SEO, GEO e AEO?': ['quanto costa la seo', 'quanto costa farsi trovare su google'],
  'Quanto tempo serve per avere il sito online?': ['quanto ci vuole per fare un sito', 'in quanti giorni fate un sito', 'tempi di consegna'],
  'Come si riducono le commissioni dei portali di prenotazione?': ['pagare meno commissioni a booking', 'ridurre le commissioni', 'dipendere meno dai portali', 'avere più prenotazioni dirette'],
  'Come ci si fa trovare su Google e dagli assistenti AI?': ['comparire su chatgpt', 'comparire su google', 'essere trovati su google', 'migliorare il posizionamento su google'],
  'Potete garantire la prima posizione su Google o una citazione su ChatGPT?': ['garantite il primo posto su google', 'arrivare primi su google'],
  'Quanto tempo serve per vedere i primi risultati?': ['quanto ci mette la seo a funzionare', 'quanto tempo ci vuole per la seo'],
  'Perché costruite gli e-commerce su Shopify?': ['perché shopify', 'perché shopify e non woocommerce', 'perché non wordpress per il negozio'],
  'Possiamo spostare su Shopify il negozio che abbiamo già?': ['spostare il negozio da woocommerce', 'migrare da prestashop', 'passare a shopify'],
  'Con quali piattaforme lavorate?': ['usate wordpress', 'che tecnologie usate', 'quali strumenti usate'],
  'Si può vendere vino online all\'estero?': ['vendere vino negli stati uniti', 'spedire vino in germania', 'vendere all\'estero'],
  'Lavorate anche con aziende lontane da Perugia?': ['lavorate in tutta italia', 'lavorate anche fuori dall\'umbria', 'lavorate anche a roma', 'siete lontani'],
  'Dove si trova Agria System e con quali aziende lavora?': ['dove avete la sede', 'siete di perugia', 'dove siete', 'dove vi trovate'],
  'Di chi sono i dati, il codice e il dominio?': ['i dati sono nostri', 'di chi è il codice', 'a chi è intestato il dominio'],
  'Entro quanto rispondete a una richiesta?': ['orari di assistenza', 'fate assistenza il sabato', 'assistenza nel weekend', 'in quanto tempo rispondete'],
  'Che cosa succede se disdiciamo Agria Care?': ['posso disdire agria care', 'posso disdire il contratto di assistenza', 'c\'è un vincolo', 'quanto dura il contratto'],
  'Che cosa comprende lo sviluppo di un sito web?': ['vorrei un sito nuovo', 'fate siti web', 'mi serve un sito'],
  'Che cosa comprende lo sviluppo di un e-commerce?': ['vorrei vendere online', 'fate e-commerce', 'mi serve un negozio online'],
  'A che cosa serve un CRM?': ['cos\'è un crm', 'fate crm'],
  'La consulenza AI è gratuita?': ['quanto costa la consulenza ai'],
  'Come trattate i dati che vi inviamo?': ['privacy', 'siete in regola con il gdpr', 'siete a norma gdpr', 'cosa fate con i miei dati'],
  'Di che cosa si occupa Agria System?': ['chi siete', 'cosa è agria system', 'che azienda siete'],
  'Chi sviluppa i progetti?': ['chi c\'è nel team', 'chi lavora in agria system', 'chi sono i soci'],
  'Quante persone seguono un progetto?': ['quanti siete', 'quanto è grande il team', 'siete in pochi', 'quante persone lavorano al progetto'],
  'Seguite più progetti nello stesso periodo?': ['quanti progetti seguite', 'avete tempo per il nostro progetto', 'quanti clienti seguite insieme'],
  'Potete seguire un progetto complesso o più sedi insieme?': ['siete in grado di seguire un progetto grande', 'progetto complesso', 'lavorate con catene di hotel', 'abbiamo più sedi', 'gruppo alberghiero'],
  'Entro quanto rispondete se qualcosa si ferma?': ['se il gestionale si blocca', 'assistenza urgente'],
};
