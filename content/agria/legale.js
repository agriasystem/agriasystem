// =====================================================================
//  PAGINE LEGALI AGRIA — privacy policy, cookie policy, termini e note
//  legali. Scritte sull'elenco dei trattamenti rilevati nel codice
//  (servizi, dati, luoghi): se cambia un servizio del sito, aggiornare
//  qui e la data di ultimo aggiornamento (updated) delle sole pagine il cui
//  testo cambia davvero: la usano la pagina, i dati strutturati
//  (dateModified) e la sitemap. Template: components/agria/legal/.
//  Paragrafi con markup leggero: **grassetto**, [testo](/percorso) o
//  [testo](https://…). Voci di elenco: array di stringhe (list).
// =====================================================================

import { site } from '@/content/site';

const ADDRESS = `${site.address.street}, ${site.address.postalCode} ${site.address.city} (${site.address.province})`;
const MAIL = `[${site.email}](mailto:${site.email})`;
const CONTROLLER = `${site.founder}, ${site.legalForm}, P.IVA ${site.vat.replace(/^IT/, '')}, con sede in ${ADDRESS}, che opera con il marchio ${site.name}`;

// Infrastruttura verificata (27 settembre 2026). Se cambia la regione delle
// funzioni su Vercel, aggiornare VERCEL_FUNCTIONS_REGION, la frase sui
// trasferimenti al punto 6 della privacy ("funzioni di Vercel in Germania") e
// updated delle pagine che le citano (privacy e note legali).
const VERCEL_FUNCTIONS_REGION = 'Francoforte, Germania (regione fra1)';
const VERCEL_LOG_RETENTION = '1 giorno';
const RESEND_REGION = 'Irlanda (eu-west-1)';

const GARANTE = 'https://www.garanteprivacy.it';

