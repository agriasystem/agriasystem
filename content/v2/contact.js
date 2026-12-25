// =====================================================================
//  CONTATTI v2 — pagina /contatti e modulo a due passi (Prompt 38, punti
//  7.7 e 9; documento della Fase A approvato il 19/12/2026).
//  Campi e valori ammessi: lib/contact/fields.js. Il modulo è un solo
//  componente (components/v2/form/ContactForm.jsx) usato in tre forme:
//  pagina, pannello laterale, scheda della CTA finale.
//  Nessun calendario; l'indirizzo email non compare come contatto.
// =====================================================================

import { COMMON } from './terms.js';

export const meta = {
  title: 'Contatti: parliamo del vostro progetto | Agria System',
  description:
    'Scriveteci dal modulo o su WhatsApp: vi richiamiamo noi e, dopo l\'analisi, vi mandiamo una proposta scritta con perimetro, tempi e condizioni.',
  path: '/contatti',
};
export const updated = '2026-12-25';

export const page = {
  title: ['Parliamo del vostro', 'progetto'],
  sub: 'Due domande, poi i vostri recapiti. Vi richiamiamo noi.',
  steps: [
    { title: 'Ci scrivete.', text: 'Dal modulo o su WhatsApp.' },
    { title: 'Vi richiamiamo noi.', text: 'Parliamo di come lavorate oggi e di cosa vi serve.' },
    { title: 'Vi mandiamo la proposta scritta.', text: `Con ${COMMON.proposta}, nero su bianco.` },
  ],
  // telefono e WhatsApp sono lo stesso numero: un solo riquadro, due pulsanti
  contactLabel: 'Telefono e WhatsApp',
  call: 'Chiamateci',
  faq: [
    {
      q: 'Cosa succede dopo l\'invio del modulo?',
      a: 'Vi richiamiamo noi. Parliamo di come lavorate oggi e, dopo l\'analisi, vi mandiamo una proposta scritta.',
    },
    {
      q: 'Cosa serve per la prima telefonata?',
      a: 'Nessun documento. Basta sapere quali strumenti usate oggi e cosa vorreste cambiare. Se avete un sito, tenetelo aperto.',
    },
    {
      q: 'Come trattate i dati che vi inviamo?',
      a: 'Li usiamo solo per rispondere alla vostra richiesta. Nessuna iscrizione a newsletter. I dettagli sono nell\'Informativa privacy.',
      link: { label: 'Informativa privacy', href: '/privacy-policy' },
    },
  ],
};

export const form = {
  title: 'Parliamo del vostro progetto',
  progress: (n) => `Passo ${n} di 2`,
  step1: {
    title: 'Di cosa avete bisogno?',
    settore: 'In che settore lavorate?',
    servizio: 'Qual è il vostro obiettivo?',
    tempistica: 'Quando vorreste partire?',
    note: 'Potete cambiare tutto anche dopo, al telefono.',
    next: 'Avanti',
  },
  step2: {
    title: 'Come vi ricontattiamo?',
    labels: {
      nome: 'Nome',
      cognome: 'Cognome',
      azienda: 'Azienda',
      email: 'Email',
      telefono: 'Numero di telefono',
      prefisso: 'Prefisso internazionale',
      preferenza: 'Come preferite essere ricontattati?',
      messaggio: 'Volete aggiungere qualcosa?',
    },
    optional: 'Facoltativo',
    placeholders: {
      azienda: 'Il nome della vostra azienda',
      messaggio: 'Es. abbiamo già un sito, usiamo un gestionale, vorremmo partire dalla prossima stagione…',
    },
    privacy: {
      before: 'Ho letto l\'',
      link: 'Informativa privacy',
      href: '/privacy-policy',
      after: ' e acconsento al trattamento dei miei dati per essere ricontattato in merito alla richiesta inviata.',
    },
    back: 'Indietro',
    submit: 'Inviate la richiesta',
    sending: 'Invio in corso…',
  },
  recaptcha: {
    before: 'Questo sito è protetto da reCAPTCHA: si applicano le ',
    privacy: 'Norme sulla privacy',
    privacyHref: 'https://policies.google.com/privacy',
    middle: ' e i ',
    terms: 'Termini di servizio',
    termsHref: 'https://policies.google.com/terms',
    after: ' di Google.',
  },
  errorSummary: 'Controllate i campi evidenziati.',
  sendError: 'Non siamo riusciti a inviare la richiesta. Riprovate tra qualche istante, oppure scriveteci su WhatsApp.',
  noScript: 'Per inviare il modulo serve JavaScript attivo nel browser. Potete scriverci su WhatsApp al +39 366 344 5417.',
  close: 'Chiudi il modulo',
  // Dopo l'invio. Il tempo di richiamata non va scritto finché non lo indica Matteo.
  success: {
    title: (nome) => `Grazie, ${nome}. Vi richiamiamo noi.`,
    caller: 'Vi richiama Alessandro Poponi.',
    callerPhoto: { src: '/images/team/alessandro-poponi.webp', width: 1067, height: 1600, alt: 'Alessandro Poponi' },
    steps: [
      { title: 'Ci avete scritto.', text: 'La richiesta è registrata.' },
      { title: 'Vi richiamiamo noi.', text: 'Parliamo di come lavorate oggi e di cosa vi serve.' },
      { title: 'Vi mandiamo la proposta scritta.', text: `Con ${COMMON.proposta}, nero su bianco.` },
    ],
    whatsapp: 'Intanto scriveteci su WhatsApp',
    // link al progetto del settore scelto (valore del campo settore)
    project: {
      Hospitality: { label: 'Guardate cosa abbiamo fatto per l\'Agriturismo La Mora', href: '/progetti/agriturismo-la-mora' },
      Ristorazione: { label: 'Guardate cosa abbiamo fatto per Il Ristorantino della Carne', href: '/progetti/il-ristorantino-della-carne' },
      default: { label: 'Guardate i nostri progetti', href: '/progetti' },
    },
  },
};

// CTA finale a due schede, uguale in tutte le pagine
export const finalCta = {
  form: { title: 'Parliamo del vostro progetto', text: 'Due domande, poi i vostri recapiti. Vi richiamiamo noi.' },
  whatsapp: {
    title: 'Scriveteci su WhatsApp',
    text: 'Vi risponde una persona. Raccontateci in due righe cosa vi serve: da lì fissiamo la telefonata.',
    // tre passi numerati nel riquadro scuro
    steps: [
      'Scrivete su WhatsApp o compilate il modulo.',
      'Vi richiamiamo per capire come lavorate.',
      'Vi mandiamo la proposta scritta, con perimetro, tempi e condizioni.',
    ],
    button: 'Aprite WhatsApp',
  },
};

// Messaggi della rotta /api/contact per il visitatore
export const serverMessages = {
  generic: 'Non siamo riusciti a inviare la richiesta. Riprovate tra qualche istante, oppure scriveteci su WhatsApp.',
  recaptcha: 'Non siamo riusciti a verificare la richiesta. Riprovate tra qualche istante.',
  rate: 'Avete inviato troppe richieste in poco tempo. Riprovate tra qualche minuto, oppure scriveteci su WhatsApp.',
};
