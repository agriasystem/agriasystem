// =====================================================================
//  PAGINA PROGETTI (Prompt 36, Parte C) — testi approvati da Matteo
//  Garuzzo, da usare così come sono. Template: app/(site)/progetti/page.jsx,
//  tour: components/agria/progetti/ProjectTour.jsx.
//
//  Schermate: catturate dai siti pubblicati il 1° dicembre 2026, una per punto
//  e per dispositivo (computer 1440×900, telefono 390×844 a densità 2), in
//  public/progetti/<progetto>/. Sono fisse: non seguono i cambiamenti dei siti.
//  Nomi e foto di chi recensisce sono coperti nelle schermate. dot: posizione
//  del punto numerato sulla schermata, in percentuale (x da sinistra, y
//  dall'alto). illustrative: schermata ricostruita, non fotografata (il
//  pannello del Ristorantino è privato).
// =====================================================================

export const meta = {
  title: 'Progetti: siti web realizzati per agriturismi e ristoranti | Agria System',
  description:
    'Due progetti online da esplorare: il sito di un agriturismo ad Assisi con prenotazione diretta e concierge AI, e quello di un ristorante a Milano con il menù aggiornato dal telefono.',
  path: '/progetti',
};

export const hero = {
  eyebrow: '( PROGETTI )',
  title: 'I nostri progetti, da esplorare.',
  lead: 'Due sistemi online, con clienti veri. Toccate i punti sulle schermate per vedere cosa fa ogni pezzo.',
};

export const tourLabels = {
  devices: { desktop: 'Computer', mobile: 'Telefono' },
  devicesLabel: 'Schermata',
  pointsLabel: 'Punti del tour',
  visit: 'Visitate il sito',
  newTab: 'si apre in una nuova scheda',
  illustrative: 'Schermata illustrativa: il pannello vero è privato.',
};

const shot = (project, device, key, dot, alt) => ({
  src: `/progetti/${project}/${device}-${key}.webp`,
  width: device === 'desktop' ? 1440 : 780,
  height: device === 'desktop' ? 900 : 1688,
  dot,
  alt,
});

