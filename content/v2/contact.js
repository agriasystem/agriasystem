// =====================================================================
//  CONTATTI v2 — pagina /contatti e modulo a domande (riscrittura del
//  25/12/2026, Lotto 4).
//  Campi e valori ammessi: lib/contact/fields.js. Il modulo è un solo
//  componente (components/v2/form/ContactForm.jsx) usato in tre forme:
//  pagina, finestra al centro, scheda della CTA finale.
//  Nessun calendario; l'indirizzo email non compare come contatto.
// =====================================================================

import { COMMON } from './terms.js';

export const meta = {
  title: 'Contatti: raccontateci il vostro progetto | Agria System',
  description:
    'Compilate il modulo o scriveteci su WhatsApp. Vi richiamiamo per capire come lavorate e poi ricevete una proposta scritta con perimetro, tempi e condizioni.',
  path: '/contatti',
};
export const updated = '2026-12-26';

export const page = {
  title: ['Raccontateci il progetto', 'e vi richiamiamo noi'],
  sub: 'Bastano poche risposte e i vostri recapiti per arrivare alla prima telefonata con un\'idea chiara di quello che vi serve.',
  steps: [
    { title: 'Ci scrivete', text: 'Usate il modulo oppure WhatsApp, come vi è più comodo.' },
    { title: 'Vi richiamiamo', text: 'Ci spiegate come lavorate oggi e che cosa vorreste cambiare.' },
    { title: 'Ricevete la proposta scritta', text: `Trovate ${COMMON.proposta} in un documento da leggere con calma.` },
  ],
  // telefono e WhatsApp sono lo stesso numero: un solo riquadro, due pulsanti
  contactLabel: 'Telefono e WhatsApp',
  call: 'Chiamateci',
  faq: [
    {
      q: 'Che cosa succede dopo l\'invio del modulo?',
      a: 'La richiesta viene registrata e Alessandro Poponi vi richiama per capire come lavorate e che cosa vi serve. Dopo la telefonata ricevete una proposta scritta con perimetro, tempi, condizioni e prezzo.',
    },
    {
      q: 'Che cosa serve per la prima telefonata?',
      a: 'Non servono documenti. È utile sapere quali programmi usate oggi, che cosa vi fa perdere più tempo e, se avete già un sito, tenerlo aperto mentre parliamo.',
    },
    {
      q: 'Possiamo contattarvi anche se non sappiamo ancora che cosa ci serve?',
      a: 'Sì. Nel modulo potete scegliere "Non lo so ancora" e raccontarci il problema con parole vostre. Nella telefonata cerchiamo di capire quale intervento conviene, e vi diciamo se secondo noi non ne serve nessuno.',
    },
    {
      q: 'Lavorate anche con aziende lontane da Perugia?',
      a: 'Sì, lavoriamo con aziende di tutta Italia. Telefonate, videochiamate e proposta scritta permettono di seguire il progetto senza spostamenti.',
    },
    {
      q: 'Come trattate i dati che vi inviamo?',
      a: 'Li usiamo solo per rispondere alla vostra richiesta e non vi iscriviamo ad alcuna newsletter. Tutti i dettagli sono nell\'Informativa privacy.',
      link: { label: 'Informativa privacy', href: '/privacy-policy' },
    },
  ],
};

export const form = {
  title: 'Consulenza gratuita',
  // sopra la prima domanda
  intro: 'Poche domande e i vostri recapiti, poi vi telefoniamo per capire che cosa vi serve.',
  progress: (n, total) => `${n} di ${total}`,
  // una domanda per schermata: al tocco di una risposta si passa alla successiva
  questions: {
    settore: { title: 'In che settore lavorate?', hint: 'Scegliete una risposta' },
    servizio: { title: 'Di che cosa avete bisogno?', hint: 'Scegliete la risposta più vicina alla vostra' },
    tempistica: { title: 'Quando vorreste partire?', hint: 'Scegliete una risposta, potete cambiarla al telefono' },
  },
  answers: 'Le vostre risposte',
  change: 'Modificate',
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
    addMessage: 'Aggiungete un messaggio',
    placeholders: {
      messaggio: 'Per esempio: abbiamo già un sito, usiamo un gestionale e vorremmo partire dalla prossima stagione',
    },
    // presa visione e richiesta, non consenso: la base giuridica sono le misure
    // precontrattuali chieste da chi scrive (privacy policy, punto 3)
    privacy: {
      before: 'Ho letto l\'',
      link: 'Informativa privacy',
      href: '/privacy-policy',
      after: ' e chiedo di essere ricontattato per questa richiesta.',
    },
    back: 'Indietro',
    submit: 'Inviate la richiesta',
    sending: 'Invio in corso…',
  },
  // dal 2 aprile 2026 Google tratta i dati di reCAPTCHA come responsabile e chiede
  // di togliere i rimandi alle proprie norme: l'informativa è la nostra
  recaptcha: { text: 'Modulo protetto da reCAPTCHA, un servizio di Google contro gli invii automatici. Dettagli nella', link: 'cookie policy', href: '/cookie-policy' },
  errorSummary: 'Controllate i campi evidenziati.',
  sendError: 'Non siamo riusciti a inviare la richiesta. Riprovate tra qualche istante, oppure scriveteci su WhatsApp.',
  noScript: 'Per inviare il modulo serve JavaScript attivo nel browser. Potete scriverci su WhatsApp al +39 366 344 5417.',
  close: 'Chiudi il modulo',
  // Dopo l'invio. Il tempo di richiamata non va scritto finché non lo indica Matteo.
  success: {
    title: (nome) => `Grazie ${nome}, abbiamo ricevuto la vostra richiesta`,
    caller: 'Vi contatterà Alessandro Poponi, che segue i clienti di Agria System fin dalla prima telefonata.',
    // ritaglio quadrato sul volto: nel tondo la foto intera tagliava il viso
    callerPhoto: { src: '/images/team/alessandro-poponi-volto.webp', width: 320, height: 320, alt: 'Alessandro Poponi' },
    steps: [
      { title: 'La richiesta è registrata', text: 'e arriva direttamente a chi vi contatterà.' },
      { title: 'Nella telefonata', text: 'ci raccontate come lavorate oggi e che cosa vorreste migliorare.' },
      { title: 'Dopo la telefonata', text: `ricevete una proposta scritta con ${COMMON.proposta}.` },
    ],
    whatsapp: 'Aggiungete dettagli su WhatsApp',
    // link al progetto del settore scelto (valore del campo settore)
    project: {
      Hospitality: { label: 'Guardate il progetto dell\'Agriturismo La Mora', href: '/progetti/agriturismo-la-mora' },
      Ristorazione: { label: 'Guardate il progetto del Ristorantino della Carne', href: '/progetti/il-ristorantino-della-carne' },
      default: { label: 'Guardate i nostri progetti', href: '/progetti' },
    },
  },
};

// CTA finale a due schede, uguale in tutte le pagine
export const finalCta = {
  form: { title: 'Raccontateci che cosa volete migliorare', text: 'Bastano poche risposte e i vostri recapiti, poi vi contattiamo noi per parlarne al telefono.' },
  whatsapp: {
    title: 'Se preferite, scriveteci su WhatsApp',
    text: 'Vi risponde una persona di Agria System. Bastano due righe su quello che vi serve per fissare insieme la telefonata.',
    // tre passi numerati nel riquadro scuro
    steps: [
      'Ci scrivete su WhatsApp oppure compilate il modulo.',
      'Vi telefoniamo per capire come lavorate oggi.',
      'Ricevete una proposta scritta con perimetro, tempi e condizioni.',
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
