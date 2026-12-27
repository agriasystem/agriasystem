import { agriaImage } from '@/lib/agria-images';

const vendemmia = agriaImage('blog/storytelling-vino-vendemmia');

const post = {
  slug: 'storytelling-vino-marketing-vendite',
  title: 'Storytelling del vino: come raccontare la cantina e vendere di più',
  seoTitle: 'Storytelling del vino: raccontare la cantina e vendere',
  description:
    'Come raccontare una cantina senza frasi fatte: cinque domande per trovare le storie vere, una struttura in tre righe e i punti del sito in cui servono.',
  excerpt: 'Cinque domande per trovare le storie che avete già, una struttura in tre righe e i punti del sito in cui aiutano a vendere.',
  date: '2026-08-01',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: '/images/blog/storytelling-vino-marketing-vendite.jpg',
  imageAlt: 'Foglie di vite in primo piano e un filare che sale verso il bosco',
  tags: ['Storytelling', 'Marketing del vino', 'Cantine'],
  keywords: ['storytelling vino', 'raccontare una cantina', 'marketing cantina', 'descrizione vino per e-commerce'],
  relatedSlugs: ['siti-web-per-cantine', 'degustazioni-cantina-trasformare-visite-vendite'],
  relatedLinks: [
    { href: '/servizi/sviluppo-siti-web', label: 'Servizio: Sviluppo siti web' },
    { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Restyling del sito' },
  answer: {
    text: 'Una storia aiuta a vendere quando contiene **un fatto che solo voi potete raccontare** e quando si trova **dove il cliente decide**, cioè nella scheda del vino. Per verificarlo fatevi una domanda: questa frase potrebbe stare sul sito della cantina accanto? Se la risposta è sì, va riscritta.',
    label: 'Vedete la differenza',
    href: '#la-prova-della-cantina-accanto',
  },
  body: [
    {
      h2: 'La prova della cantina accanto',
      paragraphs: [
        {
          type: 'scene',
          scene: {
            type: 'compare',
            tone: 'vino',
            before: { title: 'Può scriverlo chiunque', items: ['«Da generazioni, con amore per la terra»', '«Un vino elegante ed equilibrato»', '«Nel rispetto della tradizione»'] },
            after: { title: 'Può scriverlo solo una cantina', items: ['«Il nonno non vendette questa collina nel 1974»', '«Con il cinghiale, o da solo dopo cena»', '«Raccogliamo di notte, da quando agosto scotta»'] },
          },
        },
        'Le seconde funzionano perché contengono un anno, un piatto, un’ora del giorno: cose che si ricordano e che si possono verificare.',
      ],
    },
    {
      h2: 'Cinque domande per trovare le storie che avete già',
      paragraphs: [
        'Il materiale esiste, ma sta nella testa di chi lavora in cantina. Registrate una chiacchierata di mezz’ora con chi c’è da più tempo e fate queste domande.',
        {
          type: 'steps',
          items: [
            ['Perché proprio questo terreno?', 'C’è quasi sempre una decisione, un’eredità o un errore fortunato.'],
            ['Qual è stata l’annata più difficile?', 'Una difficoltà superata è più credibile di una fila di successi.'],
            ['Che cosa avete smesso di fare, e perché?', 'Le scelte si capiscono meglio dalle rinunce.'],
            ['Che cosa vi chiedono sempre i visitatori?', 'Se lo chiedono in visita, lo vuole sapere anche chi legge il sito.'],
            ['Quale vino portate a cena dagli amici?', 'La risposta è già la descrizione che vi serve.'],
          ],
        },
        { type: 'photo', ...vendemmia, caption: 'Una foto della vostra vendemmia, con le persone che lavorano davvero, vale più di un tramonto perfetto.' },
      ],
    },
    {
      h2: 'Come si scrive: tre righe bastano',
      paragraphs: [
        'Com’era prima, che cosa avete scelto, che cosa c’è oggi nel bicchiere. La stessa struttura regge la pagina della cantina e l’etichetta.',
        {
          type: 'scene',
          scene: {
            type: 'doc',
            tone: 'grano',
            eyebrow: 'Scheda del vino',
            title: 'Rosso della Vigna Vecchia',
            rows: ['Questa vigna rendeva poco e volevamo estirparla.', 'Nel 2009 abbiamo deciso di tenerla e di vinificarla da sola.', 'Sono 1.800 bottiglie l’anno. Si beve con l’arrosto, adesso o tra dieci anni.'],
          },
        },
      ],
    },
    {
      h2: 'Dove mettere le storie perché aiutino a vendere',
      paragraphs: [
        {
          type: 'table',
          columns: ['Dove', 'Quanto scrivere', 'Che cosa raccontare'],
          rows: [
            ['Scheda del vino', 'Tre righe', 'Il fatto che distingue quella bottiglia, e con che cosa si beve.'],
            ['Pagina della cantina', 'Una pagina', 'La decisione da cui è nato tutto, con date e nomi veri.'],
            ['Pagina delle visite', 'Un paragrafo', 'Che cosa vedranno e chi li accoglierà.'],
            ['Email dopo la visita', 'Due righe', 'La storia del vino che hanno assaggiato, con il link per ordinarlo.'],
          ],
        },
        { type: 'invite', title: 'Proviamo con un vostro vino?', text: 'Mandateci il link di una scheda. Nella consulenza gratuita vi diciamo che cosa toglieremmo e che cosa manca.' },
        'I dati tecnici non vanno tolti. Uve, gradazione e affinamento stanno sotto, per chi li cerca, e nella scheda da scaricare per ristoranti e importatori.',
        { type: 'cta', label: 'Vedete come rifacciamo un sito esistente', href: '/servizi/sviluppo-siti-web/restyling-sito-web', cta: 'articolo-storytelling-restyling' },
      ],
    },
  ],
  faq: [
    { q: 'Serve un copywriter?', a: 'Per mettere in ordine e scrivere bene aiuta. Le storie però deve portarle chi lavora in cantina: nessuno può inventarle al posto vostro, e quelle inventate si riconoscono.' },
    { q: 'Come si capisce se funziona?', a: 'Confrontate due mesi di vendite dei vini con la scheda riscritta e di quelli con la scheda vecchia. E ascoltate i visitatori: se ripetono un dettaglio letto sul sito, la storia è arrivata.' },
    { q: 'Si possono raccontare anche gli errori?', a: 'Sì, se sono veri e se spiegano una scelta di oggi. Un’annata persa per la grandine dice quanto vale quella dopo.' },
  ],
  closing: {
    title: 'Il vostro sito potrebbe essere di un’altra cantina?',
    text: 'Mandateci l’indirizzo. Nella consulenza gratuita leggiamo insieme la pagina della cantina e la scheda di un vino, e vi diciamo che cosa riscrivere per primo.',
  },
};

export default post;