export const projects = [
  {
    key: 'la-mora',
    label: 'HOSPITALITY · ASSISI, UMBRIA',
    name: 'Agriturismo La Mora',
    summary:
      'Cinque appartamenti con piscina a pochi chilometri da Assisi. Abbiamo rifatto il sito da zero: oggi vende soggiorni direttamente, in quattro lingue, e risponde agli ospiti anche di notte.',
    url: 'https://www.lamoraassisi.com',
    domain: 'lamoraassisi.com',
    business: { type: 'LodgingBusiness', name: 'Agriturismo La Mora' },
    points: [
      {
        key: 'prenotazione',
        title: 'Prenotazione diretta.',
        text: "Calendario e prezzi veri: l'ospite sceglie le date, prenota e versa la caparra sul sito, senza passare dai portali.",
        desktop: shot(
          'la-mora',
          'desktop',
          'prenotazione',
          { x: 50, y: 50 },
          'Il calendario di prenotazione del sito di La Mora, aperto sopra la pagina, con le date libere e gli appartamenti',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'prenotazione',
          { x: 50, y: 50 },
          'Il calendario di prenotazione di La Mora sul telefono, con le date libere e il primo appartamento',
        ),
      },
      {
        key: 'confronto',
        title: 'Confronto prezzi.',
        text: 'Stesso appartamento, stesse date: il sito mostra quanto si risparmia prenotando direttamente.',
        desktop: shot(
          'la-mora',
          'desktop',
          'confronto',
          { x: 50, y: 65.4 },
          'La sezione «Stesso appartamento, stesse date: confronta tu stesso» con il prezzo per notte prenotando sul sito',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'confronto',
          { x: 50, y: 64.7 },
          "Il confronto dei prezzi di La Mora sul telefono, con la scheda dell'agriturismo e il prezzo diretto",
        ),
      },
      {
        key: 'concierge',
        title: 'Concierge AI.',
        text: 'Risponde alle domande degli ospiti a qualunque ora, in più lingue.',
        desktop: shot(
          'la-mora',
          'desktop',
          'concierge',
          { x: 85.8, y: 63.1 },
          'Il concierge virtuale di La Mora aperto in basso a destra, con il messaggio di benvenuto e le domande suggerite',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'concierge',
          { x: 48.9, y: 52.1 },
          'Il concierge virtuale di La Mora aperto sul telefono, con il messaggio di benvenuto',
        ),
      },
      {
        key: 'recensioni',
        title: 'Recensioni Google.',
        text: 'Le recensioni arrivano da Google e si aggiornano da sole sul sito.',
        desktop: shot(
          'la-mora',
          'desktop',
          'recensioni',
          { x: 44.7, y: 41.1 },
          'La sezione delle recensioni di La Mora con il voto medio su Google e le schede delle recensioni, nomi e foto coperti',
        ),
        mobile: shot(
          'la-mora',
          'mobile',
          'recensioni',
          { x: 44.6, y: 65.7 },
          'Il voto medio su Google e una recensione di La Mora sul telefono, nome e foto coperti',
        ),
      },
      {
        key: 'whatsapp',
        title: 'Richieste su WhatsApp.',
        text: 'Un tocco e la richiesta arriva su WhatsApp, già pronta da leggere.',
        desktop: shot(
          'la-mora',
          'desktop',
          'whatsapp',
          { x: 68, y: 16.6 },
          'Il modulo «Invia una richiesta» di La Mora, con date, ospiti e appartamento preferito',
        ),
        mobile: shot('la-mora', 'mobile', 'whatsapp', { x: 82, y: 16.3 }, 'Il modulo «Invia una richiesta» di La Mora sul telefono'),
      },
      {
        key: 'lingue',
        title: 'Quattro lingue.',
        text: "Italiano, inglese, francese e tedesco, scritti per chi prenota dall'estero.",
        desktop: shot(
          'la-mora',
          'desktop',
          'lingue',
          { x: 80.2, y: 17.4 },
          "L'apertura del sito di La Mora con la piscina e il menu delle lingue aperto in alto a destra",
        ),
        mobile: shot('la-mora', 'mobile', 'lingue', { x: 42.8, y: 75 }, 'Il menu del sito di La Mora sul telefono, con le quattro lingue in basso'),
      },
      {
        key: 'pms',
        title: 'Collegato al PMS.',
        text: 'Prezzi e disponibilità sono sincronizzati con il gestionale della struttura.',
        desktop: shot(
          'la-mora',
          'desktop',
          'pms',
          { x: 50, y: 19.3 },
          'Le offerte attive di La Mora, lette dal gestionale della struttura, con sconto e date di validità',
        ),
        mobile: shot('la-mora', 'mobile', 'pms', { x: 50, y: 20.7 }, 'Le offerte attive di La Mora sul telefono, lette dal gestionale'),
      },
      {
        key: 'guide',
        title: 'Guide sul territorio.',
        text: "Articoli su Assisi e l'Umbria per farsi trovare da chi organizza il viaggio.",
        desktop: shot(
          'la-mora',
          'desktop',
          'guide',
          { x: 17, y: 61.3 },
          "Il blog di La Mora con le guide su Assisi e l'Umbria, in una fila di schede con foto",
        ),
        mobile: shot('la-mora', 'mobile', 'guide', { x: 34.4, y: 71.8 }, 'Il blog di La Mora sul telefono, con le prime schede delle guide'),
      },
    ],
  },
  {
    key: 'ristorantino',
    label: 'RISTORAZIONE · MILANO',
    name: 'Il Ristorantino della Carne',
    summary:
      "Il ristorante di via Solari famoso per l'orecchia di elefante, la cotoletta grande quanto il piatto. Il sito nuovo lascia Shopify ed è collegato al menù digitale: il titolare cambia il menù dal telefono e sul sito è già aggiornato.",
    url: 'https://www.ilristorantinodellacarne.it',
    domain: 'ilristorantinodellacarne.it',
    business: { type: 'Restaurant', name: 'Il Ristorantino della Carne' },
    // il punto «Recensioni Google» è tolto per ora: il 1° dicembre 2026 l'API delle
    // recensioni del sito rispondeva «non-disponibile» e la sezione era vuota
    points: [
      {
        key: 'menu',
        title: 'Menù sempre aggiornato.',
        text: 'La pagina menù legge il menù digitale del ristorante: prezzi, piatti esauriti e novità cambiano dal telefono del titolare e sul sito sono già aggiornati.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'menu',
          { x: 50, y: 12.1 },
          "La pagina «Il menù» del Ristorantino con l'orecchia di elefante in evidenza e le sezioni del menù",
        ),
        mobile: shot('ristorantino', 'mobile', 'menu', { x: 50, y: 12.4 }, "Il menù del Ristorantino sul telefono, con le sezioni una sotto l'altra"),
      },
      {
        key: 'pannello',
        title: 'Pannello dal telefono.',
        text: 'Il titolare entra dal telefono come amministratore, da ovunque, e cambia il menù in tempo reale.',
        illustrative: true,
      },
      {
        key: 'qr',
        title: 'QR al tavolo.',
        text: 'Lo stesso menù si apre dal QR sulle tovagliette, in cinque lingue e con gli allergeni.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'qr',
          { x: 76, y: 21 },
          'Il menù del Ristorantino in inglese, con il selettore aperto su italiano, inglese, francese, spagnolo e tedesco',
        ),
        mobile: shot('ristorantino', 'mobile', 'qr', { x: 74, y: 40 }, 'Il menù del Ristorantino sul telefono, in inglese, con le cinque lingue aperte'),
      },
      {
        key: 'prenotazione',
        title: 'Prenotazione del tavolo.',
        text: 'In primo piano su telefono, a un tocco da qualunque pagina.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'prenotazione',
          { x: 46, y: 28.6 },
          'La sezione «Prenota un tavolo» del Ristorantino con il pulsante per prenotare e le regole per le tavolate',
        ),
        mobile: shot(
          'ristorantino',
          'mobile',
          'prenotazione',
          { x: 69.6, y: 10.5 },
          'La sezione «Prenota un tavolo» sul telefono, con il pulsante Prenota sempre in alto',
        ),
      },
      {
        key: 'glutine',
        title: 'Senza glutine.',
        text: 'Una pagina dedicata a chi è celiaco: le orecchie si impanano senza glutine, e il sito lo dice a chi lo cerca.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'glutine',
          { x: 63, y: 26.9 },
          'La pagina «Senza glutine» del Ristorantino, con il titolo grande e i pulsanti per prenotare e per gli allergeni',
        ),
        mobile: shot('ristorantino', 'mobile', 'glutine', { x: 88, y: 22.5 }, 'La pagina «Senza glutine» del Ristorantino sul telefono'),
      },
      {
        key: 'google',
        title: 'Trovato su Google e dagli assistenti AI.',
        text: 'Testi pensati per chi cerca la cotoletta alla milanese a Milano.',
        desktop: shot(
          'ristorantino',
          'desktop',
          'google',
          { x: 80, y: 30 },
          "L'apertura del sito del Ristorantino: «Orecchie di elefante», via Andrea Solari 12 a Milano, con l'orecchia con rucola e pomodorini",
        ),
        mobile: shot(
          'ristorantino',
          'mobile',
          'google',
          { x: 88, y: 30 },
          "L'apertura del sito del Ristorantino sul telefono, con il titolo «Orecchie di elefante»",
        ),
      },
    ],
    // pannello ricostruito (punto 2): piatti e prezzi del menù pubblico, nessun dato del pannello vero
    panel: {
      title: 'Menù',
      status: 'Pubblicato sul sito · adesso',
      languages: ['IT', 'EN', 'FR', 'ES', 'DE'],
      section: 'Le nostre orecchie',
      items: [
        { name: 'Liscia', price: '22 €', soldOut: false },
        { name: 'Rucola, pomodorini e grana', price: '25 €', soldOut: false },
        {
          name: 'Fiori di zucca, scamorza, ricotta salata',
          price: '25 €',
          soldOut: true,
        },
        { name: 'Patatine fritte', price: '24 €', soldOut: false },
      ],
      soldOutLabel: 'Esaurito',
      save: 'Salva',
    },
  },
];

export const closing = {
  title: 'Il prossimo può essere il vostro.',
  text: 'Raccontateci come lavorate oggi: vi mostriamo cosa si può collegare, e da dove conviene partire.',
  cta: { label: 'Richiedete la prima analisi →', href: '/contatti' },
};
