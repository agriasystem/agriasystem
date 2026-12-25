// =====================================================================
//  CONDIZIONI v2 — le frasi che sul sito diventano promesse contrattuali
//  (Prompt 38, punto 7.3). Allineate al catalogo Agria v1.1 del 22/12/2026
//  (Prompt 39, 25/12/2026).
//  Stanno TUTTE qui, una volta sola: servizi, settori, soluzioni, Su di noi
//  e llms.txt le leggono da questo file. Per allinearle alle condizioni
//  generali si cambia qui e nient'altro: i componenti non si toccano.
//
//  Forma: oggetti di stringhe. COMMON vale per ogni progetto; le altre
//  chiavi valgono per un servizio (stessa chiave di content/v2/services.js).
// =====================================================================

// Fatti comuni a tutti i servizi
export const COMMON = {
  revisioni: 'Tre giri di revisione inclusi.',
  garanzia: '60 giorni di garanzia sui difetti dal collaudo.',
  proprieta: 'I dati sono vostri da subito. Il codice passa a voi al saldo.',
  dominio: 'Dominio e servizi a canone sempre intestati alla vostra azienda.',
  testi: 'Per i siti e i negozi i testi li scriviamo noi.',
  // usata dentro frasi più lunghe
  proposta: 'perimetro, tempi e condizioni',
};

// Formazione: solo e-commerce, gestionali e software e livelli 2 e 3 della pagina SEO
// (non i siti, non le automazioni). Catalogo Agria v1.1 del 22/12/2026.
export const FORMAZIONE = 'Dove serve usare qualcosa ogni giorno, la formazione in videochiamata è inclusa.';

// Su di noi, regola del metodo
export const METODO = {
  title: 'Prima capiamo come lavorate, poi la proposta',
  text: 'Prima capiamo come lavorate, poi vi mandiamo la proposta con perimetro, tempi e condizioni scritti.',
};

// Striscia "In ogni progetto"
export const COMMON_FACTS = [COMMON.revisioni, COMMON.garanzia, COMMON.proprieta, COMMON.dominio, COMMON.testi];

export const SITI = {
  modifiche: 'Le modifiche le facciamo noi. Con Agria Care Plus sono comprese ogni mese; senza Care le facciamo su richiesta, a ore.',
  care: 'Hosting, controllo della disponibilità, aggiornamenti di sicurezza, correzione dei difetti e SEO e GEO ottimizzati mese per mese. Con il livello Plus, anche le modifiche a pagine e contenuti.',
  careTable:
    'Hosting, controllo della disponibilità, aggiornamenti di sicurezza, correzione dei difetti senza consumare ore, SEO e GEO ottimizzati mese per mese. Con il Plus, modifiche a pagine e contenuti.',
  careObbligo: 'Facoltativo',
};

export const ECOMMERCE = {
  intestazione: 'Il negozio è intestato alla vostra azienda: prodotti, clienti e ordini stanno nel vostro account.',
  care: 'Controllo del negozio, correzione dei difetti, esportazione mensile di prodotti, clienti e ordini e SEO e GEO ottimizzati mese per mese. Con il livello Plus, la gestione e il miglioramento del negozio.',
  careTable:
    'Controllo del negozio, correzione dei difetti, esportazione mensile di prodotti, clienti e ordini, SEO e GEO ottimizzati mese per mese. Con il Plus, gestione e miglioramento del negozio.',
  careObbligo: 'Facoltativo',
  camere: 'Le camere restano sul vostro sistema di prenotazione: il collegamento si valuta insieme, caso per caso.',
};

