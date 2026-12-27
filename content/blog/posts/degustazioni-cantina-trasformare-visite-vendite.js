import { agriaImage } from '@/lib/agria-images';

const calici = agriaImage('blog/degustazioni-cantina-calici');

const post = {
  slug: 'degustazioni-cantina-trasformare-visite-vendite',
  title: 'Degustazioni in cantina: come trasformare le visite in vendite',
  seoTitle: 'Degustazioni in cantina: come vendere dopo la visita',
  description:
    'Tre visitatori su quattro comprano vino alla fine della visita. Come alzare lo scontrino, raccogliere i contatti e far riordinare chi è già stato da voi.',
  excerpt: 'Tre visitatori su quattro comprano in cantina, poi spariscono. Che cosa fare prima, durante e dopo la degustazione perché ordinino di nuovo.',
  date: '2026-08-04',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: '/images/blog/degustazioni-cantina-trasformare-visite-vendite.jpg',
  imageAlt: 'Quattro calici di vini diversi allineati su una botte di legno',
  tags: ['Enoturismo', 'Vendita diretta', 'Cantine'],
  keywords: ['degustazioni in cantina', 'aumentare vendite in cantina', 'enoturismo vendita diretta', 'prenotazione visite cantina'],
  relatedSlugs: ['siti-web-per-cantine', 'ecommerce-vino-margini-vendita-diretta'],
  relatedLinks: [
    { href: '/servizi/sviluppo-siti-web', label: 'Servizio: Sviluppo siti web' },
    { href: '/servizi/chatbot-e-integrazioni-ai/automazione-processi', label: 'Servizio: Automazione dei processi' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Chatbot e integrazioni AI' },
  answer: {
    text: 'La vendita in cantina di solito c’è già: nel 2025 ha comprato vino il **77,4% dei visitatori**, con uno scontrino medio di **147 €**, secondo i dati Wine Suite. Quello che si perde è il secondo ordine. Per averlo servono **un contatto raccolto prima della visita** e un messaggio nei giorni dopo.',
    label: 'Vedete che cosa fare, prima e dopo',
    href: '#prima-durante-e-dopo-la-visita',
  },
  body: [
    {
      h2: 'Prima, durante e dopo la visita',
      paragraphs: [
        {
          type: 'table',
          columns: ['Momento', 'Che cosa fare', 'Che cosa ottenete'],
          rows: [
            ['Prima', 'Far prenotare dal sito, con nome, email, lingua e pagamento.', 'Sapete chi arriva e avete già il suo contatto.'],
            ['Durante', 'Proporre il vino quando il calice è ancora in mano, non all’uscita.', 'La scelta avviene mentre il gusto è fresco.'],
            ['Alla cassa', 'Offrire la spedizione a casa per chi viaggia in aereo o in treno.', 'Vendete un cartone a chi avrebbe preso una bottiglia.'],
            ['Dopo', 'Scrivere entro tre giorni, con i vini assaggiati e un link per riordinare.', 'Il secondo ordine, senza spendere in pubblicità.'],
          ],
        },
        { type: 'invite', title: 'Quale di questi passaggi vi manca?', text: 'Diteci come prenotate le visite oggi. In una telefonata vediamo che cosa può partire da solo.' },
      ],
    },
    {
      h2: 'Durante la degustazione: una proposta, non una richiesta',
      paragraphs: [
        'Pochi vini, dal più semplice al più strutturato, e per ognuno una sola storia vera: quella vigna, quell’annata, quella scelta. Poi una frase: «Questo è quello che state bevendo. Se vi piace, ve lo facciamo trovare a casa».',
        { type: 'photo', ...calici, caption: 'Il momento per proporre il vino è questo, mentre lo si assaggia.' },
        'Preparate due o tre selezioni con i vini della degustazione, già pronte con il loro prezzo. Chi deve comporre un cartone da zero spesso rinuncia.',
      ],
    },
    {
      h2: 'Il messaggio dopo la visita',
      paragraphs: [
        'È il passaggio che manca più spesso, perché dipende dalla memoria di qualcuno. Se la prenotazione arriva dal sito, può partire da solo.',
        {
          type: 'scene',
          scene: {
            type: 'email',
            tone: 'vino',
            from: 'La vostra cantina',
            subject: 'I vini che avete assaggiato sabato',
            rows: [
              ['Bianco 2025', 'Con il pesce e i formaggi freschi'],
              ['Rosso 2023', 'Con l’arrosto della domenica'],
              ['Riserva 2020', 'Da tenere per un’occasione'],
            ],
            button: 'Ordinate i vostri vini',
          },
        },
        'Per scrivere a scopo commerciale serve il consenso, che si chiede al momento della prenotazione con una casella separata.',
        { type: 'cta', label: 'Vedete quali passaggi si possono automatizzare', href: '/servizi/chatbot-e-integrazioni-ai/automazione-processi', cta: 'articolo-degustazioni-automazione' },
      ],
    },
    {
      h2: 'Tre numeri da guardare ogni mese',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Quanti visitatori comprano', 'Se sono molti meno di tre su quattro, il punto da rivedere è la visita.'],
            ['Quanto spendono in media', 'Si alza con le selezioni pronte e con la spedizione a casa.'],
            ['Quanti riordinano entro sei mesi', 'È il numero che quasi nessuno conosce, e quello che cambia di più i conti dell’anno.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'La degustazione va fatta pagare?', a: 'Di solito sì. Copre il tempo e il vino e rende la visita un impegno. Molte cantine la scalano dall’acquisto sopra una certa cifra.' },
    { q: 'Come si raccoglie l’email senza essere invadenti?', a: 'Con la prenotazione. Chi riserva un posto lascia il contatto per ricevere la conferma, e in quel momento può scegliere se ricevere anche le vostre comunicazioni.' },
    { q: 'Serve un e-commerce per far riordinare?', a: 'Aiuta, perché l’ordine si chiude da solo. Per iniziare può bastare una pagina con due o tre cartoni e il pagamento con carta.' },
  ],
  closing: {
    title: 'Quanti dei vostri visitatori hanno ordinato di nuovo?',
    text: 'Se non lo sapete, partiamo da lì. Diteci quante visite fate e come le prenotate oggi: nella consulenza gratuita vediamo che cosa collegare per primo.',
  },
  sources: {
    checked: '2026-12-27',
    items: [['Dati Wine Suite 2025 sugli acquisti in cantina, riportati da Forniture Alberghiere Online', 'https://www.forniturealberghiereonline.it/blog-hotel/1119-enoturismo-dati-e-statistiche-interessanti-per-hotel-cantine-e-operatori-del-territorio']],
  },
};

export default post;
