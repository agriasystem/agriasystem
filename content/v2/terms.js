// =====================================================================
//  CONDIZIONI v2 — le frasi che sul sito diventano promesse contrattuali
//  (Prompt 38, punto 7.3: [DA ALLINEARE ALLE CONDIZIONI GENERALI]).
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
  garanzia: '60 giorni di garanzia sui difetti dalla consegna.',
  proprieta: 'Codice e dati passano alla vostra azienda al saldo.',
  dominio: 'Dominio e servizi a canone sempre intestati alla vostra azienda.',
  testi: 'Testi scritti da noi.',
  // usata dentro frasi più lunghe
  proposta: 'perimetro, tempi e condizioni',
};

// Formazione: e-commerce, automazioni e software (non i siti)
export const FORMAZIONE = 'Formazione in videocall alla consegna.';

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
};

export const AI = {
  prova: 'Prima della consegna lo proviamo su 30 domande vere dei vostri clienti.',
  consumi: 'I consumi dell\'AI e di WhatsApp sono intestati alla vostra azienda, senza ricarichi.',
  tetto: 'Un tetto di spesa vi avvisa prima di superare la soglia che scegliete.',
  campione: 'Ogni mese controlliamo un campione di risposte vere.',
  collegamenti: 'Con Agria Care aggiorniamo noi i collegamenti quando i sistemi esterni cambiano.',
  care: 'I primi tre mesi sono compresi nel progetto. Controlliamo i workflow, aggiorniamo i collegamenti quando cambiano i sistemi esterni, aggiorniamo il modello quando viene ritirato e ogni mese controlliamo un campione di risposte vere.',
  careTable:
    'Controllo dei workflow, aggiornamento dei collegamenti quando cambiano i sistemi esterni, tetto di spesa con avviso, aggiornamento del modello quando viene ritirato, controllo mensile di un campione di risposte vere.',
  careObbligo: 'Obbligatorio dove c\'è un assistente o un agente. Primi tre mesi compresi nel progetto.',
  carePerche:
    'Perché un assistente va controllato nel tempo: i sistemi esterni cambiano, i modelli vengono ritirati, le risposte vanno verificate. I primi tre mesi sono compresi nel progetto.',
};

export const SOFTWARE = {
  export: 'Ogni elenco si esporta in Excel, e i dati sono vostri.',
  care: 'I primi tre mesi sono compresi nel progetto. Hosting, backup con prova di ripristino ogni tre mesi e aggiornamenti di sicurezza. Dal livello Base, ore per richieste e modifiche.',
  careTable: 'Hosting, backup su due livelli con prova di ripristino, aggiornamenti di sicurezza. Dal Base, ore per richieste e modifiche.',
  careObbligo: 'Obbligatorio dalla pubblicazione. Primi tre mesi compresi nel progetto.',
  carePerche:
    'Perché un software in uso ha bisogno di hosting, backup provati e aggiornamenti di sicurezza. I primi tre mesi sono compresi nel progetto.',
};

export const SEO = {
  care: 'Il controllo continuo si fa con Agria Care: il sito resta veloce, indicizzato e aggiornato.',
};

export const CARE = {
  ore: 'Ore incluse ogni mese per le vostre richieste, nei livelli che le prevedono.',
  difetti: 'I difetti si correggono senza consumare le vostre ore.',
  durata: 'Dove c\'è un agente AI, il piano è senza durata minima.',
  disdetta: 'Alla disdetta i dati restano vostri.',
  obbligo:
    'È facoltativo per siti ed e-commerce. È obbligatorio dove c\'è un assistente o un agente AI e per gestionali e software, con i primi tre mesi compresi nel progetto.',
};

// Le stesse promesse nella forma usata in /llms.txt (terza persona)
export const LLMS = {
  proposta: 'Prima l\'analisi, poi una proposta scritta con perimetro, tempi e condizioni.',
  proprieta: 'Codice e dati passano all\'azienda cliente.',
  dominio: 'Dominio e servizi a canone sono intestati all\'azienda cliente.',
};
