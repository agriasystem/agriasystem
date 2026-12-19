// =====================================================================
//  HOME v2 — testi della home (Prompt 38, punto 7.1; documento della Fase A
//  approvato il 19/12/2026: hero variante 2, nessun testo conta i progetti).
//  Ordine delle sezioni: app/(site)/page.jsx.
//
//  Forma: un oggetto per sezione; i titoli in due toni sono [prima, seconda].
// =====================================================================

import { LA_MORA_CONCIERGE } from './services.js';

export const meta = {
  title: 'Siti, e-commerce e AI per agriturismi, cantine, frantoi e ristoranti',
  description:
    'Agria System sviluppa siti, e-commerce, gestionali e assistenti AI per agriturismi, hotel, B&B, strutture con spa, masserie, relais, cantine, frantoi e ristoranti.',
  path: '/',
};
export const updated = '2026-12-19';

export const hero = {
  h1: 'Più prenotazioni e ordini diretti. Meno ore a copiare dati.',
  sub: 'Siti, e-commerce, gestionali e assistenti AI per strutture ricettive, cantine, frantoi e ristoranti, collegati a quello che usate già.',
};

export const showcase = {
  alt: 'Schermate dei siti dell\'Agriturismo La Mora e del Ristorantino della Carne, su computer e telefono.',
  tiles: ['Prenotazione diretta dal sito', 'Concierge AI attivo', 'Menù in 5 lingue', 'Allergeni aggiornati dal telefono'],
  cta: { label: 'Guardate i progetti', href: '/progetti' },
};

export const projects = {
  label: 'PROGETTI',
  title: ['Progetti online.', 'Apriteli e provateli.'],
};

export const services = {
  label: 'SERVIZI',
  title: ['Un pezzo alla volta,', 'oppure tutto insieme.'],
  text: 'Ogni servizio funziona da solo e si collega agli altri. Partite da quello che vi serve oggi: il resto si aggiunge quando serve.',
  all: { label: 'Tutti i servizi', href: '/servizi' },
  careButton: 'Scopri',
};

// Demo animata: ruoli al posto dei nomi, nessuna chiamata a modelli AI.
export const demo = {
  label: 'ASSISTENTE AI',
  title: ['L\'assistente prepara tutto.', 'Voi confermate con un clic.'],
  text: 'Legge la richiesta, controlla disponibilità e listini, prepara la risposta e il link di pagamento. L\'ultima parola resta a voi.',
  notice: 'Esempio animato. Mostra il flusso, non è un assistente vero.',
  tabsLabel: 'Scenari',
  replay: 'Rivedete il flusso',
  scenarios: [
    {
      key: 'soggiorno',
      tab: 'Soggiorno con extra',
      steps: [
        { icon: 'inbox', title: 'Richiesta', text: 'Un ospite da Monaco chiede tre notti a giugno per due persone, con cena, degustazione ed e-bike.' },
        { icon: 'sparkle', title: 'L\'assistente la legge', text: 'Riconosce date, ospiti ed extra, e risponde in tedesco.' },
        { icon: 'database', title: 'Gestionale', text: 'Controlla la disponibilità e blocca la camera in attesa di conferma.' },
        { icon: 'card', title: 'Pagamento', text: 'Prepara il link per la caparra, con soggiorno ed extra.' },
        { icon: 'click', title: 'Confermate con un clic', text: 'Vedete il riepilogo e approvate.', human: true },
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
        { icon: 'click', title: 'Confermate con un clic', text: 'Vedete l\'ordine e approvate.', human: true },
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
        { icon: 'click', title: 'Confermate con un clic', text: 'Vedete la prenotazione e approvate.', human: true },
        { icon: 'check', title: 'Conferma ai visitatori', text: 'Ricevono orario, indirizzo e ricevuta della caparra.' },
      ],
    },
  ],
  real: { label: 'Volete vedere un assistente vero? Provate il concierge di La Mora', href: LA_MORA_CONCIERGE },
  service: { label: 'Chatbot e integrazioni AI', href: '/servizi/chatbot-e-integrazioni-ai' },
};

export const connect = {
  label: 'INTEGRAZIONI',
  title: 'Uniamo i vostri sistemi digitali.',
  text: 'Costruiamo tutto da zero oppure interveniamo su un pezzo alla volta, sopra quello che usate già.',
  center: 'La vostra azienda',
  nodes: [
    { icon: 'web', title: 'Sito', text: 'Richieste, prenotazioni e ordini entrano da qui.' },
    { icon: 'database', title: 'Gestionale o channel manager', text: 'Disponibilità, prezzi e ordini restano allineati.' },
    { icon: 'card', title: 'Pagamenti', text: 'Caparre e saldi con un link.' },
    { icon: 'mail', title: 'Email', text: 'Conferme e promemoria che partono da soli.' },
    { icon: 'message', title: 'WhatsApp', text: 'Le richieste arrivano già pronte da leggere.' },
    { icon: 'sparkle', title: 'Assistente AI', text: 'Risponde, prepara, e passa a voi la conferma.' },
  ],
  note: 'Lavoriamo sopra il gestionale e il channel manager che usate già.',
  link: { label: 'Collegare il sito al gestionale', href: '/soluzioni/collegare-gestionale-e-sito' },
  alt: 'Schema: al centro la vostra azienda, collegata a sito, gestionale o channel manager, pagamenti, email, WhatsApp e assistente AI.',
};

export const fit = {
  title: ['Siamo la scelta giusta', 'se…'],
  items: [
    '…volete che il sito porti prenotazioni e ordini veri.',
    '…volete smettere di copiare gli stessi dati in tre programmi.',
    '…volete il codice e i dati a nome vostro.',
    '…volete parlare con chi costruisce il progetto.',
    '…volete una proposta scritta, con perimetro, tempi e condizioni.',
    '…lavorate nell\'ospitalità, nel vino, nell\'olio o nella ristorazione.',
  ],
};

export const team = {
  label: 'SU DI NOI',
  title: ['Chi c\'è dietro.', 'Le persone che costruiscono il vostro progetto.'],
  tile: 'Sviluppiamo tutto internamente. Parlate con chi scrive il codice.',
  cta: { label: 'Su di noi', href: '/su-di-noi' },
};
