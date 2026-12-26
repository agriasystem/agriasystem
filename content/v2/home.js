// =====================================================================
//  HOME v2 — testi della home (nuova struttura del 26/12/2026).
//  Ordine delle sezioni: app/(site)/page.jsx.
//
//  Regole dei testi: frasi complete, registro «voi», nessun numero senza
//  fonte, nessun prezzo. Software di terzi nominati: solo Shopify, Stripe e
//  WhatsApp Business. I motori di prenotazione si raggiungono con un link o un
//  widget: niente promesse di collegamento al channel manager. Nessuna
//  schermata né nome di cliente fuori dalla sezione progetti (26/12/2026).
//
//  Forma: un oggetto per sezione; i titoli in due toni sono [prima, seconda]
//  e si leggono come una frase sola.
// =====================================================================

import { COMMON } from './terms.js';
import { ASSISTANT_DEMO } from './services.js';

export const meta = {
  title: 'Siti e AI per hotel, agriturismi, ristoranti, cantine e frantoi',
  description:
    'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per agriturismi, hotel, B&B, relais, masserie, strutture con spa, ristoranti, cantine e frantoi.',
  path: '/',
};
export const updated = '2026-12-26';

export const hero = {
  h1: 'Siti, software e AI per hotel, ristoranti, cantine e frantoi',
  sub: 'Progettiamo e sviluppiamo gli strumenti digitali che portano prenotazioni e ordini diretti e tolgono alla vostra azienda il lavoro ripetitivo.',
  secondary: ASSISTANT_DEMO,
  // scena animata (components/v2/home/HeroScene.jsx): dati di esempio
  scene: {
    alt: 'Esempio animato: un cliente scrive di sera, l\'assistente risponde, la richiesta arriva nel gestionale, una persona la conferma e il cliente paga la caparra.',
    chat: { title: 'Assistente sul sito', time: '22:40' },
    question: 'Buonasera, cerchiamo due notti a giugno con una degustazione. Siamo in due.',
    reply: 'Buonasera! Dal 12 al 14 giugno c\'è posto. Preparo la richiesta con la degustazione del sabato?',
    record: { title: 'Nuova richiesta', rows: [['Soggiorno', '12–14 giugno, 2 ospiti'], ['Extra', 'Degustazione, sabato']], status: 'Da confermare' },
    confirm: { title: 'Confermate voi', text: 'Con un clic, quando volete' },
    payment: { title: 'Caparra ricevuta', text: 'La conferma è partita' },
    caption: 'Esempio illustrativo',
    pause: 'Metti in pausa l\'animazione',
    play: 'Riprendi l\'animazione',
  },
};

// Definizione dell'azienda, per chi legge e per gli assistenti AI. La
// distinzione da Agrisystem sta solo nei dati strutturati (lib/schema.js) e in
// /llms.txt (content/v2/llms.js), non nella pagina.
export const definition = {
  q: 'Che cos\'è Agria System',
  a: 'Agria System sviluppa siti web, e-commerce, gestionali e assistenti AI per strutture ricettive, ristoranti, cantine e frantoi. Ha sede a Perugia, lavora con aziende di tutta Italia e si occupa esclusivamente di soluzioni tecnologiche per il settore ricettivo ed enogastronomico. Sviluppiamo internamente ogni progetto, garantendo alla vostra azienda la piena proprietà dei dati e del codice sorgente.',
};

