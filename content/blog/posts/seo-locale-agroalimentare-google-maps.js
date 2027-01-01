// Regole sulle recensioni: legge 34/2026, in vigore dal 7 aprile 2026. Linee guida
// AGCM del 19 ottobre 2026: ricontrollarle a ogni revisione.
import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const telefono = agriaImage('blog/seo-locale-telefono');
const strada = agriaImage('blog/seo-locale-strada');

const post = {
  slug: 'seo-locale-agroalimentare-google-maps',
  title: 'Come farsi trovare su Google Maps: guida per cantine, frantoi, ristoranti e agriturismi',
  seoTitle: 'Farsi trovare su Google Maps: guida per chi accoglie',
  description:
    'I tre criteri con cui Google ordina le attività sulla mappa, che cosa sistemare nella scheda in un’ora e le nuove regole per chiedere recensioni nel 2026.',
  excerpt: 'I tre criteri di Google, le voci da sistemare nella scheda in un’ora e che cosa potete chiedere ai clienti con la nuova legge sulle recensioni.',
  date: '2026-08-01',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine, frantoi, ristoranti',
  sectors: ['cantine', 'frantoi', 'ristorazione', 'strutture-ricettive'],
  featuredImage: telefono.src,
  imageAlt: telefono.alt,
  imageCredit: telefono.credit,
  tags: ['Google Maps', 'SEO locale', 'Recensioni'],
  keywords: ['farsi trovare su google maps', 'SEO locale', 'scheda google cantina', 'recensioni google ristorante legge 2026'],
  relatedSlugs: ['siti-web-per-agriturismi', 'siti-web-per-cantine'],
  relatedLinks: [
    { href: '/servizi/seo-geo-aeo', label: 'Servizio: SEO, GEO e AEO' },
    { href: '/servizi/sviluppo-siti-web', label: 'Servizio: Sviluppo siti web' },
    { href: '/costi-e-tempi', label: 'Da che cosa dipendono costi e tempi' },
  ],
  form: { goal: 'SEO, GEO e AEO' },
  answer: {
    text: 'Google ordina le attività sulla mappa con tre criteri: **pertinenza, distanza e notorietà**. La distanza non la decidete voi, le altre due sì: una scheda completa con la categoria giusta, foto recenti, recensioni vere con le vostre risposte e un sito che dica le stesse cose. Non si può pagare per salire.',
    label: 'Vedete che cosa sistemare',
    href: '#la-scheda-google-che-cosa-sistemare-in-un-ora',
  },
  body: [
    {
      h2: 'Come Google decide chi mostrare',
      paragraphs: [
        'Lo spiega la sua stessa guida. La **pertinenza** misura quanto la scheda corrisponde alla ricerca. La **distanza** dipende da dove si trova chi cerca. La **notorietà** conta quante recensioni avete, quanto sono buone e quanti siti parlano di voi.',
        {
          type: 'scene',
          scene: {
            type: 'search',
            tone: 'bosco',
            title: 'Una ricerca di sabato mattina',
            query: 'frantoio da visitare vicino a me',
            answer: 'Compare chi ha scritto «visite guidate» tra i servizi, con gli orari del sabato e foto recenti. Gli altri restano sotto, anche se sono più vicini.',
            source: 'Scheda Google e sito dicono la stessa cosa',
          },
        },
      ],
    },
    {
      h2: 'La scheda Google: che cosa sistemare in un’ora',
      paragraphs: [
        {
          type: 'table',
          columns: ['Voce', 'L’errore più comune', 'Che cosa fare'],
          rows: [
            ['Categoria', 'Una sola e generica, come «Azienda agricola».', 'Quella principale più precisa, poi le secondarie: cantina, agriturismo, ristorante.'],
            ['Orari', 'Fermi all’anno scorso.', 'Aggiornateli per feste, vendemmia, raccolta e chiusura.'],
            ['Servizi', 'Vuoti.', 'Visite, degustazioni, vendita diretta, cene, con il prezzo se lo pubblicate.'],
            ['Foto', 'Tre foto dell’apertura.', 'Dieci foto recenti: ingresso, sala, prodotti, persone al lavoro, parcheggio.'],
            ['Collegamenti', 'Solo la pagina iniziale.', 'Il link per prenotare porta alla pagina di prenotazione, il menu al menu.'],
            ['Nome, indirizzo, telefono', 'Diversi dal sito.', 'Identici ovunque, compresi portali ed elenchi.'],
          ],
        },
        { type: 'invite', title: 'Come appare oggi la vostra scheda?', text: 'Diteci il nome dell’attività e il comune. La guardiamo prima di sentirci.' },
        { type: 'photo', ...strada, caption: 'In campagna conviene mostrare anche l’ultimo tratto di strada: è la domanda di chi arriva per la prima volta.' },
        { type: 'cta', label: 'Vedete come lavoriamo sulla visibilità', href: '/servizi/seo-geo-aeo', cta: 'articolo-seo-locale-servizio' },
      ],
    },
    {
      h2: 'Recensioni: che cosa potete chiedere dal 2026',
      paragraphs: [
        'Dal 7 aprile 2026 la legge 34 ha regole precise per ristoranti, strutture ricettive e attrazioni turistiche in Italia. Se siete una cantina o un frantoio che accoglie visitatori, conviene seguirle comunque.',
        {
          type: 'table',
          columns: ['Che cosa', 'Si può?'],
          rows: [
            ['Mandare a tutti i clienti il link per recensire', 'Sì. Lo stesso messaggio per tutti, non solo per chi è contento.'],
            ['Chiederla subito dopo la visita', 'Sì, e conviene: la recensione va scritta entro 30 giorni.'],
            ['Rispondere anche alle critiche', 'Sì. Chi legge guarda come rispondete.'],
            ['Offrire uno sconto o un omaggio in cambio', 'No.'],
            ['Comprare o scambiare recensioni', 'È vietato, con sanzioni dell’Antitrust.'],
          ],
        },
        'Il modo più semplice è un codice QR sul conto o un messaggio il giorno dopo la visita.',
      ],
    },
    {
      h2: 'Che cosa deve dire il sito',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Una pagina per ogni cosa che si fa da voi', 'Visita al frantoio, degustazione, cena su prenotazione: ognuna con durata, prezzo e giorni.'],
            ['Una pagina «Dove siamo» utile', 'Comune, paesi vicini, minuti di auto dalle città, indicazioni per l’ultimo tratto.'],
            ['Le stesse informazioni della scheda', 'Se orari e telefono non coincidono, Google e gli assistenti AI non sanno a chi credere.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Con una buona scheda Google serve anche il sito?', a: 'Sì. La scheda vi fa trovare, il sito fa decidere: prezzi, date, prenotazione, lingue. E Google usa anche il sito per capire che cosa offrite.' },
    { q: 'In quanto tempo si vedono i risultati?', a: 'Gli orari e le foto si aggiornano in pochi giorni. Per salire nelle ricerche servono di solito alcuni mesi, perché recensioni e citazioni si accumulano piano. Nessuno può garantire una posizione.' },
    { q: 'Quanto costa farsi seguire?', a: `Da noi si parte da un’analisi da ${prices.analisi}, che si scala dal lavoro successivo. L’intervento parte da ${prices.visibilita}.` },
  ],
  closing: {
    title: 'Come appare la vostra attività sulla mappa?',
    text: 'Diteci il nome e il comune. Nella consulenza gratuita guardiamo insieme la scheda e il sito e vi diciamo che cosa sistemare per primo.',
  },
  sources: {
    checked: '2026-12-27',
    items: [
      ['Google, come migliorare la posizione nei risultati locali', 'https://support.google.com/business/answer/7091?hl=it'],
      ['Legal for Digital, la legge 34/2026 sulle recensioni', 'https://legalfordigital.it/azienda/legge-pmi-recensioni-online/'],
      ['LegalBlink, le linee guida dell’Antitrust del 19 ottobre 2026', 'https://legalblink.it/post/linee-guida-agcm-recensioni-online.html'],
    ],
  },
};

export default post;
