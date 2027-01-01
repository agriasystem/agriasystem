// =====================================================================
//  Testi fissi della pagina /promo. Titolo, sottotitolo, nomi delle aree,
//  invito, PDF e contatto arrivano da Agria Commercial (lib/promo.js); qui
//  ci sono i testi del kit «Promo del mese» (05 Sorgenti, versione 1.0 di
//  dicembre 2026): voci delle tre aree e «Come funziona». Nessun prezzo.
// =====================================================================

export const label = 'Promo del mese';
export const interest = {
  button: 'Mi interessa, ricontattatemi',
  sending: 'Un momento…',
  done: 'Grazie, vi ricontattiamo a breve.',
  email: 'Scriveteci a',
};

export const areas = {
  title: 'Quello che di solito si aggiunge dopo, già incluso.',
  badge: 'Pacchetto ampliato',
  discount: '30% in meno',
  base: 'Tutto il pacchetto normale.',
  note: 'Le voci cambiano con il pacchetto scelto.',
  // match: riconosce l'area dal nome scritto nel gestionale. Un nome nuovo, che
  // qui non c'è, mostra la scheda con il solo pacchetto normale.
  items: [
    {
      match: /\bsit[oi]\b/i,
      title: 'Più richieste dirette, dal vostro sito.',
      extras: [
        'Il sito in una lingua in più, per i clienti stranieri.',
        'Pagine curate per farsi trovare su Google e dagli assistenti AI.',
        'Schede per vini, oli, piatti o camere.',
        'Più pagine per raccontare l’azienda e il territorio.',
      ],
    },
    {
      match: /\bnegozi|commerce/i,
      title: 'Più vendite dirette, dal vostro negozio.',
      extras: [
        'Una lingua in più e prodotti in più, già caricati con i testi.',
        'Abbonamenti o wine club, per ordini che si ripetono.',
        'Degustazioni, visite e corsi prenotabili online.',
        'Google Shopping e un listino riservato a ristoranti ed enoteche.',
        'Il passaggio dal negozio che avete già.',
      ],
    },
    {
      match: /automazion|\bAI\b/i,
      title: 'Meno lavoro a mano, ogni giorno.',
      extras: [
        'Un assistente AI che risponde ai clienti a ogni ora, sul sito o su WhatsApp.',
        'Più flussi automatici per le attività che si ripetono.',
        'I sistemi che usate già, collegati tra loro.',
        'Un canale in più e più lingue per l’assistente.',
        'Agenti AI che portano avanti compiti al posto vostro.',
      ],
    },
  ],
};

export const how = {
  title: 'Come funziona.',
  steps: [
    { title: 'Videocall', text: 'Vi mostriamo la promo per la vostra azienda, sull’area che vi serve.' },
    { title: 'Proposta', text: 'Analizziamo l’azienda e vi presentiamo la Proposta in una seconda videocall.' },
    { title: 'Si parte', text: 'Si paga in due o tre rate. Dalla consegna, 60 giorni di garanzia.' },
  ],
  facts: ['Un solo referente per tutto il progetto.', 'Codice e dati restano vostri.'],
};

export const contact = {
  line: 'Vi mostra la promo per la vostra azienda.',
  whatsapp: 'Scrivete su WhatsApp',
  phone: 'Telefono',
  email: 'Email',
  pdf: 'PDF',
  pdfLink: 'Aprite la promo in PDF',
};

// Anteprima del link (Open Graph e Twitter), quella che si vede su WhatsApp:
// immagine orizzontale fissa, 1200 × 630. L'immagine del kit (promo.immagine)
// è verticale e nelle anteprime viene tagliata.
export const preview = {
  url: '/images/brand/promo-og.png',
  width: 1200,
  height: 630,
  alt: 'Promo del mese di Agria System: 30% in meno sul pacchetto ampliato',
};

// Nessuna promo attiva nel gestionale: chi è Agria System e i contatti.
export const courtesy = {
  label: 'Chi siamo',
  title: 'Tecnologia per l’agroalimentare e l’ospitalità, da Perugia.',
};

// Contatto di riserva, se il gestionale non risponde (dati del kit).
export const fallbackContact = {
  nome: 'Alessandro Poponi',
  ruolo: 'Commerciale',
  foto: null,
  whatsapp: '+393347668669',
  linkWhatsapp: 'https://wa.me/393347668669',
  email: 'alessandro.poponi@agriasystem.com',
};
