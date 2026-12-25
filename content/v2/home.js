// =====================================================================
//  HOME v2 — testi della home (riscrittura del 25/12/2026, Lotto 1).
//  Ordine delle sezioni: app/(site)/page.jsx.
//
//  Regole dei testi: frasi complete, registro «voi», nessun numero senza
//  fonte, nessun prezzo. Software di terzi nominati: solo Shopify, Stripe e
//  WhatsApp Business. I motori di prenotazione si raggiungono con un link o un
//  widget: niente promesse di collegamento al channel manager.
//
//  Forma: un oggetto per sezione; i titoli in due toni sono [prima, seconda]
//  e si leggono come una frase sola.
// =====================================================================

import { COMMON } from './terms.js';
import { LA_MORA_CONCIERGE } from './services.js';

export const meta = {
  title: 'Siti e AI per hotel, agriturismi, ristoranti, cantine e frantoi',
  description:
    'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per agriturismi, hotel, B&B, relais, masserie, strutture con spa, ristoranti, cantine e frantoi.',
  path: '/',
};
export const updated = '2026-12-25';

export const hero = {
  h1: 'Siti, e-commerce e assistenti AI per hotel, agriturismi, ristoranti, cantine e frantoi',
  sub: 'Agria System sviluppa gli strumenti digitali che portano prenotazioni e ordini diretti, riducono la dipendenza dai portali e lavorano insieme al gestionale che usate già.',
  secondary: { label: 'Provate l\'assistente AI di La Mora', href: LA_MORA_CONCIERGE },
};

export const showcase = {
  alt: 'Il calendario delle prenotazioni sul sito dell\'Agriturismo La Mora, aperto da computer, e il menù digitale del Ristorantino della Carne, aperto da telefono.',
  tiles: [
    'L\'ospite prenota dal sito della struttura',
    'L\'assistente AI risponde a ogni ora',
    'Il menù si legge in cinque lingue',
    'Gli allergeni si aggiornano dal telefono',
  ],
  cta: { label: 'Guardate i progetti', href: '/progetti' },
};

// Definizione dell'azienda, per chi legge e per gli assistenti AI. La
// distinzione da Agrisystem sta solo nei dati strutturati (lib/schema.js) e in
// /llms.txt (content/v2/llms.js), non nella pagina.
export const definition = {
  q: 'Che cos\'è Agria System',
  a: 'Agria System sviluppa siti web, e-commerce, gestionali e assistenti AI per strutture ricettive, ristoranti, cantine e frantoi. Ha sede a Perugia, lavora con aziende di tutta Italia e si occupa esclusivamente di soluzioni tecnologiche per il settore ricettivo ed enogastronomico. Sviluppiamo internamente ogni progetto, garantendo alla vostra azienda la piena proprietà dei dati e del codice sorgente.',
};

export const projects = {
  label: 'PROGETTI',
  title: ['I progetti che abbiamo realizzato', 'sono online e potete provarli'],
  text: 'Un agriturismo di Assisi e un ristorante di Milano lavorano con i siti che abbiamo costruito per loro. Apriteli dal vostro telefono e guardate come accompagnano il cliente.',
};

export const services = {
  label: 'SERVIZI',
  title: ['Potete partire da un solo servizio', 'e aggiungere gli altri quando servono'],
  text: 'Molte aziende ospitano, cucinano e producono nello stesso luogo. Per questo i nostri servizi funzionano da soli e si completano a vicenda, così camere, tavoli e vendita di vino e olio possono avere un unico referente.',
  all: { label: 'Tutti i servizi', href: '/servizi' },
  careButton: 'Scopri',
};

