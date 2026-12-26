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

// Etichette dei settori nelle pagine servizio
export const SECTOR = {
  ricettive: 'Per le strutture ricettive',
  vino: 'Nel settore vitivinicolo',
  olio: 'Per i frantoi e le aziende olivicole',
  ristorazione: 'Per la ristorazione',
};

// Fatti comuni a tutti i servizi
export const COMMON = {
  revisioni: 'Ogni progetto comprende tre giri di revisione.',
  garanzia: 'La garanzia sui difetti dura 60 giorni dal collaudo.',
  proprieta: 'I dati sono vostri da subito e il codice passa a voi al saldo.',
  dominio: 'Il dominio e i servizi a canone sono sempre intestati alla vostra azienda.',
  testi: 'Per i siti e i negozi ci occupiamo noi dei testi, che voi approvate prima della pubblicazione.',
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
  modifiche: 'Le modifiche le facciamo noi. Con Agria Care Plus sono comprese nelle ore del piano, mentre senza Agria Care le eseguiamo su richiesta, a ore.',
  care: 'Agria Care comprende hosting, controllo della disponibilità, aggiornamenti di sicurezza, backup, correzione dei difetti e il lavoro mensile su SEO e GEO. Il livello Plus aggiunge le modifiche a pagine e contenuti.',
  careTable:
    'Il livello Base comprende hosting, controllo della disponibilità, aggiornamenti di sicurezza, backup, correzione dei difetti senza consumare ore e il lavoro mensile su SEO e GEO. Il Plus aggiunge le modifiche a pagine e contenuti.',
  careObbligo: 'Facoltativo',
};

export const ECOMMERCE = {
  intestazione: 'Il negozio è intestato alla vostra azienda: prodotti, clienti e ordini stanno nel vostro account.',
  care: 'Agria Care comprende il controllo del negozio, la correzione dei difetti, l\'esportazione mensile di prodotti, clienti e ordini e il lavoro mensile su SEO e GEO. Il livello Plus aggiunge le modifiche al negozio e un report mensile.',
  careTable:
    'Il livello Base comprende il controllo del negozio, gli aggiornamenti di tema e app, la correzione dei difetti senza consumare ore, l\'esportazione mensile di prodotti, clienti e ordini e il lavoro mensile su SEO e GEO. Il Plus aggiunge le modifiche al negozio e un report mensile.',
  careObbligo: 'Facoltativo',
  camere: 'Le camere restano sul vostro sistema di prenotazione, che il negozio può richiamare con un link o un widget dopo una valutazione caso per caso.',
};

export const AI = {
  prova: 'Prima della consegna lo proviamo su 30 domande vere dei vostri clienti.',
  consumi: 'I consumi dell\'AI e di WhatsApp sono intestati alla vostra azienda, senza ricarichi.',
  tetto: 'Un tetto di spesa vi avvisa prima di superare la soglia che scegliete.',
  campione: 'Con Agria Care Plus, ogni mese controlliamo un campione di risposte vere.',
  collegamenti: 'Con Agria Care aggiorniamo noi i collegamenti quando i sistemi esterni cambiano.',
  care: 'Agria Care controlla le automazioni e aggiorna i collegamenti quando cambiano i sistemi esterni. Dal livello Plus gestisce il tetto di spesa, sostituisce il modello quando viene ritirato e verifica ogni mese un campione di risposte vere. Con assistenti e agenti i primi tre mesi sono compresi nel progetto.',
  careTable:
    'Il livello Base comprende il controllo e la correzione delle automazioni e l\'aggiornamento dei collegamenti quando cambiano i sistemi esterni. Dal Plus si aggiungono il tetto di spesa con avviso, la sostituzione del modello quando viene ritirato e la verifica mensile di un campione di risposte vere.',
  careObbligo: 'Obbligatorio con AI Essential e AI Complete, con i primi tre mesi compresi nel progetto, e facoltativo con Automation Basic',
  carePerche:
    'Un assistente resta sempre acceso e va controllato nel tempo, perché i sistemi esterni cambiano, i modelli vengono ritirati e le risposte vanno verificate. I primi tre mesi sono compresi nel progetto.',
};