// I quattro settori, ognuno con il percorso che porta valore all'azienda.
// slug: content/v2/sectors.js
export const worlds = {
  label: 'SETTORI',
  title: ['Lavoriamo solo in quattro settori,', 'perché ognuno vende in modo diverso'],
  text: 'Un ospite, un tavolo, una bottiglia e una latta d\'olio non si vendono allo stesso modo. Per ogni settore costruiamo il percorso che porta il cliente dalla ricerca alla vostra cassa.',
  link: 'Scoprite che cosa facciamo',
  items: [
    {
      slug: 'strutture-ricettive',
      title: 'L\'ospite prenota da voi, non dal portale',
      text: 'Un sito nelle lingue dei vostri ospiti, risposte immediate e un percorso breve fino al calendario.',
      scene: {
        type: 'flow',
        tone: 'bosco',
        steps: [
          { icon: 'search', title: 'Vi trova su Google', text: 'Nella sua lingua' },
          { icon: 'chat', title: 'Riceve una risposta', text: 'Anche di sera, sul sito o su WhatsApp' },
          { icon: 'bed', title: 'Prenota direttamente', text: 'Senza commissioni del portale', human: true },
        ],
      },
    },
    {
      slug: 'ristorazione',
      title: 'Il menù è aggiornato, la sala resta concentrata',
      text: 'Menù digitale, allergeni e richieste di prenotazione si gestiscono da un solo pannello.',
      scene: {
        type: 'flow',
        tone: 'terra',
        steps: [
          { icon: 'qr', title: 'Inquadra il codice', text: 'Dal tavolo o da casa' },
          { icon: 'fork', title: 'Legge piatti e allergeni', text: 'Aggiornati dal vostro telefono' },
          { icon: 'calendar', title: 'Chiede un tavolo', text: 'Con numero di persone e intolleranze', human: true },
        ],
      },
    },
    {
      slug: 'cantine',
      title: 'La visita in cantina continua online',
      text: 'Degustazioni, negozio per i privati e listino riservato alle enoteche lavorano insieme.',
      scene: {
        type: 'flow',
        tone: 'vino',
        steps: [
          { icon: 'calendar', title: 'Prenota la degustazione', text: 'Dal sito, con data e persone' },
          { icon: 'wine', title: 'Ritrova i vini online', text: 'E li riceve a casa' },
          { icon: 'users', title: 'L\'enoteca riordina', text: 'Dal listino riservato', human: true },
        ],
      },
    },
    {
      slug: 'frantoi',
      title: 'Dalla molitura alla vendita, senza ricopiare',
      text: 'Prenotazioni, conferimenti e vendita dell\'olio stanno in strumenti che si parlano.',
      scene: {
        type: 'flow',
        tone: 'olio',
        steps: [
          { icon: 'calendar', title: 'Prenota la molitura', text: 'Con quantità e giorno' },
          { icon: 'database', title: 'Il peso si scrive una volta', text: 'Allo scarico, dal telefono' },
          { icon: 'olive', title: 'L\'olio nuovo si vende online', text: 'Nelle settimane in cui è più cercato', human: true },
        ],
      },
    },
  ],
};

// Progetti: schede di solo testo. Le schermate stanno nelle pagine progetto;
// le cifre di traffico anche (content/v2/projects.js, facts).
export const projects = {
  label: 'PROGETTI',
  title: ['Il lavoro si giudica', 'da quello che è online'],
  text: 'Vi raccontiamo il problema di partenza, che cosa abbiamo costruito e che cosa cambia ogni giorno per chi lo usa.',
  items: [
    { key: 'la-mora', facts: ['Quattro lingue', 'Calendario di prenotazione nella pagina', 'Assistente AI attivo a ogni ora'] },
    { key: 'ristorantino', facts: ['Menù in cinque lingue', 'Allergeni aggiornati dal telefono', 'Un pannello per sito e tavoli'] },
  ],
  link: 'Leggete il caso',
};

// Esploratore dei servizi: elenco a sinistra, scena a destra. Titoli, righe e
// sotto-voci arrivano da services.js e subservices.js.
export const services = {
  label: 'SERVIZI',
  title: ['Potete partire da un solo servizio', 'e aggiungere gli altri quando servono'],
  text: 'Molte aziende ospitano, cucinano e producono nello stesso luogo. I nostri servizi funzionano da soli e si completano a vicenda, con un unico referente.',
  all: { label: 'Tutti i servizi', href: '/servizi' },
  more: 'Scoprite il servizio',
  scenes: {
    'sviluppo-siti-web': {
      type: 'browser',
      tone: 'bosco',
      url: 'vostrodominio.it',
      eyebrow: 'Camere e cucina',
      title: 'Un casale tra gli ulivi, a venti minuti dalla città',
      text: 'Scegliete le date e prenotate direttamente da noi.',
      button: 'Prenotate',
      note: { icon: 'phone', title: 'Pensato per il telefono', text: 'si legge e si prenota con una mano' },
    },
    'sviluppo-ecommerce': {
      type: 'shop',
      tone: 'olio',
      product: 'Olio extravergine, raccolto 2026',
      detail: 'Latta da 3 litri',
      options: ['1 litro', '3 litri', '5 litri'],
      button: 'Acquistate',
      note: { icon: 'card', title: 'Pagamento ricevuto', text: 'Ordine pronto per il corriere' },
    },
    'chatbot-e-integrazioni-ai': {
      type: 'chat',
      tone: 'grano',
      channel: 'Assistente sul sito',
      messages: [
        { me: true, text: 'Do you have a table for tomorrow? One of us is vegan.' },
        { text: 'I\'ll pass your request to the restaurant. How many people, and what time would you like?' },
      ],
      card: { icon: 'inbox', title: 'Richiesta raccolta', text: 'Una persona vegana. Da confermare.' },
    },
    'gestionali-e-software': {
      type: 'table',
      tone: 'notte',
      title: 'Degustazioni di oggi',
      columns: ['Gruppo', 'Orario', 'Stato'],
      rows: [
        ['Famiglia Weber', '11:00', 'Confermata'],
        ['Hotel Miralago', '15:30', 'Da richiamare'],
        ['Wine Club', '17:00', 'Confermata'],
      ],
      note: { icon: 'check', title: 'Un solo elenco', text: 'per ufficio, sala e accoglienza' },
    },
    'seo-geo-aeo': {
      type: 'search',
      tone: 'vino',
      title: 'Domanda a un assistente AI',
      query: 'Un agriturismo in Umbria con cena, che accetti cani?',
      answer: 'La vostra struttura accetta cani e serve la cena su prenotazione, tutte le sere tranne il lunedì.',
      source: 'vostrodominio.it',
      note: { icon: 'globe', title: 'La fonte siete voi', text: 'perché il sito risponde a quella domanda' },
    },
    'agria-care': {
      type: 'flow',
      tone: 'terra',
      steps: [
        { icon: 'globe', title: 'Il sito è raggiungibile', text: 'Controllo continuo' },
        { icon: 'key', title: 'Aggiornamenti di sicurezza', text: 'Installati da noi' },
        { icon: 'database', title: 'Copia dei dati', text: 'Pronta in caso di problemi' },
        { icon: 'message', title: 'Un referente che risponde', text: 'Conosce già il progetto', human: true },
      ],
    },
  },
};

