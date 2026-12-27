import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const degustazione = agriaImage('blog/siti-web-per-cantine-degustazione');

const post = {
  slug: 'siti-web-per-cantine',
  title: 'Siti web per cantine: che cosa serve per ricevere visite e ordini',
  seoTitle: 'Siti web per cantine: visite, ordini e contatti',
  description:
    'Le pagine che servono a una cantina per ricevere prenotazioni, ordini e contatti di ristoranti: visite, schede dei vini, lingue e quanto costa il sito.',
  excerpt: 'Che cosa mettere nel sito di una cantina per ricevere prenotazioni, ordini e richieste di ristoranti e importatori, e quanto costa.',
  date: '2026-08-05',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: '/images/blog/siti-web-per-cantine.jpg',
  imageAlt: 'Tralci di vite in controluce al tramonto, con le colline sullo sfondo',
  tags: ['Siti web', 'Cantine', 'Enoturismo'],
  keywords: ['siti web per cantine', 'sito web cantina', 'siti web aziende vitivinicole', 'siti web cantine ecommerce'],
  relatedSlugs: ['ecommerce-vino-margini-vendita-diretta', 'degustazioni-cantina-trasformare-visite-vendite'],
  relatedLinks: [
    { href: '/servizi/sviluppo-siti-web', label: 'Servizio: Sviluppo siti web' },
    { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Sviluppo siti web' },
  answer: {
    text: 'Il sito di una cantina deve far fare tre cose: **prenotare una visita, ordinare il vino, chiedere un listino**. Oggi solo una cantina su tre, tra quelle che accolgono visitatori, fa prenotare direttamente dal proprio sito, mentre il 95% usa telefono ed email. Chi lo permette raccoglie anche le richieste della sera.',
    label: 'Vedete le pagine che servono',
    href: '#le-pagine-che-servono-a-una-cantina',
  },
  body: [
    {
      h2: 'Tre visitatori diversi, un sito solo',
      paragraphs: [
        'Chi arriva sul sito di una cantina non cerca sempre la stessa cosa. Un sito che racconta solo la storia della famiglia lascia tutti e tre senza risposta.',
        {
          type: 'table',
          columns: ['Chi arriva', 'Che cosa vuole fare', 'Che cosa deve trovare'],
          rows: [
            ['Il turista', 'Prenotare una visita per sabato', 'Date libere, durata, prezzo, lingue e pagamento.'],
            ['Chi ha già bevuto il vostro vino', 'Ricomprarlo', 'La bottiglia, il prezzo con la spedizione e un pagamento semplice.'],
            ['Il ristorante o l’importatore', 'Avere listino e schede tecniche', 'Un modulo dedicato e i documenti da scaricare, anche in inglese.'],
          ],
        },
        { type: 'invite', title: 'Il vostro sito risponde a tutti e tre?', text: 'Mandateci l’indirizzo. Lo guardiamo prima di sentirci e vi diciamo chi oggi se ne va senza risposta.' },
      ],
    },
    {
      h2: 'Le pagine che servono a una cantina',
      paragraphs: [
        '**Visite e degustazioni.** Una pagina per ogni proposta, con calendario e pagamento. È la pagina che lavora di più, e va collegata alla vostra scheda Google.',
        { type: 'photo', ...degustazione, caption: 'Chi sta seduto a questo tavolo ha scelto dal telefono, spesso il giorno prima.' },
        '**Una scheda per ogni vino.** Uve, vigna, annata, abbinamenti e temperatura, scritti per chi non è del mestiere, più la scheda tecnica da scaricare. Se vendete online, le informazioni obbligatorie dell’etichetta vanno mostrate prima dell’acquisto.',
        '**Dove siamo e quando siamo aperti.** Con gli orari veri, anche in vendemmia.',
        '**Ristoranti e importatori.** Una pagina breve, con un modulo che chiede zona, tipo di locale e quantità.',
        { type: 'cta', label: 'Vedete come costruiamo un sito', href: '/servizi/sviluppo-siti-web', cta: 'articolo-siti-cantine-servizio' },
      ],
    },
    {
      h2: 'Le lingue: dove si perdono i visitatori stranieri',
      paragraphs: [
        'Quattro cantine su cinque offrono visite in inglese, ma un sito su tre è solo in italiano: chi viene da fuori non può sapere che da voi troverebbe qualcuno con cui parlare. Bastano le pagine che servono a decidere, cioè visite, vini, spedizioni e contatti.',
        {
          type: 'scene',
          scene: {
            type: 'langs',
            tone: 'vino',
            title: 'Lo stesso pulsante, per ospiti diversi',
            rows: [
              ['it', 'Italiano', 'Prenotate la visita'],
              ['en', 'Inglese', 'Book your visit'],
              ['de', 'Tedesco', 'Besichtigung buchen'],
              ['fr', 'Francese', 'Réservez votre visite'],
            ],
          },
        },
      ],
    },
    {
      h2: 'E-commerce subito o più avanti?',
      paragraphs: [
        'Se avete già clienti che chiedono di riordinare, il negozio conviene farlo insieme al sito. Se le vendite dirette sono poche, partite da visite e contatti e aggiungete il negozio quando avete persone a cui venderlo. Prima fate i conti su [quanto vi resta a bottiglia](/blog/ecommerce-vino-margini-vendita-diretta).',
      ],
    },
  ],
  faq: [
    { q: 'Quanto costa un sito per una cantina?', a: `Da noi un sito completo parte da ${prices.sito}, il rifacimento di un sito esistente da ${prices.restyling} e un negozio online da ${prices.shop}. In [costi e tempi](/costi-e-tempi) trovate che cosa fa salire il prezzo.` },
    { q: 'Le visite si possono pagare dal sito?', a: 'Sì, per intero o con una caparra. Chi ha già pagato di solito si presenta, e voi sapete in anticipo quante persone aspettare.' },
    { q: 'Serve la verifica dell’età?', a: 'Vendere alcolici ai minori è vietato. Il sito chiede di confermare la maggiore età e lo ricorda all’acquisto, e per la consegna conviene scegliere un corriere che controlli.' },
  ],
  closing: {
    title: 'Il vostro sito porta visite e ordini?',
    text: 'Mandateci l’indirizzo e diteci che cosa vi manca di più tra visitatori, vendite e contatti con i ristoranti. Lo guardiamo insieme nella consulenza gratuita.',
  },
  sources: {
    checked: '2026-12-27',
    items: [
      ['R. Garibaldi e SRM, «Quando il vino incontra il turismo», 200 cantine intervistate, 2026', 'https://group.intesasanpaolo.com/content/dam/portalgroup/repository-documenti/newsroom/area-media-dsr/2026/Report_enoturismo.pdf'],
      ['Laboratorio chimico della Camera di commercio di Torino, informazioni nella vendita a distanza', 'https://www.lab-to.camcom.it/media/events/attachment/Giovannini_Luca_08112021.pdf'],
    ],
  },
};

export default post;