// Demo animata: ruoli al posto dei nomi, nessuna chiamata a modelli AI.
export const demo = {
  label: 'ASSISTENTE AI',
  title: ['L\'assistente AI prepara la risposta', 'e lascia a voi la decisione'],
  text: 'Una richiesta che arriva di sera, o in un\'altra lingua, spesso finisce a chi risponde per primo. L\'assistente la legge, prepara la risposta con il link di pagamento e aspetta la vostra conferma prima di chiudere prenotazioni e ordini.',
  notice: 'Questa animazione è un esempio e mostra il percorso di una richiesta.',
  tabsLabel: 'Scenari',
  replay: 'Rivedete il percorso',
  scenarios: [
    {
      key: 'soggiorno',
      tab: 'Soggiorno con extra',
      steps: [
        { icon: 'inbox', title: 'Richiesta', text: 'Un ospite da Monaco chiede tre notti a giugno per due persone, con cena, degustazione ed e-bike.' },
        { icon: 'sparkle', title: 'L\'assistente la legge', text: 'Riconosce date, ospiti ed extra, e risponde in tedesco.' },
        { icon: 'database', title: 'Gestionale', text: 'Verifica la disponibilità e prepara la prenotazione da confermare.' },
        { icon: 'card', title: 'Pagamento', text: 'Prepara il link per la caparra, con soggiorno ed extra.' },
        { icon: 'click', title: 'Confermate con un clic', text: 'Leggete il riepilogo e decidete voi se approvarlo.', human: true },
        { icon: 'check', title: 'Conferma all\'ospite', text: 'L\'ospite riceve la conferma con il link di pagamento.' },
      ],
    },
    {
      key: 'ordine',
      tab: 'Ordine da un ristorante',
      steps: [
        { icon: 'inbox', title: 'Richiesta', text: 'Un ristorante di Milano ordina dal listino riservato: tre etichette, più cartoni.' },
        { icon: 'sparkle', title: 'L\'assistente la legge', text: 'Riconosce il cliente e applica il suo listino.' },
        { icon: 'database', title: 'Gestionale', text: 'Controlla le giacenze e prepara l\'ordine.' },
        { icon: 'card', title: 'Pagamento', text: 'Prepara il link di pagamento con le condizioni del cliente.' },
        { icon: 'click', title: 'Confermate con un clic', text: 'Leggete l\'ordine e decidete voi se approvarlo.', human: true },
        { icon: 'check', title: 'Conferma al cliente', text: 'Il ristorante riceve il riepilogo e la data di spedizione.' },
      ],
    },
    {
      key: 'degustazione',
      tab: 'Degustazione con caparra',
      steps: [
        { icon: 'inbox', title: 'Richiesta', text: 'Una coppia in viaggio chiede una degustazione per sabato pomeriggio.' },
        { icon: 'sparkle', title: 'L\'assistente la legge', text: 'Propone gli orari liberi e il tipo di degustazione.' },
        { icon: 'calendar', title: 'Calendario', text: 'Tiene il posto nel calendario delle visite.' },
        { icon: 'card', title: 'Pagamento', text: 'Prepara il link per la caparra.' },
        { icon: 'click', title: 'Confermate con un clic', text: 'Leggete la prenotazione e decidete voi se approvarla.', human: true },
        { icon: 'check', title: 'Conferma ai visitatori', text: 'Ricevono orario, indirizzo e ricevuta della caparra.' },
      ],
    },
  ],
  real: { label: 'Provate l\'assistente AI attivo sul sito di La Mora', href: LA_MORA_CONCIERGE },
  service: { label: 'Scoprite i chatbot e le integrazioni AI', href: '/servizi/chatbot-e-integrazioni-ai' },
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

export const fit = {
  title: ['Agria System è la scelta giusta', 'per chi vuole decidere da solo come vendere'],
  items: [
    'Cercate più prenotazioni e ordini diretti, per lasciare meno commissioni ai portali.',
    'Ricopiate ogni giorno gli stessi dati da un programma all\'altro e volete smettere.',
    'Il sito, il codice e i dati dei clienti devono appartenere alla vostra azienda.',
    'Preferite un referente tecnico che conosce il progetto perché lo ha sviluppato.',
    'Prima di decidere volete leggere perimetro, tempi e condizioni in una proposta scritta.',
    'Vi serve qualcuno che lavori solo con ospitalità, ristorazione, vino e olio.',
  ],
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