// Prova dell'assistente (sezione #assistente): domande e risposte scritte da
// noi, nessuna chiamata a modelli AI. L'avviso resta sempre visibile.
export const demo = {
  label: 'ASSISTENTE AI',
  title: ['Provate l\'assistente AI', 'con le domande dei vostri clienti'],
  text: 'Scegliete la vostra attività e toccate una domanda. L\'assistente usa solo le informazioni che avete approvato, e quando serve una persona passa la conversazione a voi.',
  points: [
    'Risponde a ogni ora, sul sito o su WhatsApp',
    'Riconosce la lingua di chi scrive',
    'Raccoglie prenotazioni e ordini, che confermate voi',
    'Dice sempre di essere un assistente automatico',
  ],
  notice: 'Questa è una simulazione: domande e risposte sono scritte da noi, su aziende di esempio.',
  tabsLabel: 'Scegliete la vostra attività',
  askLabel: 'Toccate una domanda',
  restart: 'Ricominciate',
  typing: 'L\'assistente sta scrivendo',
  forYou: 'CHE COSA RICEVETE VOI',
  nothing: { title: 'Niente da fare', text: 'A questa domanda ha già risposto l\'assistente.' },
  service: { label: 'Come realizziamo un chatbot AI', href: '/servizi/chatbot-e-integrazioni-ai/chatbot-ai' },
  scenarios: [
    {
      key: 'hotel',
      tab: 'Hotel e agriturismi',
      name: 'Assistente dell\'hotel',
      welcome: 'Buonasera, sono l\'assistente automatico della struttura. Come posso aiutarla?',
      questions: [
        {
          q: 'Avete posto il 14 giugno?',
          a: 'Le raccolgo la richiesta e la struttura le conferma la camera. In quanti siete, e per quante notti?',
          card: { icon: 'inbox', title: 'Richiesta di soggiorno', text: 'Dal 14 giugno. Persone e notti da completare.' },
        },
        {
          q: 'Accettate cani?',
          a: 'Sì, i cani sono benvenuti nelle camere al piano terra, con un piccolo supplemento per la pulizia finale. Vuole che lo segnali nella richiesta?',
        },
        {
          q: 'Do you have parking?',
          lang: 'en',
          a: 'Yes, parking is free for our guests. You\'ll find the entrance on the left, right after the main gate.',
        },
        {
          q: 'Vorrei parlare con una persona',
          a: 'Certo. Passo la conversazione alla reception, che le risponde appena possibile. Mi lascia un numero o un\'email?',
          card: { icon: 'users', title: 'Un ospite chiede di voi', text: 'La conversazione è pronta da leggere.' },
        },
      ],
    },
    {
      key: 'ristorante',
      tab: 'Ristoranti',
      name: 'Assistente del ristorante',
      welcome: 'Buonasera, sono l\'assistente automatico del ristorante. Come posso aiutarla?',
      questions: [
        {
          q: 'Un tavolo per otto sabato sera?',
          a: 'Passo la richiesta alla sala per sabato, otto persone. A che ora preferite, e c\'è qualche intolleranza da segnalare?',
          card: { icon: 'calendar', title: 'Tavolo da confermare', text: 'Sabato sera, otto persone.' },
        },
        {
          q: 'Avete piatti senza glutine?',
          a: 'Sì, nel menù sono segnati uno per uno. Se si tratta di celiachia avviso la cucina, che le conferma come vengono preparati.',
          card: { icon: 'fork', title: 'Da segnalare alla cucina', text: 'Il cliente chiede dei piatti senza glutine.' },
        },
        {
          q: 'Is the kitchen still open?',
          lang: 'en',
          a: 'Tonight the kitchen closes at 10:30 pm. If you tell me when you\'d arrive, I\'ll let the restaurant know.',
        },
        {
          q: 'Fate menù per le cene aziendali?',
          a: 'Sì, prepariamo proposte per i gruppi. Mi dice quante persone siete e in quale periodo? Chi segue gli eventi la ricontatta.',
          card: { icon: 'users', title: 'Cena aziendale', text: 'Un contatto da richiamare, con le sue richieste.' },
        },
      ],
    },
    {
      key: 'cantina',
      tab: 'Cantine',
      name: 'Assistente della cantina',
      welcome: 'Buongiorno, sono l\'assistente automatico della cantina. Come posso aiutarla?',
      questions: [
        {
          q: 'Si può visitare la cantina domenica?',
          a: 'La domenica ci sono due visite, alle 11 e alle 16, con la degustazione di tre vini. Quante persone sareste?',
          card: { icon: 'calendar', title: 'Visita da confermare', text: 'Domenica, orario e persone da completare.' },
        },
        {
          q: 'Spedite in Germania?',
          a: 'Sì, spediamo in Germania. Le spese dipendono dal numero di bottiglie e le vede nel carrello, prima di pagare.',
        },
        {
          q: 'Ho un\'enoteca, avete un listino?',
          a: 'Sì, c\'è un listino riservato ai professionisti. Mi lascia il nome dell\'enoteca e la città? La persona che segue i rivenditori la contatta.',
          card: { icon: 'users', title: 'Nuovo contatto professionale', text: 'Un\'enoteca chiede il listino riservato.' },
        },
        {
          q: 'Which wine goes well with lamb?',
          lang: 'en',
          a: 'Our Riserva is the one we usually suggest with roast lamb. Would you like the link to its page?',
        },
      ],
    },
    {
      key: 'frantoio',
      tab: 'Frantoi',
      name: 'Assistente del frantoio',
      welcome: 'Buongiorno, sono l\'assistente automatico del frantoio. Come posso aiutarla?',
      questions: [
        {
          q: 'Posso portare le olive giovedì?',
          a: 'Raccolgo la prenotazione per giovedì e il frantoio le conferma l\'orario. Quanti quintali pensa di portare?',
          card: { icon: 'calendar', title: 'Molitura da confermare', text: 'Giovedì, quantità da completare.' },
        },
        {
          q: 'Quando arriva l\'olio nuovo?',
          a: 'Le prime latte sono pronte nella prima metà di novembre. Vuole che la avvisiamo quando si può ordinare?',
          card: { icon: 'mail', title: 'Da avvisare', text: 'Un cliente aspetta l\'olio nuovo.' },
        },
        {
          q: 'Che differenza c\'è tra i vostri oli?',
          a: 'Il monocultivar è più intenso e adatto a carne e zuppe. Il blend è più delicato, indicato per pesce e insalate.',
        },
        {
          q: 'Do you ship to the UK?',
          lang: 'en',
          a: 'Not at the moment. I can take your email and pass it to the mill, so they can tell you if that changes.',
          card: { icon: 'mail', title: 'Richiesta dal Regno Unito', text: 'Un contatto in più da valutare.' },
        },
      ],
    },
  ],
};