export const AI = {
  prova: 'Prima della consegna lo proviamo su 30 domande vere dei vostri clienti.',
  consumi: 'I consumi dell\'AI e di WhatsApp sono intestati alla vostra azienda, senza ricarichi.',
  tetto: 'Un tetto di spesa vi avvisa prima di superare la soglia che scegliete.',
  campione: 'Con Agria Care Plus, ogni mese controlliamo un campione di risposte vere.',
  collegamenti: 'Con Agria Care aggiorniamo noi i collegamenti quando i sistemi esterni cambiano.',
  care: 'Con assistenti e agenti i primi tre mesi sono compresi nel progetto. Controlliamo i workflow e aggiorniamo i collegamenti quando cambiano i sistemi esterni. Dal livello Plus gestiamo il tetto di spesa con avviso, aggiorniamo il modello quando viene ritirato e controlliamo ogni mese un campione di risposte vere.',
  careTable:
    'Base: controllo e correzione dei workflow, aggiornamento dei collegamenti quando cambiano i sistemi esterni. Dal Plus: tetto di spesa con avviso, aggiornamento del modello quando viene ritirato, controllo mensile di un campione di risposte vere.',
  careObbligo: 'Obbligatorio con AI Essential e AI Complete, con i primi tre mesi compresi nel progetto. Facoltativo con Automation Basic.',
  carePerche:
    'Perché un assistente va controllato nel tempo: i sistemi esterni cambiano, i modelli vengono ritirati, le risposte vanno verificate. I primi tre mesi sono compresi nel progetto.',
};

export const SOFTWARE = {
  export: 'Ogni elenco si esporta in Excel, e i dati sono vostri.',
  care: 'I primi tre mesi sono compresi nel progetto. Hosting, backup con prova di ripristino ogni tre mesi e aggiornamenti di sicurezza. Dal livello Base, ore per richieste e modifiche.',
  careTable:
    'Light: hosting, backup su due livelli con prova di ripristino ogni tre mesi, aggiornamenti di sicurezza, senza ore incluse. Dal Base: ore per richieste e correzione dei difetti senza consumare ore.',
  careObbligo: 'Obbligatorio dalla pubblicazione. Primi tre mesi compresi nel progetto.',
  carePerche:
    'Perché un software in uso ha bisogno di hosting, backup provati e aggiornamenti di sicurezza. I primi tre mesi sono compresi nel progetto.',
};

export const SEO = {
  care: 'Con Agria Care continuiamo noi: controllo mensile degli strumenti dei motori di ricerca, le venti domande ripetute ogni mese, le schede tenute allineate e un report scritto in modo che si capisca. Nel livello superiore aggiorniamo anche contenuti e risposte ogni mese, con un articolo di stagione a trimestre. È facoltativo, e nei livelli 2 e 3 i primi due mesi sono compresi.',
  // piano «Visibilità» della pagina Agria Care
  careTable:
    'Base: Search Console e Bing controllati ogni mese, le venti domande ripetute agli assistenti AI, le vostre schede tenute allineate, un report mensile scritto in modo che si capisca. Plus: tutto il Base, due contenuti o risposte aggiornati ogni mese, un articolo di stagione a trimestre, la misura allargata a trenta domande.',
  careObbligo: 'Facoltativo. Nei livelli 2 e 3 i primi due mesi sono compresi. Non comprende l\'hosting: il sito resta dove si trova.',
};

export const CARE = {
  ore: 'Ore incluse ogni mese per le vostre richieste, nei livelli che le prevedono.',
  difetti: 'I difetti si correggono senza consumare le vostre ore.',
  // durata e disdetta: una frase sola
  disdetta: 'Nessun Agria Care ha durata minima: si disdice per email, senza penali, dalla fine del mese. I vostri dati restano vostri.',
  obbligo:
    'È facoltativo per siti, negozi, visibilità e Automation Basic. È obbligatorio con assistenti e agenti AI e con gestionali e software, con i primi tre mesi compresi nel progetto.',
  oreNonUsate: 'Le ore valgono per il mese in corso e non si accumulano. I difetti si correggono senza consumare ore.',
  sitiDiAltri:
    'Il Care di siti, negozi, automazioni e software segue i progetti che consegniamo noi. Per un sito fatto da altri c\'è il Care della visibilità, dopo l\'analisi iniziale.',
  tempi:
    'Prendiamo in carico ogni richiesta entro un giorno lavorativo, dal lunedì al sabato, dalle 8:30 alle 13 e dalle 14 alle 19, per email o WhatsApp. Non c\'è assistenza h24.',
};

// Le stesse promesse nella forma usata in /llms.txt (terza persona)
export const LLMS = {
  proposta: 'Prima capisce come lavora l\'azienda, poi manda una proposta scritta con perimetro, tempi e condizioni.',
  proprieta: 'I dati sono dell\'azienda cliente da subito; il codice passa all\'azienda al saldo.',
  dominio: 'Dominio e servizi a canone sono intestati all\'azienda cliente.',
};