export const SOFTWARE = {
  export: 'Ogni elenco si esporta in Excel quando vi serve, e i dati sono vostri da subito.',
  care: 'Agria Care comprende hosting, aggiornamenti di sicurezza e backup con una prova di ripristino ogni tre mesi. Dal livello Base si aggiungono le ore per richieste e modifiche. I primi tre mesi sono compresi nel progetto.',
  careTable:
    'Il livello Light comprende hosting, aggiornamenti di sicurezza e backup su due livelli con una prova di ripristino ogni tre mesi, senza ore incluse. Dal Base si aggiungono le ore per le vostre richieste e la correzione dei difetti senza consumarle.',
  careObbligo: 'Obbligatorio dalla pubblicazione, con i primi tre mesi compresi nel progetto',
  carePerche:
    'Un software usato ogni giorno ha bisogno di hosting, aggiornamenti di sicurezza e backup che si possano davvero ripristinare. I primi tre mesi sono compresi nel progetto.',
};

export const SEO = {
  care: 'Con Agria Care controlliamo ogni mese gli strumenti dei motori di ricerca, ripetiamo le venti domande agli assistenti AI, teniamo allineate le vostre schede e vi mandiamo un report leggibile. Il livello Plus aggiunge due contenuti aggiornati al mese e un articolo di stagione a trimestre. È facoltativo, e nei livelli Essential e Complete i primi due mesi sono compresi.',
  // piano «Visibilità» della pagina Agria Care
  careTable:
    'Il livello Base comprende il controllo mensile degli strumenti dei motori di ricerca, le venti domande ripetute agli assistenti AI, le schede tenute allineate e un report mensile leggibile. Il Plus aggiunge due contenuti aggiornati al mese, un articolo di stagione a trimestre e la misura allargata a trenta domande.',
  careObbligo: 'Facoltativo e senza hosting, perché il sito resta dove si trova, con i primi due mesi compresi nei livelli Essential e Complete',
};

export const CARE = {
  ore: 'I livelli che le prevedono comprendono ogni mese ore di lavoro per le vostre richieste.',
  difetti: 'Nei livelli con ore incluse, i difetti si correggono senza consumarle.',
  // durata e disdetta: una frase sola
  disdetta: 'Agria Care non ha una durata minima e si disdice per email, senza penali, con effetto dalla fine del mese. I vostri dati restano vostri.',
  obbligo:
    'È facoltativo per siti, negozi, visibilità e Automation Basic. È obbligatorio con assistenti e agenti AI e con gestionali e software, con i primi tre mesi compresi nel progetto.',
  oreNonUsate: 'Le ore valgono per il mese in corso e non si accumulano. I difetti si correggono senza consumare ore.',
  sitiDiAltri:
    'Il Care di siti, negozi, automazioni e software segue i progetti che consegniamo noi. Per un sito fatto da altri proponiamo il piano dedicato alla visibilità, dopo un\'analisi iniziale.',
  tempi:
    'Prendiamo in carico ogni richiesta entro un giorno lavorativo. Rispondiamo per email o WhatsApp dal lunedì al sabato, dalle 8:30 alle 13 e dalle 14 alle 19, e non offriamo assistenza h24.',
};

// Le stesse promesse nella forma usata in /llms.txt (terza persona)
export const LLMS = {
  proposta: 'Prima capisce come lavora l\'azienda, poi manda una proposta scritta con perimetro, tempi e condizioni.',
  proprieta: 'I dati sono dell\'azienda cliente da subito; il codice passa all\'azienda al saldo.',
  dominio: 'Dominio e servizi a canone sono intestati all\'azienda cliente.',
};