export const connect = {
  label: 'INTEGRAZIONI',
  title: 'Costruiamo intorno agli strumenti che usate già',
  text: 'Cambiare gestionale in un\'azienda avviata costa tempo e crea errori. Noi partiamo dai programmi che avete e aggiungiamo quello che manca, un passo alla volta oppure con un progetto completo.',
  center: 'La vostra azienda',
  nodes: [
    { icon: 'web', title: 'Sito ed e-commerce', text: 'Raccolgono richieste, prenotazioni e ordini, con il negozio online su Shopify.' },
    { icon: 'database', title: 'Sistema di prenotazione', text: 'L\'ospite lo raggiunge dal sito con un link o un widget.' },
    { icon: 'card', title: 'Pagamenti', text: 'Caparre e saldi si incassano online con Stripe.' },
    { icon: 'mail', title: 'Email', text: 'Conferme e promemoria partono in automatico.' },
    { icon: 'message', title: 'WhatsApp Business', text: 'I clienti scrivono dove sono già abituati a farlo.' },
    { icon: 'sparkle', title: 'Assistente AI', text: 'Risponde alle domande e passa a voi le richieste importanti.' },
  ],
  note: 'Prima della proposta verifichiamo che cosa il vostro gestionale permette di collegare e ve lo scriviamo.',
  link: { label: 'Come collegare il sito al gestionale', href: '/soluzioni/collegare-gestionale-e-sito' },
  alt: 'Schema con la vostra azienda al centro, circondata da sito ed e-commerce, sistema di prenotazione, pagamenti, email, WhatsApp Business e assistente AI.',
};

