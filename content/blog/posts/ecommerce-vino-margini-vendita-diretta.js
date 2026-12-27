import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const pacco = agriaImage('blog/ecommerce-vino-pacco');
const imballo = agriaImage('blog/ecommerce-vino-imballo');

const post = {
  slug: 'ecommerce-vino-margini-vendita-diretta',
  title: 'E-commerce di vino: quanto vi resta davvero su ogni bottiglia',
  seoTitle: 'E-commerce vino: margini reali e vendita diretta',
  description:
    'Vendere vino online conviene? Il conto di una bottiglia tra distributore e vendita diretta, con IVA e spedizione, e tre modi per alzare il margine.',
  excerpt: 'Il conto di una bottiglia venduta al distributore e online, con IVA, spedizione e pagamento. E perché due bottiglie non bastano.',
  date: '2026-08-01',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: pacco.src,
  imageAlt: pacco.alt,
  imageCredit: pacco.credit,
  tags: ['E-commerce', 'Vino', 'Margini'],
  keywords: ['e-commerce vino margini', 'vendere vino online conviene', 'vendita diretta vino online', 'e-commerce cantina'],
  relatedSlugs: ['gestione-fiscale-ecommerce-vino-iva-fatturazione', 'degustazioni-cantina-trasformare-visite-vendite'],
  relatedLinks: [
    { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
    { href: '/soluzioni/vendita-online-e-horeca', label: 'Soluzione: vendita a privati e ristoranti' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Sviluppo e-commerce' },
  answer: {
    text: 'Conviene **se il cliente compra almeno sei bottiglie**. Nel nostro esempio una bottiglia lascia 2,50 € se la vendete al distributore e 5,72 € se la vendete online in un ordine da sei. Con un ordine da due si scende a 2,64 €, perché spedizione e imballo si mangiano quasi tutto il vantaggio.',
    label: 'Guardate il conto completo',
    href: '#il-conto-di-una-bottiglia-voce-per-voce',
  },
  body: [
    {
      h2: 'Il conto di una bottiglia, voce per voce',
      paragraphs: [
        'Il prezzo online sembra molto più alto di quello all’ingrosso. Prima di confrontarli vanno tolti l’IVA, la spedizione, l’imballo e il costo del pagamento, che nella vendita al distributore non ci sono.',
        {
          type: 'table',
          caption: 'Esempio illustrativo, importi in euro. Ingrosso: 6 bottiglie a 6 € l’una. Online: ordini da 6 e da 2 bottiglie a 14 € l’una con IVA al 22%, spedizione e imballo a vostro carico, pagamento all’1,5% più 0,25 €. Produrre una bottiglia costa 3,50 €.',
          columns: ['Voce', 'Ingrosso', 'Online da 6', 'Online da 2'],
          rows: [
            ['Paga il cliente', '36,00', '84,00', '28,00'],
            ['IVA', 'esclusa', '−15,15', '−5,05'],
            ['Costo del vino', '−21,00', '−21,00', '−7,00'],
            ['Spedizione e imballo', '0,00', '−12,00', '−10,00'],
            ['Pagamento', '0,00', '−1,51', '−0,67'],
            ['Resta', '15,00', '34,34', '5,28'],
            ['A bottiglia', '2,50', '5,72', '2,64'],
          ],
          numbers: [1, 2, 3],
        },
        'Restano fuori il vostro tempo e la pubblicità: vanno sottratti anche quelli. Rifate la tabella con i vostri numeri, partendo dalla bottiglia che vendete di più.',
        { type: 'invite', title: 'Rifacciamo il conto con i vostri prezzi', text: 'Bastano tre numeri: prezzo all’ingrosso, prezzo in cantina, costo di una spedizione.' },
      ],
    },
    {
      h2: 'Tre modi per far tornare i conti',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Vendete cartoni, non bottiglie', 'Selezioni da tre, sei e dodici, già pronte. La spedizione costa quasi uguale e si divide su più bottiglie.'],
            ['Mettete la soglia giusta', 'La spedizione gratuita deve partire dall’ordine che vi lascia un margine, non da quello che suona bene.'],
            ['Fate tornare chi ha già comprato', 'Il secondo ordine non ha il costo di trovare il cliente. Un messaggio all’uscita della nuova annata vale più di una campagna.'],
          ],
        },
        { type: 'photo', ...imballo, caption: 'L’imballo va scelto e pagato prima di aprire il negozio: una bottiglia rotta vi costa il vino, il rimborso e una seconda spedizione.' },
        'Nel 2025 l’ordine online medio delle cantine seguite da Wine Suite è stato di 197,90 €, per 8,9 bottiglie: chi compra dal produttore ordina volentieri più del minimo.',
        { type: 'cta', label: 'Vedete come costruiamo un negozio per il vino', href: '/servizi/sviluppo-ecommerce', cta: 'articolo-margini-vino-servizio' },
      ],
    },
    {
      h2: 'Che cosa deve avere il negozio di una cantina',
      paragraphs: [
        {
          type: 'scene',
          scene: {
            type: 'shop',
            tone: 'vino',
            title: 'Il vostro negozio',
            icon: 'wine',
            product: 'Rosso della casa 2023',
            detail: 'Cartone da 6, spedizione compresa',
            options: ['3 bottiglie', '6 bottiglie', '12 bottiglie'],
            selected: '6 bottiglie',
            button: 'Ordinate il cartone',
          },
        },
        '**Il costo di spedizione in vista**, prima del pagamento. È la sorpresa che fa abbandonare più ordini.',
        '**Una scheda che aiuti a scegliere:** con che cosa si beve, a quale temperatura, per chi va bene.',
        '**Un listino riservato** a ristoranti ed enoteche, che i privati non vedono.',
        '**Le giacenze vere**, così non vendete un’annata finita.',
      ],
    },
    {
      h2: 'Quando è meglio restare con il distributore',
      paragraphs: [
        'Quando avete grandi volumi della stessa etichetta, prezzi bassi e nessuno che possa seguire gli ordini. Il negozio online non sostituisce il distributore: gli si affianca, con i vini che vi rappresentano di più e i clienti che vi conoscono già.',
      ],
    },
  ],
  faq: [
    { q: 'Quanto costa un e-commerce per una cantina?', a: `Da noi parte da ${prices.shop}, con fino a 20 prodotti e i testi scritti da noi, in una lingua. In [costi e tempi](/costi-e-tempi) trovate che cosa fa salire il prezzo.` },
    { q: 'Serve subito un wine club?', a: 'No. Prima servono clienti che riordinano da soli. Quando succede con regolarità, il club trasforma quell’abitudine in spedizioni programmate.' },
    { q: 'Conviene anche con poche bottiglie?', a: 'Spesso sì. Se ne producete poche, guadagnare di più su ciascuna conta più che venderne tante. Bastano due o tre selezioni ben raccontate.' },
  ],
  closing: {
    title: 'Volete fare il conto sulle vostre bottiglie?',
    text: 'Portateci prezzo all’ingrosso, prezzo in cantina e costo di una spedizione. Nella consulenza gratuita compiliamo insieme la tabella e vediamo se il negozio conviene.',
  },
  sources: {
    checked: '2026-12-27',
    items: [['Dati Wine Suite 2025 sugli ordini online delle cantine, riportati da Forniture Alberghiere Online', 'https://www.forniturealberghiereonline.it/blog-hotel/1119-enoturismo-dati-e-statistiche-interessanti-per-hotel-cantine-e-operatori-del-territorio']],
  },
};

export default post;