export const legalPages = {
  privacy: {
    meta: {
      title: 'Privacy policy | Agria System',
      description: 'Come Agria System tratta i dati di chi visita il sito, di chi ci scrive e delle aziende che contattiamo noi: finalità, fornitori, conservazione e diritti.',
      path: '/privacy-policy',
    },
    // rifacimento 2027 (Prompt 38, punto 10): escono Google Analytics 4 e HubSpot, entra Vercel Web
    // Analytics, il modulo scrive su Agria Commercial.
    updated: '2026-12-30',
    title: 'Privacy policy',
    lead: 'Come trattiamo i dati di chi visita il sito, di chi ci contatta e delle aziende che contattiamo noi, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR).',
    sections: [
      {
        h2: '1. Titolare del trattamento',
        paragraphs: [
          `Il titolare del trattamento è ${CONTROLLER}.`,
          `Per qualsiasi domanda sui dati personali e per esercitare i diritti descritti sotto: ${MAIL}, telefono ${site.phone}.`,
        ],
      },
      {
        h2: '2. Quali dati trattiamo',
        paragraphs: ['**Dati di navigazione.** I sistemi che ospitano il sito registrano, per funzionamento e sicurezza, dati tecnici di ogni richiesta:'],
        list: ['indirizzo IP', 'tipo di browser e di dispositivo', 'pagina richiesta', 'data e ora'],
        after: [
          '**Dati sulla velocità delle pagine.** Vercel Speed Insights misura quanto velocemente si carica ogni pagina, insieme al tipo di browser, di dispositivo e di connessione e al paese. Le misure sono anonime: Speed Insights non usa cookie né altre memorie del browser e non assegna un identificativo a chi visita (si veda il punto 5).',
          '**Dati statistici aggregati.** Vercel Web Analytics conta le visite alle pagine e l\'uso di alcuni bottoni (modulo, concierge, WhatsApp, telefono), insieme alla provenienza della visita, al tipo di browser e di dispositivo e al paese. Le statistiche sono aggregate: Web Analytics non usa cookie né altre memorie del browser e non assegna a chi visita un identificativo persistente (si veda il punto 5). Agli eventi non inviamo mai nome, email, telefono, azienda, testo del messaggio o altri dati del modulo: registriamo solo quale bottone è stato usato e in quale pagina e, per il concierge, quante volte manca una risposta pronta, senza il testo della domanda. Non usiamo strumenti di profilazione o pubblicità.',
          '**Dati inviati con il modulo contatti.** Sono i dati che inserite nel modulo, più alcune informazioni tecniche. Li riceve Agria Commercial, il nostro gestionale commerciale interno (si veda il punto 5):',
        ],
        list2: [
          'nome e cognome',
          'email e telefono',
          'azienda e settore',
          'servizio di interesse, tempistica e messaggio',
          'come preferite essere ricontattati (telefonata o email)',
          'conferma di avere letto questa informativa, con la data della versione letta',
          'pagina e bottone da cui avete aperto il modulo, e tipo di canale da cui siete arrivati sul sito (per esempio Google, un assistente AI o LinkedIn), senza l\'indirizzo della pagina di partenza',
        ],
        after2: [
          '**Dati lasciati nel concierge.** Il concierge in basso a destra risponde in automatico con testi scritti da noi: non usa un modello di intelligenza artificiale. La ricerca della risposta avviene nel vostro browser. Le domande ci arrivano solo in due casi: la prima scritta da voi, insieme ai recapiti che vi chiediamo prima di rispondere, e l\'intera conversazione, se chiedete di parlare con una persona. I recapiti sono nome e cognome, azienda, settore, email e telefono, con la pagina e il tipo di canale da cui siete arrivati: li riceve Agria Commercial, come per il modulo. La conversazione resta nella pagina aperta: si cancella chiudendola, ricaricandola o con il pulsante "Cancellate tutto". Vi chiediamo di non scrivere dati sanitari, bancari o password.',
          '**Dati di sicurezza del modulo e del concierge.** Quando usate un campo dei recapiti, e solo allora, il servizio Google reCAPTCHA raccoglie dati tecnici del dispositivo e di interazione con la pagina, per distinguere le persone dai sistemi automatici (si veda il punto 5). L\'indirizzo IP serve a questa verifica e a limitare gli invii ripetuti: non viene registrato nel gestionale.',
          '**Dati che ci inviate per altri canali.** Email, telefonate e messaggi WhatsApp contengono i dati che scegliete di condividere.',
          '**Commenti su Instagram.** Se commentate un nostro contenuto con la parola indicata per ricevere un link, trattiamo il nome del vostro profilo, l\'immagine, il testo del commento e il messaggio che vi mandiamo. Se aprite il link, vengono registrati il clic e, in modo approssimativo, il paese e la città.',
          '**Dati delle aziende che contattiamo per prime.** Lavoriamo con strutture ricettive, ristoranti, cantine e frantoi, e a volte siamo noi a scrivere per primi. Troviamo le aziende su Google Maps e leggiamo i dati da fonti pubbliche: il nome dell\'azienda, il numero di telefono e un indirizzo email pubblicati sul suo sito, di preferenza quello generico (come info@). Se l\'azienda non ha un sito, leggiamo nome e telefono dalla sua scheda pubblica su Google Maps. Se poi parliamo al telefono, registriamo il nome e il ruolo di chi ci risponde. Non acquistiamo elenchi di indirizzi.',
          '**Dati della pagina della promo.** Il link alla promo del mese che vi mandiamo contiene un codice personale, legato alla vostra azienda: nell\'indirizzo non compaiono nomi né recapiti. Se la pagina resta aperta e visibile per qualche secondo, registriamo che l\'azienda l\'ha visitata, con il giorno, l\'ora e il numero di visite. Se premete "Mi interessa, ricontattatemi", registriamo la richiesta e vi ricontattiamo. La pagina non usa cookie. Chi la apre senza codice non viene registrato.',
        ],
      },
      {
        h2: '3. Finalità e basi giuridiche',
        list: [
          '**Rispondere alla richiesta** e valutare con voi un possibile progetto. Base giuridica: misure precontrattuali adottate su vostra richiesta (art. 6, par. 1, lett. b GDPR).',
          '**Gestire la richiesta nel nostro CRM**: registrarla, assegnarla a un referente, ricordarci di ricontattarvi. Vale per il modulo e per i recapiti lasciati nel concierge. Base giuridica: misure precontrattuali e nostro legittimo interesse a organizzare le richieste ricevute (art. 6, par. 1, lett. b e f).',
          `**Scrivere per primi ad aziende dei nostri settori** per presentare i nostri servizi, con una email e, se non c'è risposta, una telefonata. Base giuridica: legittimo interesse a far conoscere la nostra attività ad altre imprese (art. 6, par. 1, lett. f GDPR). Potete opporvi in qualsiasi momento, senza spiegazioni: con il link di rimozione in fondo all'email, rispondendo "rimuovi", dicendolo al telefono o scrivendo a ${MAIL}. Da quel momento non vi contatteremo più.`,
          '**Sapere se la promo interessa alla vostra azienda**, per decidere se e quando ricontattarvi. Base giuridica: per la visita alla pagina, legittimo interesse a capire se la nostra proposta è utile (art. 6, par. 1, lett. f), a cui potete opporvi negli stessi modi; per il pulsante "Mi interessa, ricontattatemi", misure precontrattuali adottate su vostra richiesta (art. 6, par. 1, lett. b).',
          `**Inviare materiale a chi ce lo chiede**: una presentazione o una prima analisi, a chi durante la telefonata ci chiede di riceverla. Base giuridica: il vostro consenso (art. 6, par. 1, lett. a GDPR), raccolto durante la telefonata e registrato nel CRM con la data, il nome di chi ce l'ha chiesto e che cosa ha accettato di ricevere. Il consenso è revocabile in qualsiasi momento.`,
          '**Mandarvi il link chiesto con un commento su Instagram**: il messaggio parte in automatico, una sola volta, a chi scrive la parola indicata nel contenuto. Base giuridica: misure precontrattuali adottate su vostra richiesta (art. 6, par. 1, lett. b).',
          '**Proteggere il sito, il modulo e il concierge** da abusi e invii automatici, con reCAPTCHA, un limite alle richieste per indirizzo IP e i registri tecnici. Base giuridica: legittimo interesse alla sicurezza (art. 6, par. 1, lett. f).',
          '**Misurare la velocità del sito** e migliorare le pagine più lente, con misure anonime di Vercel Speed Insights. Base giuridica: legittimo interesse a offrire un sito veloce (art. 6, par. 1, lett. f).',
          '**Statistiche aggregate** sull\'uso del sito, per capire quali pagine e contenuti funzionano e migliorarli, con Vercel Web Analytics, senza cookie e senza profilazione. Base giuridica: legittimo interesse a migliorare il sito (art. 6, par. 1, lett. f).',
          '**Adempiere a obblighi di legge**, per esempio fiscali, se nasce un rapporto commerciale. Base giuridica: obbligo legale (art. 6, par. 1, lett. c).',
        ],
        after: ['Non inviamo newsletter e non cediamo i dati a terzi per finalità di marketing. Oltre al primo contatto descritto sopra, non inviamo comunicazioni promozionali a chi non ce le ha chieste.'],
      },
      {
        h2: '4. Conferimento dei dati',
        paragraphs: [
          'I campi del modulo indicati come obbligatori servono a rispondere alla richiesta: senza, non possiamo ricontattarvi. Gli altri dati sono facoltativi.',
        ],
      },
      {
        h2: '5. Fornitori che trattano i dati per nostro conto',
        // Se nel bot di Agria Commercial si riaccende OpenAI, va aggiunto qui, con il trasferimento negli Stati Uniti al punto 6.
        paragraphs: ['I dati sono trattati da persone autorizzate e da questi fornitori, nominati responsabili del trattamento dove previsto:'],
        list: [
          `**Vercel Inc.** (Stati Uniti): ospita il sito. Le funzioni che ricevono il modulo contatti e i recapiti del concierge girano a ${VERCEL_FUNCTIONS_REGION}; le pagine sono distribuite dalla rete di Vercel dal nodo più vicino al visitatore, che può trovarsi anche fuori dall'Unione europea. Tratta dati di navigazione e, per il tempo dell'invio, i dati del modulo.`,
          '**Vercel Speed Insights** (Vercel Inc.): misura quanto velocemente si caricano le pagine per chi le visita, così possiamo migliorarle. Registra la pagina, i tempi di caricamento, il tipo di browser, di dispositivo e di connessione e il paese, in forma anonima: non usa cookie né altre memorie del browser e non raccoglie dati che identificano chi visita.',
          '**Vercel Web Analytics** (Vercel Inc.): statistiche aggregate sulle visite e sull\'uso dei bottoni di contatto. Registra la pagina, la provenienza della visita, il tipo di browser e di dispositivo e il paese: non usa cookie né altre memorie del browser e non usa identificativi persistenti.',
          `**Google** (Google Ireland Limited e Google LLC): servizio reCAPTCHA per la sicurezza del modulo e del concierge. Dal 2 aprile 2026 Google tratta questi dati per nostro conto, come responsabile del trattamento, secondo le condizioni di Google Cloud.`,
          '**Google Workspace** (Google Ireland Limited): posta elettronica professionale. Ospita le caselle @agriasystem.com, in cui riceviamo le email che ci inviate e le notifiche interne con i dati di ogni nuova richiesta dal modulo, e da cui partono le email di primo contatto descritte al punto 3.',
          '**Google Maps Platform** (Google Ireland Limited e Google LLC): la usiamo per trovare le aziende dei nostri settori. Dal servizio conserviamo solo l\'identificativo del luogo; nome, telefono ed email li leggiamo dal sito dell\'azienda oppure, se non ha un sito, nome e telefono dalla sua scheda pubblica.',
          '**netcup GmbH** (Karlsruhe, Germania): ospita, in un data center nell\'Unione europea, il server di Agria Commercial, il nostro gestionale commerciale interno. Lì arrivano le richieste inviate dal modulo contatti e dal concierge, e lì gestiamo le aziende contattate e i dati della pagina della promo.',
          `**Resend** (Resend, Inc., Stati Uniti): invio delle email interne con cui il team riceve le nuove richieste, dalla regione ${RESEND_REGION}.`,
          '**CreatorFlow** (CreatorFlow Labs S.L., Madrid, Spagna): riconosce su Instagram i commenti con la parola indicata e manda il messaggio con il link. Conserva i dati su server nell\'Unione europea, in Irlanda.',
          '**Unsplash** (Unsplash Inc.): distribuisce alcune fotografie del sito e, per consegnarle, riceve l\'indirizzo IP e i dati tecnici del browser.',
        ],
        after: [
          'Se ci scrivete su WhatsApp, il messaggio è trattato anche da WhatsApp (Meta) secondo le sue condizioni. Lo stesso vale per i commenti e i messaggi su Instagram.',
        ],
      },
      {
        h2: '6. Trasferimenti fuori dall\'Unione europea',
        paragraphs: [
          'Vercel e Resend hanno sede negli Stati Uniti; Google appartiene a un gruppo statunitense. Anche quando i dati sono trattati in data center europei (funzioni di Vercel in Germania, invii di Resend in Irlanda, posta di Google Workspace), come anche per le statistiche di Vercel Web Analytics e le misure di Vercel Speed Insights, questi fornitori possono accedervi dagli Stati Uniti, e la rete di distribuzione di Vercel può servire le pagine da nodi fuori dall\'Unione europea.',
          'CreatorFlow conserva i dati nell\'Unione europea, ma si serve anche di fornitori con sede negli Stati Uniti.',
          'Questi trasferimenti avvengono sulla base della decisione di adeguatezza della Commissione europea sul Data Privacy Framework UE-USA, per i fornitori certificati, oppure delle clausole contrattuali standard approvate dalla Commissione.',
        ],
      },
      {
        h2: '7. Per quanto tempo conserviamo i dati',
        list: [
          '**Richieste di contatto**, dal modulo o dal concierge, senza un rapporto commerciale: 24 mesi dall\'ultimo contatto, poi cancellate.',
          '**Aziende contattate per prime** che non rispondono o non sono interessate: 24 mesi dall\'ultimo contatto, poi cancellate. Chi chiede di non essere più contattato resta solo in un elenco di esclusione, con il nome dell\'azienda e i recapiti, per evitare di ricontattarlo.',
          '**Visite alla pagina della promo e richieste "Mi interessa"**: insieme ai dati dell\'azienda, al massimo 24 mesi dall\'ultimo contatto. Il codice personale nel link smette di funzionare dopo 12 mesi, o subito se chiedete di non essere più contattati.',
          '**Commenti e messaggi automatici di Instagram**: in CreatorFlow finché usiamo il servizio, poi cancellati o resi anonimi entro 90 giorni dalla chiusura dell\'account. Potete chiederci di cancellarli prima.',
          '**Registri tecnici del server del programma** (compreso l\'indirizzo IP): 30 giorni.',
          '**Clienti**: per la durata del rapporto e, dopo, per i termini previsti dalla legge (per la documentazione contabile e fiscale, di norma 10 anni).',
          '**Email interne di notifica**: con gli stessi tempi della richiesta a cui si riferiscono.',
          '**Indirizzo IP per il limite alle richieste**: solo in memoria, per 10 minuti.',
          '**Conversazione con il concierge**: nella pagina aperta, fino alla chiusura. Se la passate a una persona, segue i tempi della richiesta di contatto.',
          `**Registri tecnici del sito** (log di Vercel): ${VERCEL_LOG_RETENTION}.`,
        ],
      },
      {
        h2: '8. I vostri diritti',
        paragraphs: [
          `Potete chiedere in qualsiasi momento l'accesso ai vostri dati, la rettifica, la cancellazione, la limitazione del trattamento e la portabilità, e opporvi ai trattamenti basati sul legittimo interesse (articoli 15-21 GDPR). Basta scrivere a ${MAIL}: rispondiamo entro un mese. Per non ricevere più nostre email basta usare il link di rimozione in fondo al messaggio o rispondere "rimuovi"; se vi abbiamo chiamato, potete dirlo anche al telefono. Vi mettiamo nell'elenco di esclusione e non vi ricontattiamo.`,
          'Non prendiamo decisioni basate solo su trattamenti automatizzati che producano effetti giuridici o incidano in modo significativo su di voi (articolo 22 GDPR).',
          `Se ritenete che il trattamento violi il GDPR, potete proporre reclamo al [Garante per la protezione dei dati personali](${GARANTE}).`,
        ],
      },
      {
        h2: '9. Minori',
        paragraphs: ['Il sito è rivolto ad aziende e professionisti. Non raccogliamo consapevolmente dati di minori di 14 anni.'],
      },
      {
        h2: '10. Cookie e modifiche',
        paragraphs: [
          'Le tecnologie usate nel browser sono descritte nella [cookie policy](/cookie-policy).',
          'Questa informativa può essere aggiornata: la data dell\'ultima modifica è indicata in cima alla pagina.',
        ],
      },
    ],
  },

  cookie: {
    meta: {
      title: 'Cookie policy | Agria System',
      description: 'Cookie e memorie del browser nel sito di Agria System: nessun cookie statistico o di profilazione, solo Google reCAPTCHA per la sicurezza di modulo e concierge.',
      path: '/cookie-policy',
    },
    // rifacimento 2027 (Prompt 38, punto 10): escono Google Analytics 4, l'avviso sui cookie, l'assistente e
    // il calendario di HubSpot.
    updated: '2026-12-26',
    title: 'Cookie policy',
    lead: 'Solo strumenti tecnici necessari. Nessun cookie statistico, nessuna pubblicità, nessuna profilazione.',
    sections: [
      {
        h2: '1. Cosa sono',
        paragraphs: [
          'I cookie e le memorie del browser (localStorage e sessionStorage) sono piccoli dati che un sito salva sul vostro dispositivo. Possono servire al funzionamento del sito (tecnici) oppure a misurare le visite (statistici). Questo sito usa solo strumenti tecnici necessari: nessun cookie statistico, nessuno strumento di profilazione o pubblicitario.',
        ],
      },
      {
        h2: '2. Strumenti tecnici del sito',
        paragraphs: [
          'Per funzionare, il sito non salva cookie propri né altre memorie nel browser. Vale anche per il concierge, che dimentica la conversazione quando chiudete la pagina. Per questo non trovate un avviso sui cookie: non c\'è una scelta da fare.',
        ],
      },
      {
        h2: '3. Sicurezza di modulo e concierge: Google reCAPTCHA',
        paragraphs: [
          'Quando usate un campo dei recapiti, nel modulo contatti o nel concierge, e solo allora, il sito carica Google reCAPTCHA, che li protegge da invii automatici. Se leggete le pagine, rispondete alle prime domande del modulo o toccate le domande pronte del concierge, reCAPTCHA non viene caricato.',
        ],
        list: [
          '**Cookie**: _GRECAPTCHA, impostato da Google sul dominio recaptcha.net per analizzare il rischio che l\'invio sia automatico.',
          '**Dati raccolti**: indirizzo IP, dati tecnici del dispositivo e del browser, interazione con la pagina.',
          '**Base giuridica**: legittimo interesse alla sicurezza (art. 6, par. 1, lett. f GDPR). Google tratta i dati per nostro conto, come responsabile del trattamento.',
          '**Alternativa**: per non usare reCAPTCHA potete telefonarci o scriverci per email o su WhatsApp.',
        ],
      },
      {
        h2: '4. Contenuti e pagine di terze parti',
        list: [
          '**Fotografie Unsplash**: il caricamento delle foto trasmette a Unsplash l\'indirizzo IP e i dati tecnici del browser, necessari a consegnare l\'immagine.',
          '**WhatsApp e Google Maps**: si aprono solo se cliccate i rispettivi collegamenti, con le condizioni dei rispettivi servizi.',
        ],
      },
      {
        h2: '5. Statistiche senza cookie',
        paragraphs: [
          'Per le statistiche aggregate sulle visite usiamo Vercel Web Analytics e, per la velocità delle pagine, Vercel Speed Insights. Nessuno dei due usa cookie o altre memorie del browser, e nessuno dei due assegna un identificativo persistente a chi visita. I dettagli sono nella [privacy policy](/privacy-policy). Pixel pubblicitari e cookie di profilazione non sono usati.',
        ],
      },
      {
        h2: '6. Come gestire i cookie',
        paragraphs: [
          'Potete cancellare o bloccare cookie e memorie in qualsiasi momento dalle impostazioni del browser.',
          `Titolare: ${CONTROLLER}. Contatti: ${MAIL}. Maggiori informazioni nella [privacy policy](/privacy-policy).`,
        ],
      },
    ],
  },

  terms: {
    meta: {
      title: 'Termini e condizioni | Agria System',
      description: 'Condizioni di uso del sito di Agria System: contenuti, proprietà intellettuale, servizi di terze parti, responsabilità e legge applicabile.',
      path: '/termini-e-condizioni',
    },
    // ultimo cambiamento del testo: 9a3edf2 (numero civico della sede, da content/site.js)
    updated: '2026-12-26',
    title: 'Termini e condizioni',
    lead: 'Le condizioni di uso di questo sito.',
    sections: [
      {
        h2: '1. Oggetto',
        paragraphs: [
          `Questo sito (il "Sito") è gestito da ${CONTROLLER}. Il Sito presenta i servizi di ${site.name} per strutture ricettive, ristoranti, cantine e frantoi e permette di inviare una richiesta di contatto. Non è un negozio online: sul Sito non si concludono acquisti né contratti. Navigando il Sito accettate questi termini.`,
        ],
      },
      {
        h2: '2. Contenuti',
        paragraphs: [
          'I contenuti del Sito, compresi gli articoli e le risposte automatiche del concierge, hanno scopo informativo e non costituiscono consulenza né offerta vincolante. Ogni proposta commerciale viene formalizzata per iscritto, separatamente, dopo un\'analisi delle esigenze. Le anteprime per settore sono illustrative. Curiamo l\'accuratezza dei contenuti, ma non possiamo garantire che siano sempre completi o aggiornati.',
        ],
      },
      {
        h2: '3. Proprietà intellettuale',
        paragraphs: [
          `Testi, grafiche, marchio ${site.name} e codice del Sito appartengono al titolare o sono usati su licenza, e sono protetti dalla normativa sul diritto d'autore e sulla proprietà industriale. Non è consentita la riproduzione, anche parziale, senza autorizzazione scritta.`,
          'Le fotografie provenienti da Unsplash sono pubblicate con la licenza Unsplash; autori e collegamenti sono nella pagina [crediti fotografici](/crediti-immagini).',
        ],
      },
      {
        h2: '4. Servizi di terze parti',
        paragraphs: [
          'Le richieste inviate dal modulo contatti e dal concierge le riceve Agria Commercial, il nostro gestionale commerciale interno, ospitato su un server di netcup GmbH in Germania (si veda la [privacy policy](/privacy-policy)). Alcune funzioni del Sito si appoggiano a servizi di terze parti: Google reCAPTCHA per la sicurezza di modulo e concierge, WhatsApp per il contatto diretto. Il loro uso è regolato anche dai rispettivi termini e informative.',
        ],
      },
      {
        h2: '5. Limitazione di responsabilità',
        paragraphs: [
          'Nei limiti consentiti dalla legge, il titolare non risponde di danni indiretti derivanti dall\'uso del Sito o dall\'impossibilità di usarlo, salvi i casi di dolo o colpa grave e quanto non derogabile per legge.',
        ],
      },
      {
        h2: '6. Collegamenti a siti terzi',
        paragraphs: ['Il Sito contiene collegamenti a siti di terze parti, sui quali non abbiamo controllo e dei cui contenuti e trattamenti di dati non siamo responsabili.'],
      },
      {
        h2: '7. Legge applicabile e foro competente',
        paragraphs: [
          'Questi termini sono regolati dalla legge italiana. Per le controversie relative all\'uso del Sito è competente il Foro di Perugia, salvo il foro inderogabile del consumatore previsto dalla legge.',
        ],
      },
      {
        h2: '8. Modifiche e contatti',
        paragraphs: [
          'Questi termini possono essere aggiornati: la data dell\'ultima modifica è indicata in cima alla pagina.',
          `Per domande: ${MAIL}, telefono ${site.phone}.`,
        ],
      },
    ],
  },

  notes: {
    meta: {
      title: 'Note legali | Agria System',
      description: 'I dati di chi gestisce il sito di Agria System: titolare, partita IVA, sede a Perugia e recapiti per comunicazioni e richieste.',
      path: '/note-legali',
    },
    // ultimo cambiamento del testo: 9a3edf2 (numero civico della sede, da content/site.js)
    updated: '2026-10-10',
    title: 'Note legali',
    lead: 'I dati di chi gestisce questo sito.',
    sections: [
      {
        h2: 'Titolare del sito',
        list: [
          `**Titolare**: ${site.founder}, ${site.legalForm}`,
          `**Marchio**: ${site.name}`,
          `**P.IVA**: ${site.vat.replace(/^IT/, '')}`,
          `**Sede**: ${ADDRESS}, Italia`,
          `**Email**: ${MAIL}`,
          `**Telefono**: ${site.phone}`,
        ],
      },
      {
        h2: 'Hosting',
        paragraphs: [`Il sito è ospitato da Vercel Inc. (Stati Uniti); le funzioni server girano a ${VERCEL_FUNCTIONS_REGION}.`],
      },
      {
        h2: 'Diritti',
        paragraphs: [
          `I contenuti del sito sono protetti dal diritto d'autore; le condizioni d'uso sono nei [termini e condizioni](/termini-e-condizioni). Autori delle fotografie: [crediti fotografici](/crediti-immagini). Trattamento dei dati: [privacy policy](/privacy-policy) e [cookie policy](/cookie-policy).`,
        ],
      },
    ],
  },
};