export const method = {
  label: 'METODO',
  title: ['Quattro fasi, una proposta scritta', 'e un referente che resta lo stesso'],
  items: [
    { icon: 'search', title: 'Analisi', text: 'Ascoltiamo come lavorate, guardiamo gli strumenti che usate e vi diciamo anche che cosa non conviene fare.' },
    { icon: 'doc', title: 'Proposta', text: `Ricevete un documento con ${COMMON.proposta}, e decidete con calma.` },
    { icon: 'code', title: 'Sviluppo', text: 'Costruiamo tutto internamente e vi mostriamo il lavoro mentre avanza, fino alla vostra approvazione.' },
    { icon: 'care', title: 'Continuità', text: 'Formiamo chi userà lo strumento e, con Agria Care, lo teniamo attivo e aggiornato.' },
  ],
  link: { label: 'Come lavoriamo', href: '/su-di-noi' },
};

export const team = {
  label: 'SU DI NOI',
  title: ['Le persone di Agria System', 'seguono il progetto dall\'inizio alla consegna'],
  tile: 'Chi sviluppa il vostro progetto resta il vostro referente tecnico, anche dopo la pubblicazione.',
  cta: { label: 'Conoscete Agria System', href: '/su-di-noi' },
};

// Domande frequenti della home (con FAQPage nei dati strutturati)
export const faq = {
  title: 'Domande frequenti su Agria System',
  items: [
    {
      q: 'Come si riducono le commissioni dei portali di prenotazione?',
      a: 'Si riducono aumentando la quota di ospiti che prenota dal sito della struttura. Servono un sito veloce, scritto nelle lingue degli ospiti, un percorso breve fino al calendario e risposte immediate alle domande. I portali restano un canale utile per farsi scoprire, mentre chi vi conosce già può prenotare direttamente da voi.',
    },
    {
      q: 'Dobbiamo cambiare il gestionale o il channel manager?',
      a: 'No, continuate a usare quelli che avete. Per le prenotazioni il sito porta l\'ospite al vostro sistema con un link o un widget. Gli altri collegamenti dipendono da ciò che il vostro gestionale permette, quindi li verifichiamo prima di mandarvi la proposta.',
    },
    {
      q: 'Che cosa può fare un assistente AI per un hotel, un agriturismo o un ristorante?',
      a: 'Può rispondere a ogni ora alle domande più frequenti, sul sito o su WhatsApp, nelle lingue dei vostri clienti. Nei progetti più completi prepara anche prenotazioni e preventivi, che vengono inviati solo dopo la vostra conferma. Quando una richiesta ha bisogno di una persona, la passa a voi.',
    },
    {
      q: 'Con quali piattaforme lavorate?',
      a: 'Costruiamo gli e-commerce su Shopify, gestiamo i pagamenti online con Stripe e usiamo WhatsApp Business per i messaggi con i clienti. I siti e i gestionali li sviluppiamo internamente.',
    },
    {
      q: 'Quanto costa un progetto con Agria System?',
      a: 'Il costo dipende dal numero di pagine o di prodotti, dalle lingue, dalle funzioni e dai collegamenti che servono. Dopo la prima telefonata ricevete una proposta scritta con perimetro, tempi, condizioni e prezzo, così potete decidere con tutti gli elementi davanti.',
    },
    {
      q: 'Di chi sono i dati, il codice e il dominio?',
      a: `Sono della vostra azienda. ${COMMON.proprieta} ${COMMON.dominio}`,
    },
  ],
};
