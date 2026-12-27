import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

// foto Unsplash con autore e collegamento: content/agria/image-credits.json
const tavola = agriaImage('blog/ecommerce-per-frantoi-tavola');
const raccolta = agriaImage('blog/ecommerce-per-frantoi-raccolta');

const post = {
  slug: 'ecommerce-per-frantoi',
  title: 'Vendere olio online: dove farlo, come e che cosa serve',
  seoTitle: 'Vendere olio online: dove, come e che cosa serve',
  description:
    'Dove vendere olio extravergine, quali canali convengono e che cosa serve prima di partire: partita IVA, comunicazione al Comune, etichetta e spedizioni.',
  excerpt: 'Dove vendere l’olio extravergine, che cosa serve prima di aprire un negozio online e come gestire formati, spedizioni, ristoranti e olio nuovo.',
  date: '2026-08-05',
  updated: '2026-12-27',
  readingMinutes: 6,
  category: 'Frantoi',
  sectors: ['frantoi'],
  featuredImage: '/images/blog/ecommerce-per-frantoi.jpg',
  imageAlt: 'Olive su un cucchiaio da cui cola un filo d’olio',
  tags: ['E-commerce', 'Olio', 'Frantoi'],
  keywords: ['vendere olio online', 'vendere olio extravergine di oliva', 'vendere olio di oliva', 'dove vendere olio di oliva', 'e-commerce olio'],
  relatedSlugs: ['seo-locale-agroalimentare-google-maps', 'ecommerce-vino-margini-vendita-diretta'],
  relatedLinks: [
    { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
    { href: '/costi-e-tempi', label: 'Quanto costa un e-commerce e da che cosa dipende' },
    { href: '/settori/frantoi', label: 'Settore Frantoi' },
  ],
  form: { sector: 'Frantoio / Olivicolo', goal: 'Sviluppo e-commerce' },
  answer: {
    text: 'Per vendere olio online servono di norma una **partita IVA**, la **comunicazione al Comune**, recipienti chiusi fino a **5 litri** e un’etichetta in regola. Potete vendere dal vostro e-commerce, sui marketplace o ai ristoranti. Il negozio proprio costa più lavoro all’inizio, ma il cliente resta vostro e non pagate commissioni a un marketplace.',
    label: 'Confrontate i canali',
    href: '#dove-vendere-olio-extravergine-quattro-canali-a-confronto',
  },
  body: [
    {
      h2: 'Dove vendere olio extravergine: quattro canali a confronto',
      paragraphs: [
        'Non c’è un canale migliore per tutti. Dipende da quanto olio avete, da chi lo compra oggi e da quanto tempo potete dedicare agli ordini.',
        {
          type: 'table',
          caption: 'I canali si possono unire: chi vende già in azienda può aggiungere il negozio online per i riordini.',
          columns: ['Canale', 'Quando conviene', 'A che cosa fare attenzione'],
          rows: [
            ['Il vostro e-commerce', 'Avete già clienti che tornano, o turisti che chiedono di riordinare da casa.', 'All’inizio dovete portarci voi le persone. In cambio i contatti restano vostri.'],
            ['Marketplace', 'Volete farvi trovare da chi non vi conosce.', 'Pagate una commissione e il confronto avviene soprattutto sul prezzo.'],
            ['Ristoranti e negozi', 'Avete quantità costanti e formati grandi.', 'Servono un listino riservato, minimi d’ordine e fattura.'],
            ['Vendita in azienda', 'Siete su una strada di passaggio o fate visite e assaggi.', 'Chi compra una volta va richiamato, altrimenti l’anno dopo si dimentica.'],
          ],
        },
        { type: 'invite', title: 'Quale canale conviene al vostro olio?', text: 'Diteci quanti litri producete e a chi vendete oggi. In una telefonata vediamo da dove partire.' },
      ],
    },
    {
      h2: 'Che cosa serve per vendere olio online, prima ancora del sito',
      paragraphs: [
        {
          type: 'table',
          caption: 'Indicazioni aggiornate a dicembre 2026. Prima di partire controllatele con il commercialista o con la vostra associazione agricola.',
          columns: ['Che cosa', 'Che cosa sapere'],
          rows: [
            ['Partita IVA', 'Di norma serve, anche se avete un altro lavoro. Fino a 7.000 € l’anno esiste un regime di esonero che toglie quasi tutti gli adempimenti, ma la partita IVA resta necessaria.'],
            ['Comunicazione al Comune', 'La vendita diretta dei prodotti agricoli, anche online, si può iniziare quando inviate la comunicazione (decreto legislativo 228 del 2001). I prodotti devono venire in prevalenza dalla vostra azienda.'],
            ['Recipienti', 'Chiusi, fino a 5 litri, con un tappo che non si ripristina dopo l’apertura. La vendita sfusa è vietata. Per ristoranti e mense si arriva a 25 litri.'],
            ['Etichetta', 'Categoria, origine e conservazione vanno scritte come chiede il [regolamento europeo 2022/2104](https://eur-lex.europa.eu/eli/reg_del/2022/2104/oj).'],
            ['Registro SIAN', 'Verificate se siete tenuti a registrare produzione e movimenti: ci sono esoneri per chi produce poco.'],
          ],
        },
      ],
    },
    {
      h2: 'Formati, peso e spedizione',
      paragraphs: [
        'Il peso è la voce che incide di più. Su un ordine piccolo la spedizione può costare quanto l’olio, quindi il prezzo va calcolato con la spedizione dentro, non aggiunta alla fine.',
        {
          type: 'scene',
          scene: {
            type: 'shop',
            tone: 'olio',
            title: 'Il vostro negozio',
            icon: 'olive',
            product: 'Extravergine, raccolta 2026',
            detail: 'Quattro lattine, spedizione compresa',
            options: ['Bottiglia 0,5 l', 'Lattina 3 l', '4 lattine da 3 l'],
            selected: '4 lattine da 3 l',
            button: 'Ordinate l’olio',
          },
        },
        '**Vetro** per il regalo e la tavola, con separatori e scatole rigide. **Latta** per chi ne consuma molto: pesa meno, non si rompe e protegge dalla luce. **Confezioni multiple** per dividere la spedizione su più litri. Nei mesi più caldi conviene limitare le partenze prima del fine settimana, perché il calore rovina l’olio.',
        { type: 'cta', label: 'Vedete come costruiamo un e-commerce per l’olio', href: '/servizi/sviluppo-ecommerce', cta: 'articolo-ecommerce-per-frantoi-servizio' },
      ],
    },
    {
      h2: 'Vendere olio extravergine di oliva ai privati: la scheda che convince',
      paragraphs: [
        'Se la pagina mostra solo la bottiglia e il prezzo, il cliente sceglie in base al prezzo. La scheda deve fare quello che fareste voi in frantoio.',
        { type: 'photo', ...tavola, caption: 'Dite con che cosa si usa: a crudo sul pesce, sulla bruschetta, in cottura.' },
        'Scrivete le varietà, la zona degli oliveti, la data di raccolta e quante ore dopo avete molito. Se avete DOP, IGP o biologico, mettetelo in evidenza. Se fate le analisi, pubblicatele per ogni lotto: chi se ne intende le legge, gli altri vedono che ci sono.',
      ],
    },
    {
      h2: 'Vendere olio di oliva a ristoranti e negozi',
      paragraphs: [
        'Comprano formati grandi, vogliono la fattura e un prezzo dedicato. Nello stesso negozio si può aprire un’area riservata: voi approvate la richiesta e il cliente vede il suo listino, con i minimi d’ordine. Il privato non vede quei prezzi. Spesso questo canale vale più di quello ai privati, per quantità e continuità. In questa pagina trovate [come funziona](/soluzioni/vendita-online-e-horeca).',
      ],
    },
    {
      h2: 'Olio nuovo: come gestire i preordini',
      paragraphs: [
        { type: 'photo', ...raccolta, caption: 'I preordini si aprono prima della raccolta, quando l’attesa è più alta.' },
        {
          type: 'steps',
          items: [
            ['Fissate un tetto', 'La resa non si conosce in anticipo: mettete in vendita solo la parte di cui siete sicuri.'],
            ['Scrivete la data', 'Quando parte l’olio e che cosa succede se la raccolta slitta, prima che il cliente paghi.'],
            ['Raccogliete chi resta fuori', 'Quando il lotto finisce, un modulo «Avvisatemi» vi prepara i clienti dell’anno dopo.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Si può vendere olio senza partita IVA?', a: 'Di norma no, se l’olio viene dai vostri terreni ed è destinato alla vendita. Per i piccoli produttori c’è però il regime di esonero, che fino a 7.000 euro l’anno riduce gli adempimenti al minimo. Un commercialista vi dice in poco tempo se fa al caso vostro.' },
    { q: 'Quale piattaforma serve per vendere olio online?', a: `Una che calcoli la spedizione in base al peso, gestisca formati e lotti e permetta un listino riservato ai ristoranti. Noi costruiamo i negozi su Shopify, con l’account intestato a voi, a partire da ${prices.shop}. Se avete un solo olio può bastare un [e-commerce monopagina](/servizi/sviluppo-ecommerce/ecommerce-monopagina).` },
    { q: 'Conviene vendere anche sui marketplace?', a: 'Possono portarvi clienti nuovi, ma teneteli come canale in più. Sul vostro negozio non pagate commissioni al marketplace e i contatti dei clienti restano vostri.' },
  ],
  closing: {
    title: 'Volete vendere il vostro olio online?',
    text: 'Diteci come vendete oggi, a chi e in quali formati. Nella consulenza gratuita vediamo che cosa conviene mettere online per primo e che cosa può aspettare.',
  },
  sources: {
    checked: '2026-12-27',
    items: [['Regolamento europeo 2022/2104, etichettatura e commercializzazione dell’olio', 'https://eur-lex.europa.eu/eli/reg_del/2022/2104/oj']],
  },
};

export default post;
