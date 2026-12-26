// =====================================================================
//  ESEMPI ILLUSTRATI delle pagine servizio (26/12/2026). Ogni pagina ne ha tre,
//  in punti diversi: in apertura, accanto al problema e a metà pagina.
//
//  Chiave: slug del servizio (services.js) o del sotto-servizio
//  (subservices.js) o della soluzione (solutions.js). Per i sotto-servizi
//  l'apertura è il loro campo `scene`; le soluzioni non hanno il riquadro.
//  - hero     scena in apertura (solo servizi)
//  - problem  scena accanto al problema economico
//  - feature  { title: [prima, seconda], text, scene }  riquadro a metà pagina
//
//  I tipi di scena stanno in components/v2/Scene.jsx. Nomi, date e quantità
//  sono di esempio e la didascalia lo dice: niente risultati promessi, niente
//  percentuali, niente nomi di clienti veri.
// =====================================================================

export const illustrations = {
  // ---------------------------------------------------------------- SERVIZI
  'sviluppo-siti-web': {
    hero: {
      type: 'calendar', tone: 'bosco', month: 'Giugno 2027', offset: 1, days: 30,
      picked: [11, 12, 13], full: [5, 6, 19, 20, 26, 27], legend: ['Le date scelte', 'Date libere'],
      note: { icon: 'bed', title: 'Richiesta dal vostro sito', text: '11–14 giugno, 2 ospiti, con cena' },
    },
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Prenotazione dal portale', items: ['Commissione da pagare', 'Contatto del portale', 'Poche informazioni'] },
      after: { title: 'Prenotazione dal vostro sito', items: ['Nessuna commissione', 'Contatto vostro', 'Richiesta completa'] },
    },
    feature: {
      title: ['Lo stesso sito,', 'nella lingua di ogni ospite'],
      text: 'I testi si scrivono per chi li legge, senza tradurre parola per parola. Ogni lingua ha il suo indirizzo, così anche Google sa a chi mostrarla.',
      scene: {
        type: 'langs', tone: 'olio', title: 'Titolo della pagina camere',
        rows: [
          ['it', 'Italiano', 'Camere con vista sugli ulivi'],
          ['en', 'Inglese', 'Rooms overlooking the olive trees'],
          ['de', 'Tedesco', 'Zimmer mit Blick auf die Olivenbäume'],
          ['fr', 'Francese', 'Chambres avec vue sur les oliviers'],
        ],
      },
    },
  },
  'sviluppo-ecommerce': {
    hero: {
      type: 'shop', tone: 'vino', title: 'Negozio della cantina', icon: 'wine', product: 'Rosso Riserva 2021', detail: 'Cassa in legno',
      options: ['1', '6', '12'], selected: '6', button: 'Aggiungete al carrello',
      note: { icon: 'card', title: 'Nuovo ordine', text: '6 bottiglie, consegna a Monaco di Baviera' },
    },
    problem: {
      type: 'compare', tone: 'notte',
      before: { title: 'Vendita con un intermediario', items: ['Margine diviso', 'Cliente sconosciuto', 'Riordino affidato ad altri'] },
      after: { title: 'Vendita dal vostro negozio', items: ['Margine all\'azienda', 'Cliente nel vostro archivio', 'Riordino proposto da voi'] },
    },
    feature: {
      title: ['Gli ordini di ogni giorno', 'stanno in un solo elenco'],
      text: 'Privati, ristoranti e wine club arrivano nello stesso posto. Vedete che cosa spedire, che cosa è già pagato e chi sta aspettando.',
      scene: {
        type: 'table', tone: 'grano', title: 'Ordini di oggi', columns: ['Cliente', 'Ordine', 'Stato'],
        rows: [['M. Keller', '6 bottiglie', 'Da spedire'], ['Osteria del Ponte', '48 bottiglie', 'Listino riservato'], ['Wine club', 'Cassa di marzo', 'In preparazione']],
      },
    },
  },
  'chatbot-e-integrazioni-ai': {
    hero: {
      type: 'chat', tone: 'bosco', channel: 'Assistente sul sito',
      messages: [
        { me: true, text: 'Buonasera, si può cenare anche se non dormiamo da voi?' },
        { text: 'Sì, il ristorante è aperto a tutti su prenotazione. Per quante persone, e quando?' },
        { me: true, text: 'Quattro, venerdì alle 20:30.' },
      ],
      card: { icon: 'calendar', title: 'Cena da confermare', text: 'Venerdì alle 20:30, quattro ospiti esterni' },
    },
    problem: {
      type: 'log', tone: 'terra', title: 'Messaggi di una domenica',
      rows: [['08:40', 'Due richieste in inglese'], ['13:20', 'Una telefonata durante il pranzo'], ['19:05', 'Il prezzo per un gruppo di venti'], ['22:50', 'Una camera per domani']],
      note: { icon: 'chat', title: 'Tutti fuori orario', text: 'e tutti in attesa di una risposta' },
    },
    feature: {
      title: ['Prima di collegare un programma', 'vi diciamo se si può fare'],
      text: 'Controlliamo uno per uno gli strumenti che usate e vi scriviamo quali permettono un collegamento, in che modo e con quali limiti. Il progetto parte solo da ciò che funziona davvero.',
      scene: {
        type: 'table', tone: 'notte', title: 'Verifica dei collegamenti', columns: ['Strumento', 'Si collega', 'Come'],
        rows: [['Posta elettronica', 'Sì', 'Lettura e invio'], ['Negozio Shopify', 'Sì', 'Ordini e clienti'], ['Programma di magazzino', 'In parte', 'Sola lettura'], ['Vecchio gestionale', 'No', 'File esportato']],
      },
    },
  },
  'gestionali-e-software': {
    hero: {
      type: 'calendar', tone: 'olio', month: 'Moliture di ottobre 2026', offset: 3, days: 31,
      picked: [21, 22, 23], full: [15, 16, 17, 19, 20], legend: ['Con posti liberi', 'Da aprire'],
      note: { icon: 'database', title: 'Giovedì 22', text: 'Quattro conferimenti, 2.900 kg' },
    },
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Lo stesso ordine, scritto tre volte', items: ['Nel messaggio del cliente', 'Nel foglio Excel', 'Nel quaderno di cantina'] },
      after: { title: 'Lo stesso ordine, scritto una volta', items: ['Inserito nel gestionale', 'Visibile a chi serve', 'Stampato in PDF'] },
    },
    feature: {
      title: ['A fine stagione', 'i numeri sono già pronti'],
      text: 'Quantità per cliente, visite per mese, ordini per agente: gli elenchi si filtrano e si esportano in Excel, senza ricostruire nulla a mano.',
      scene: {
        type: 'table', tone: 'bosco', title: 'Riepilogo della campagna', columns: ['Cliente', 'Olive', 'Conferimenti'],
        rows: [['Az. Agr. Rossi', '4.200 kg', '6'], ['Podere Belvedere', '3.100 kg', '4'], ['Fratelli Conti', '1.850 kg', '3']],
        note: { icon: 'doc', title: 'Esportato in Excel', text: 'con un clic, per il commercialista' },
      },
    },
  },
  'seo-geo-aeo': {
    hero: {
      type: 'search', tone: 'bosco', title: 'Domanda a un assistente AI',
      query: 'Dove posso comprare olio nuovo direttamente dal frantoio, vicino a Spoleto?',
      answer: 'Il vostro frantoio vende direttamente al pubblico e spedisce in tutta Italia. L\'olio nuovo è disponibile da novembre.',
      source: 'vostrodominio.it',
      note: { icon: 'globe', title: 'La fonte siete voi', text: 'perché il sito risponde a quella domanda' },
    },
    problem: {
      type: 'checklist', tone: 'terra', title: 'Gli orari della stessa azienda',
      rows: [['Sito', 'Chiuso il martedì', 'ok'], ['Scheda Google', 'Chiuso il lunedì', 'fix'], ['Mappe di Apple', 'Sempre aperto', 'fix'], ['Portale di settore', 'Numero vecchio', 'fix']],
      note: { icon: 'search', title: 'Quattro risposte diverse', text: 'e il cliente non sa a chi credere' },
    },
    feature: {
      title: ['Vi mostriamo', 'dove comparite e dove no'],
      text: 'Poniamo a Google e agli assistenti AI le domande dei vostri clienti e segniamo chi viene nominato. Dopo il lavoro ripetiamo le stesse domande, così il confronto è alla pari.',
      scene: {
        type: 'table', tone: 'notte', title: 'Le domande dei vostri clienti', columns: ['Domanda', 'Google', 'Assistenti AI'],
        rows: [['Cena con camera vicino a Todi', 'Compare', 'Non citata'], ['Agriturismo che accetta cani', 'Non compare', 'Citata'], ['Degustazione di olio in Umbria', 'Compare', 'Citata']],
        note: { icon: 'doc', title: 'Il punto di partenza', text: 'misurato prima di cambiare qualsiasi cosa' },
      },
    },
  },
  'agria-care': {
    hero: {
      type: 'checklist', tone: 'bosco', title: 'Controlli del mese',
      rows: [['Disponibilità del sito', 'Regolare', 'ok'], ['Aggiornamenti di sicurezza', 'Installati', 'ok'], ['Copia dei dati', 'Eseguita', 'ok'], ['Modifiche richieste', 'Pubblicate', 'ok']],
      note: { icon: 'care', title: 'Ci pensiamo noi', text: 'voi continuate a lavorare' },
    },
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Senza manutenzione', items: ['Il guasto lo scopre un cliente', 'Aggiornamenti rimandati', 'Nessuna copia dei dati'] },
      after: { title: 'Con Agria Care', items: ['Disponibilità sotto controllo', 'Aggiornamenti installati', 'Copie di sicurezza'] },
    },
    feature: {
      title: ['Per una modifica', 'basta un messaggio'],
      text: 'Ci scrivete che cosa vi serve, vi diciamo se rientra nelle ore del piano e vi avvisiamo quando è pronta. A rispondervi è chi ha costruito il progetto.',
      scene: {
        type: 'chat', tone: 'grano', channel: 'Richiesta di assistenza',
        messages: [
          { me: true, text: 'Possiamo aggiungere il menù di Pasqua al sito?' },
          { text: 'Certo, rientra nelle ore del piano. Mandateci il testo e vi avvisiamo quando è online.' },
        ],
        card: { icon: 'check', title: 'Modifica pubblicata', text: 'Menù di Pasqua, approvato da voi' },
      },
    },
  },

  // ----------------------------------------------------------- SITI WEB
  'restyling-sito-web': {
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Il sito di oggi', items: ['Testi piccoli da telefono', 'Menù in un file PDF', 'Offerte di anni fa'] },
      after: { title: 'Il sito rifatto', items: ['Si legge con una mano', 'Menù e orari in chiaro', 'Un pulsante per prenotare'] },
    },
    feature: {
      title: ['Vedete il nuovo sito', 'mentre il vecchio resta online'],
      text: 'Lo aprite dal vostro telefono a un indirizzo riservato. Ci scrivete che cosa cambiare, noi correggiamo, e la pubblicazione parte solo quando lo approvate.',
      scene: {
        type: 'log', tone: 'grano', title: 'Revisione del nuovo sito',
        rows: [['Lunedì', 'La nuova home è pronta da guardare'], ['Martedì', 'Chiedete di spostare le offerte'], ['Mercoledì', 'La modifica è fatta'], ['Venerdì', 'Approvate e il sito va online']],
      },
    },
  },
  'landing-page': {
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Annuncio che porta alla home', items: ['Pagina generica', 'Offerta da cercare', 'Visita che finisce lì'] },
      after: { title: 'Annuncio che porta alla landing', items: ['Offerta in primo piano', 'Dubbi già chiariti', 'Richiesta inviata'] },
    },
    feature: {
      title: ['Ogni richiesta arriva', 'con le informazioni che servono'],
      text: 'Il modulo chiede solo quello che vi serve per rispondere, come quantità, data e recapito. La richiesta arriva nella vostra casella già in ordine.',
      scene: {
        type: 'email', tone: 'bosco', from: 'Dal modulo della pagina', subject: 'Prenotazione dell\'olio nuovo',
        rows: [['Prodotto', '6 latte da 3 litri'], ['Consegna', 'Bologna, entro novembre'], ['Cliente', 'Laura B., con telefono']], button: 'Rispondete',
      },
    },
  },
  // --------------------------------------------------------- E-COMMERCE
  'restyling-ecommerce': {
    problem: {
      type: 'compare', tone: 'olio',
      before: { title: 'Il carrello di oggi', items: ['Registrazione obbligatoria', 'Spese solo alla fine', 'Pagina lenta da telefono'] },
      after: { title: 'Il carrello nuovo', items: ['Acquisto anche da ospite', 'Spese visibili subito', 'Pagamento rapido'] },
    },
    feature: {
      title: ['Il giorno del cambio', 'il negozio non si ferma'],
      text: 'Il negozio attuale continua a vendere mentre prepariamo quello nuovo. Il passaggio avviene in un giorno tranquillo, con i controlli già fatti.',
      scene: {
        type: 'checklist', tone: 'notte', title: 'Prima del cambio',
        rows: [['Prodotti e fotografie', 'Trasferiti', 'ok'], ['Ordine di prova', 'Riuscito', 'ok'], ['Vecchi indirizzi', 'Collegati', 'ok'], ['Pubblicazione', 'Martedì mattina', 'todo']],
      },
    },
  },
  'ecommerce-monopagina': {
    problem: {
      type: 'compare', tone: 'vino',
      before: { title: 'Un catalogo per un prodotto', items: ['Categorie e filtri', 'Molte pagine vuote', 'Tanti passaggi'] },
      after: { title: 'Una pagina per un prodotto', items: ['Il racconto', 'La scelta del formato', 'Il pagamento'] },
    },
    feature: {
      title: ['Quando l\'olio finisce,', 'il negozio smette di venderlo'],
      text: 'Impostate quante latte avete e la disponibilità si aggiorna a ogni ordine. Nessuno compra quello che non c\'è più, e voi vedete in anticipo che cosa sta finendo.',
      scene: {
        type: 'table', tone: 'grano', title: 'Disponibilità', columns: ['Formato', 'Rimaste', 'Stato'],
        rows: [['1 litro', '86', 'In vendita'], ['3 litri', '12', 'Ultime latte'], ['5 litri', '0', 'Esaurito']],
      },
    },
  },
  // ----------------------------------------------------------- SOFTWARE
  'software-su-misura': {
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Un programma per tutti', items: ['Campi che non usate', 'Casi che non prevede', 'Fogli Excel accanto'] },
      after: { title: 'Un programma per voi', items: ['Solo ciò che vi serve', 'I vostri casi, previsti', 'Un posto solo'] },
    },
    feature: {
      title: ['Ogni persona entra', 'e trova solo quello che le serve'],
      text: 'Decidete voi chi può vedere, modificare o approvare. Chi lavora in produzione non si perde tra i prezzi, e chi sta in ufficio trova i dati già inseriti.',
      scene: {
        type: 'roles', tone: 'bosco', title: 'Accessi per reparto', columns: ['Lavori', 'Ordini', 'Prezzi'],
        rows: [['Produzione', true, false, false], ['Vendite', false, true, true], ['Ufficio', true, true, false], ['Titolare', true, true, true]],
      },
    },
  },
  'sviluppo-crm': {
    problem: {
      type: 'kanban', tone: 'vino',
      columns: [
        { title: 'Nuovi', cards: [['Enoteca del Corso', 'Dal sito, ieri'], ['Hotel Miralago', 'Telefonata']] },
        { title: 'In trattativa', cards: [['Osteria del Ponte', 'Offerta inviata'], ['Famiglia Weber', 'Visita fissata']] },
        { title: 'Chiusi', cards: [['Ristorante Al Porto', 'Primo ordine']] },
      ],
      note: { icon: 'users', title: 'Ogni richiesta ha un posto', text: 'e una persona che la segue' },
    },
    feature: {
      title: ['Prima di chiamare un cliente', 'sapete già a che punto siete'],
      text: 'Ordini, visite e telefonate stanno nella stessa scheda. Chi chiama riprende il discorso da dove si era interrotto, anche se a lasciarlo è stato un collega.',
      scene: {
        type: 'log', tone: 'olio', title: 'Scheda di Enoteca del Corso',
        rows: [['Marzo', 'Primo ordine, 60 bottiglie'], ['Giugno', 'Visita in cantina con due clienti'], ['Settembre', 'Chiede il listino 2027'], ['Oggi', 'Da richiamare alle 10']],
      },
    },
  },
  'portale-clienti': {
    problem: {
      type: 'chat', tone: 'terra', channel: 'Messaggi di stamattina',
      messages: [{ text: 'Mi rimandate il listino aggiornato?' }, { text: 'A che punto è il mio ordine?' }, { text: 'Avete ancora la scheda tecnica del Riserva?' }],
      card: { icon: 'inbox', title: 'Tre risposte da cercare', text: 'e sono solo le nove e mezza' },
    },
    feature: {
      title: ['Decidete voi', 'chi vede che cosa'],
      text: 'Un agente consulta listini e disponibilità, un cliente i propri ordini, un fornitore i documenti che lo riguardano. Gli accessi si creano e si sospendono dal pannello.',
      scene: {
        type: 'roles', tone: 'bosco', title: 'Permessi del portale', columns: ['Listini', 'Ordini', 'Documenti'],
        rows: [['Agente', true, true, false], ['Cliente', true, true, true], ['Fornitore', false, false, true]],
      },
    },
  },
  'web-app': {
    problem: {
      type: 'compare', tone: 'notte',
      before: { title: 'App negli store', items: ['Da cercare e scaricare', 'Da aggiornare', 'Due versioni da sviluppare'] },
      after: { title: 'Web app', items: ['Si apre da un codice', 'Sempre aggiornata', 'Una sola versione'] },
    },
    feature: {
      title: ['Scrivete un piatto una volta,', 'i clienti lo leggono nella loro lingua'],
      text: 'Il contenuto è uno solo e la web app lo mostra in ogni lingua che avete scelto. Le traduzioni si controllano prima della pubblicazione.',
      scene: {
        type: 'langs', tone: 'olio', title: 'Lo stesso piatto nel menù',
        rows: [
          ['it', 'Italiano', 'Zuppa di farro e ceci'],
          ['en', 'Inglese', 'Spelt and chickpea soup'],
          ['de', 'Tedesco', 'Dinkelsuppe mit Kichererbsen'],
          ['fr', 'Francese', 'Soupe d\'épeautre et de pois chiches'],
        ],
      },
    },
  },
  // ----------------------------------------------------------------- AI
  'chatbot-ai': {
    problem: {
      type: 'log', tone: 'notte', title: 'Le domande di una sera',
      rows: [['21:10', 'C\'è il parcheggio?'], ['21:45', 'Accettate animali?'], ['22:30', 'Haben Sie ein Familienzimmer?'], ['23:05', 'A che ora è la colazione?']],
      note: { icon: 'bed', title: 'La reception è chiusa', text: 'ma i clienti stanno scegliendo adesso' },
    },
    feature: {
      title: ['Ogni risposta parte', 'da un documento che avete approvato'],
      text: 'Prepariamo insieme le informazioni da cui il chatbot può attingere, come orari, camere, menù e condizioni. Quando la risposta non è lì, è istruito a passare la domanda a voi.',
      scene: {
        type: 'checklist', tone: 'grano', title: 'Base di conoscenza',
        rows: [['Camere e servizi', 'Approvato', 'ok'], ['Colazione e cena', 'Approvato', 'ok'], ['Regole per gli animali', 'Approvato', 'ok'], ['Listino 2027', 'Da approvare', 'todo']],
      },
    },
  },
  'chatbot-whatsapp': {
    problem: {
      type: 'log', tone: 'vino', title: 'Messaggi durante il servizio',
      rows: [['20:05', 'Avete un tavolo per quattro?'], ['20:20', 'Fate anche asporto?'], ['20:40', 'Lunedì siete aperti?'], ['21:15', 'Lasciate stare, abbiamo prenotato altrove']],
    },
    feature: {
      title: ['L\'assistente raccoglie le richieste,', 'voi decidete quali confermare'],
      text: 'Ogni prenotazione arriva con ora, persone e note. Vi basta un tocco per confermarla, oppure entrate nella conversazione e rispondete di persona.',
      scene: {
        type: 'table', tone: 'bosco', title: 'Prenotazioni di sabato', columns: ['Ora', 'Nome', 'Stato'],
        rows: [['20:00', 'Bianchi, 4 persone', 'Confermata'], ['20:30', 'Keller, 2 persone', 'Confermata'], ['21:00', 'Rossi, 8 persone', 'Da confermare']],
        note: { icon: 'click', title: 'Una da confermare', text: 'con una persona celiaca al tavolo' },
      },
    },
  },
  'agenti-ai': {
    problem: {
      type: 'log', tone: 'terra', title: 'Un preventivo per ottanta persone',
      rows: [['Lunedì', 'Arriva la richiesta'], ['Martedì', 'Cercate date, sale e menù'], ['Giovedì', 'Scrivete la proposta'], ['Venerdì', 'Il cliente ha già scelto']],
    },
    feature: {
      title: ['Tutto quello che fa l\'agente', 'resta scritto'],
      text: 'Ogni lettura, ogni bozza e ogni invio ha una data e il nome di chi lo ha approvato. Se qualcosa non torna, sapete subito dove guardare.',
      scene: {
        type: 'log', tone: 'bosco', title: 'Registro dell\'agente',
        rows: [['09:12', 'Letta la richiesta di Villa dei Cedri'], ['09:12', 'Controllate tre date di settembre'], ['09:13', 'Preparata la bozza del preventivo'], ['09:40', 'Approvata da voi, email inviata']],
      },
    },
  },
  'automazione-processi': {
    problem: {
      type: 'compare', tone: 'notte',
      before: { title: 'Una richiesta gestita a mano', items: ['Leggere l\'email', 'Copiare i dati nel foglio', 'Scrivere la conferma', 'Ricordarsi il promemoria'] },
      after: { title: 'La stessa richiesta, automatica', items: ['Dati già nella scheda', 'Conferma inviata', 'Promemoria programmato', 'Tutto nel registro'] },
    },
    feature: {
      title: ['Il cliente riceve il messaggio giusto', 'nel giorno giusto'],
      text: 'Scrivete i testi una volta sola. L\'automazione li invia al momento stabilito, con il nome, la data e la lingua di ogni cliente.',
      scene: {
        type: 'email', tone: 'vino', from: 'Promemoria della cantina', subject: 'Vi aspettiamo domani alle 11',
        rows: [['Visita', 'Cantina e tre vini'], ['Persone', '2 adulti'], ['Ingresso', 'Dal cortile, a destra']], button: 'Aprite le indicazioni',
      },
    },
  },
  'consulenza-ai': {
    problem: {
      type: 'checklist', tone: 'notte', title: 'Abbonamenti AI già attivi',
      rows: [['Assistente di scrittura', 'Usato da uno', 'todo'], ['Trascrizione riunioni', 'Mai aperto', 'fix'], ['Generatore di immagini', 'Mai aperto', 'fix']],
      note: { icon: 'card', title: 'Tre canoni ogni mese', text: 'per uno strumento usato davvero' },
    },
    feature: {
      title: ['Ricevete un documento', 'che potete usare con chiunque'],
      text: 'Mette in ordine le attività dalla più utile alla meno conveniente, con i collegamenti possibili e i limiti. È scritto in parole semplici, così ne parlate in azienda prima di decidere.',
      scene: {
        type: 'doc', tone: 'olio', eyebrow: 'Analisi', title: 'L\'AI nella vostra azienda',
        rows: ['Come lavorate oggi', 'Dove l\'AI fa risparmiare tempo', 'Che cosa si può collegare', 'Che cosa resta alle persone', 'Il primo passo consigliato'],
      },
    },
  },

  // -------------------------------------------------------------- SOLUZIONI
  'prenotazioni-dirette': {
    hero: {
      type: 'calendar', tone: 'bosco', month: 'Settembre 2027', offset: 2, days: 30,
      picked: [9, 10, 11], full: [4, 5, 17, 18, 19], legend: ['Le date scelte', 'Date libere'],
      note: { icon: 'bed', title: 'Prenotazione diretta', text: 'Tre notti, confermate dal vostro booking engine' },
    },
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'L\'ospite torna dal portale', items: ['Commissione anche stavolta', 'Contatto del portale', 'Domande al telefono'] },
      after: { title: 'L\'ospite torna dal vostro sito', items: ['Nessuna commissione', 'Contatto della struttura', 'Risposte già nel sito'] },
    },
  },
  'vendita-online-e-horeca': {
    hero: {
      type: 'table', tone: 'vino', title: 'Un negozio, due listini', columns: ['Cliente', 'Listino', 'Ordine'],
      rows: [['Privato', 'Pubblico', '6 bottiglie'], ['Ristorante', 'Riservato', '48 bottiglie'], ['Enoteca', 'Riservato', '24 bottiglie']],
      note: { icon: 'cart', title: 'Un solo pannello', text: 'con gli ordini di tutti' },
    },
    problem: {
      type: 'log', tone: 'terra', title: 'Un ordine preso al telefono',
      rows: [['09:10', 'Il ristorante detta l\'ordine'], ['09:25', 'Cercate il suo listino'], ['10:40', 'Ricopiate tutto a mano'], ['15:00', 'Richiama per una correzione']],
      note: { icon: 'phone', title: 'Quattro passaggi', text: 'per un ordine che si ripete ogni mese' },
    },
  },
  'assistente-ai': {
    hero: {
      type: 'chat', tone: 'olio', channel: 'WhatsApp Business',
      messages: [
        { me: true, text: 'Buonasera, domani il frantoio è aperto?' },
        { text: 'Sì, dalle 8 alle 18. Vuole prenotare la molitura?' },
        { me: true, text: 'Sì, porto circa 500 chili.' },
      ],
      card: { icon: 'calendar', title: 'Molitura da confermare', text: 'Domani, circa 500 kg di olive' },
    },
    problem: {
      type: 'checklist', tone: 'notte', title: 'Messaggi di un sabato sera',
      rows: [['Siete aperti domani?', '21:15', 'fix'], ['Accettate cani?', '21:40', 'fix'], ['C\'è posto per quattro?', '22:05', 'fix']],
      note: { icon: 'chat', title: 'Tre domande semplici', text: 'che trovate la mattina dopo' },
    },
  },
  'collegare-gestionale-e-sito': {
    hero: {
      type: 'flow', tone: 'notte',
      steps: [
        { icon: 'cart', title: 'Arriva un ordine', text: 'Dal negozio online' },
        { icon: 'layers', title: 'I dati passano da soli', text: 'Con un registro di ogni operazione' },
        { icon: 'database', title: 'Il gestionale è aggiornato', text: 'Nessuno ha ricopiato niente', human: true },
      ],
    },
    problem: {
      type: 'compare', tone: 'terra',
      before: { title: 'Scritto tre volte', items: ['Nel negozio online', 'Nel gestionale', 'Nell\'email al magazzino'] },
      after: { title: 'Scritto una volta', items: ['Registrato nel negozio', 'Passato al gestionale', 'Inviato al magazzino'] },
    },
  },
  'da-excel-a-gestionale': {
    hero: {
      type: 'table', tone: 'olio', title: 'Conferimenti di oggi', columns: ['Cliente', 'Olive', 'Stato'],
      rows: [['Az. Agr. Rossi', '820 kg', 'In lavorazione'], ['Podere Belvedere', '640 kg', 'In attesa'], ['Fratelli Conti', '410 kg', 'Completato']],
      note: { icon: 'doc', title: 'Ricevuta in PDF', text: 'pronta da stampare' },
    },
    problem: {
      type: 'checklist', tone: 'terra', title: 'Cartella condivisa',
      rows: [['Olive 2026.xlsx', 'Lunedì', 'todo'], ['Olive 2026 (2).xlsx', 'Martedì', 'todo'], ['Olive finale.xlsx', 'Mercoledì', 'fix'], ['Olive finale vero.xlsx', 'Giovedì', 'fix']],
      note: { icon: 'search', title: 'Qual è quello giusto?', text: 'Dipende a chi lo chiedete' },
    },
  },
};
