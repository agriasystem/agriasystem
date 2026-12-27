// Articolo 1 del piano editoriale (27/12/2026). Fonti aperte e lette quel giorno.
// Prima di ogni revisione ricontrollare: percentuali (A558 è di marzo 2024) e
// scheda della Commissione europea.
const post = {
  slug: 'commissioni-booking',
  title: 'Commissioni Booking: quanto vi costano in un anno e come ridurle',
  seoTitle: 'Commissioni Booking: quanto costano, con calcolatore',
  description:
    'In Italia Booking applica dal 15 al 18% su ogni prenotazione. Calcolate quanto vi costa in un anno e quante prenotazioni potete portare sul vostro sito.',
  excerpt: 'Quanto pagate davvero a Booking in un anno, che cosa dice la legge sui prezzi del vostro sito e come portare lì una parte delle prenotazioni.',
  date: '2026-12-27',
  updated: '2026-12-27',
  readingMinutes: 4,
  featured: 'Strumento gratuito', // in evidenza nell'indice, con questa etichetta
  category: 'Hotel e B&B',
  sectors: ['strutture-ricettive'],
  cover: { tone: 'bosco', icon: 'calendar', figure: '15 – 23%', caption: 'La commissione su ogni prenotazione, con il calcolatore per i vostri numeri' },
  tags: ['Hotel', 'B&B', 'Prenotazioni dirette'],
  keywords: ['commissioni booking', 'quanto prende booking di commissione', 'calcolatore commissioni booking', 'prenotazioni dirette hotel'],
  relatedSlugs: ['siti-web-per-agriturismi', 'software-per-agriturismi'],
  relatedLinks: [
    { href: '/settori/strutture-ricettive', label: 'Settore strutture ricettive' },
    { href: '/integrazioni', label: 'Come si collega il sito al vostro sistema di prenotazione' },
    { href: '/costi-e-tempi', label: 'Da che cosa dipendono costo e tempi di un sito' },
  ],
  form: { sector: 'Hospitality', goal: 'Sviluppo siti web' },
  answer: {
    text: 'In Italia Booking.com applica una commissione di base del **15%**, che nelle località più richieste è quasi sempre del **18%** e arriva al **23%** con il programma Preferiti Plus. Su 100.000 € di prenotazioni sono da 15.000 a 23.000 € l’anno. Per legge potete offrire un prezzo migliore sul vostro sito.',
    label: 'Calcolate la vostra spesa',
    href: '#calcolatore',
  },
  body: [
    {
      h2: 'Quanto pagate davvero',
      paragraphs: [
        'La commissione è una percentuale sull’importo totale della prenotazione, compresi gli extra che addebitate, come le pulizie. La pagate anche sulle prenotazioni non rimborsabili e sulle penali che incassate. Non la pagate sulla tassa di soggiorno.',
        'La vostra percentuale è scritta nell’extranet, nella sezione Contabilità, alla voce Resoconto prenotazioni. Prendete il totale dell’ultimo anno e inseritelo qui sotto.',
        { type: 'tool', name: 'commissioni-booking', id: 'calcolatore', cta: 'articolo-commissioni-booking-calcolo', sector: 'Hospitality', goal: 'Sviluppo siti web' },
        {
          type: 'table',
          caption: 'Esempio illustrativo: una struttura che riceve da Booking 100.000 € di prenotazioni l’anno.',
          columns: ['Commissione', 'Spesa in un anno', 'Evitate se il 20% prenota da voi'],
          rows: [
            ['15%', '15.000 €', '3.000 €'],
            ['18%', '18.000 €', '3.600 €'],
            ['23%', '23.000 €', '4.600 €'],
          ],
          numbers: [1, 2],
        },
        'Dal risparmio vanno tolti i costi del vostro canale diretto: il sistema di prenotazione, gli incassi con carta e l’eventuale pubblicità.',
      ],
    },
    {
      h2: 'Potete fare un prezzo migliore sul vostro sito?',
      paragraphs: [
        'Sì. In Italia le clausole che lo vietavano sono nulle dal 2017, con la legge 124, articolo 1, comma 166. In Europa il Digital Markets Act vieta a Booking di imporle dal novembre 2024. La [Commissione europea](https://digital-markets-act.ec.europa.eu/factsheet-how-dma-ensures-businesses-using-bookingcom-are-free-set-their-prices-and-bookingcom-2026-09-28_en) precisa che i prezzi che fate altrove non pesano sulla posizione nei risultati, né sull’accesso a Genius e ai programmi Preferiti.',
        'Non serve per forza uno sconto. Spesso basta un vantaggio che sul portale non c’è: la colazione inclusa, l’uscita più tardi, una cancellazione più comoda.',
      ],
    },
    {
      h2: 'Tre passaggi per portare prenotazioni sul vostro sito',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Mostrate date e prezzi veri', 'Se il sito dice «Richiedete disponibilità», l’ospite torna sul portale, dove la risposta è immediata. Serve un calendario che si apre dal sito, collegato al sistema di prenotazione che usate.'],
            ['Scrivete il vantaggio accanto al pulsante', '«Prenotando qui la colazione è inclusa» convince più di «Miglior prezzo garantito», che si legge ovunque.'],
            ['Rispondete subito alle domande', 'Parcheggio, animali, orario di arrivo: chi non trova la risposta non prenota. Vanno bene una pagina chiara, WhatsApp o un assistente sul sito, nelle lingue dei vostri ospiti.'],
          ],
        },
        {
          type: 'scene',
          scene: {
            type: 'compare',
            tone: 'bosco',
            before: { title: 'Il sito che rimanda al portale', items: ['«Richiedete disponibilità»', 'Risposta il giorno dopo', 'Nessun motivo per prenotare lì'] },
            after: { title: 'Il sito che fa prenotare', items: ['Date libere e prezzi in vista', 'Risposta subito, nella sua lingua', '«Prenotando qui, colazione inclusa»'] },
          },
        },
        {
          type: 'case',
          title: 'Agriturismo La Mora, Assisi',
          text: 'Il sito è in quattro lingue e apre il calendario della struttura, con prezzi e disponibilità. Un assistente risponde alle domande degli ospiti a ogni ora. Dal lancio di fine settembre al 17 dicembre 2026 ha ricevuto 2.819 clic da Google (dati Google Search Console).',
          label: 'Guardate il progetto',
          href: '/progetti/agriturismo-la-mora',
        },
        { type: 'cta', label: 'Vedete come funziona la prenotazione diretta', href: '/soluzioni/prenotazioni-dirette', cta: 'articolo-commissioni-booking-soluzione' },
      ],
    },
    {
      h2: 'Quando non conviene',
      paragraphs: [
        'Se avete aperto da poco e nessuno cerca ancora il vostro nome, Booking è il canale che vi fa conoscere, e la commissione è il costo di quella visibilità. Il sito inizia a rendere quando avete ospiti che tornano, che vi consigliano o che vi cercano dopo avervi visto sul portale.',
      ],
    },
  ],
  faq: [
    { q: 'Booking può penalizzarci se facciamo un prezzo più basso sul sito?', a: 'Secondo la Commissione europea no. In tutto lo Spazio economico europeo i prezzi esterni non entrano nella posizione, né nei programmi di visibilità.' },
    { q: 'Le commissioni di Booking si possono dedurre?', a: 'Dipende dal regime fiscale. Nel forfettario i costi non si deducono uno per uno. C’è poi l’IVA sulla commissione, che per chi non la detrae è un costo in più. Chiedete al vostro commercialista.' },
    { q: 'Conviene lasciare del tutto Booking?', a: 'Di solito no. Il portale vi fa scoprire, il sito fa prenotare chi vi ha già trovato.' },
  ],
  closing: {
    title: 'Quante prenotazioni potrebbero passare dal vostro sito?',
    text: 'Portateci il resoconto di Booking dell’ultimo anno. Lo guardiamo insieme nella consulenza gratuita e vi diciamo da dove partire.',
  },
  sources: {
    checked: '2026-12-27',
    items: [
      ['Antitrust, provvedimento di avvio A558 su Booking, marzo 2024', 'https://www.agcm.it/dotcmsdoc/allegati-news/A558%20avvio.pdf'],
      ['Booking.com, come funziona la commissione', 'https://partner.booking.com/it/aiuto/commissioni-fatture-e-tasse/fatture/come-funziona-la-commissione'],
      ['Commissione europea, prezzi liberi dentro e fuori Booking.com, settembre 2026', 'https://digital-markets-act.ec.europa.eu/factsheet-how-dma-ensures-businesses-using-bookingcom-are-free-set-their-prices-and-bookingcom-2026-09-28_en'],
    ],
  },
};

export default post;
