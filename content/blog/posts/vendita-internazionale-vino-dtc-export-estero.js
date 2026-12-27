// Regole doganali e fiscali: fonti lette il 27/12/2026, da ricontrollare a ogni revisione.
import { agriaImage } from '@/lib/agria-images';

const magazzino = agriaImage('blog/vendita-internazionale-vino-magazzino');
const ospiti = agriaImage('blog/vendita-internazionale-vino-ospiti');

const post = {
  slug: 'vendita-internazionale-vino-dtc-export-estero',
  title: 'Vendere vino all’estero online: che cosa serve per spedire ai privati',
  seoTitle: 'Vendere vino all’estero online: regole e costi',
  description:
    'Spedire vino a privati all’estero: che cosa cambia tra Unione europea, Svizzera e Regno Unito, quali costi calcolare e quale Paese aprire per primo.',
  excerpt: 'Che cosa cambia tra Unione europea e Paesi fuori dall’Unione, quali costi mettere nel conto e come scegliere il primo mercato.',
  date: '2026-08-04',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: magazzino.src,
  imageAlt: magazzino.alt,
  imageCredit: magazzino.credit,
  tags: ['E-commerce', 'Export', 'Vino'],
  keywords: ['vendere vino online estero', 'spedire vino all’estero', 'vendere vino all’estero ai privati', 'export vino online'],
  relatedSlugs: ['gestione-fiscale-ecommerce-vino-iva-fatturazione', 'ecommerce-vino-margini-vendita-diretta'],
  relatedLinks: [
    { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
    { href: '/soluzioni/vendita-online-e-horeca', label: 'Soluzione: vendita a privati e ristoranti' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Sviluppo e-commerce' },
  answer: {
    text: 'Per spedire vino a un privato in un altro Paese dell’Unione dovete **pagare l’accisa nel suo Paese**, dove è prevista, di norma con un rappresentante fiscale o uno spedizioniere specializzato. Fuori dall’Unione serve anche la **dichiarazione doganale**. Conviene aprire **un Paese alla volta**, partendo da dove vengono i vostri visitatori.',
    label: 'Confrontate le regole',
    href: '#unione-europea-o-fuori-che-cosa-cambia',
  },
  body: [
    {
      h2: 'Unione europea o fuori: che cosa cambia',
      paragraphs: [
        {
          type: 'table',
          caption: 'Regole generali a dicembre 2026. Prima di aprire un Paese controllatele con il consulente o con lo spedizioniere.',
          columns: ['Voce', 'Unione europea', 'Svizzera, Regno Unito e altri'],
          rows: [
            ['Dogana', 'Nessuna.', 'Dichiarazione per ogni spedizione, anche verso un privato.'],
            ['IVA', 'Italiana fino a 10.000 € l’anno in tutta l’Unione, poi quella del cliente con lo sportello OSS.', 'Di norma quella del Paese di arrivo, che si paga all’importazione.'],
            ['Accisa', 'Nel Paese del cliente, dove è prevista.', 'Secondo le regole del Paese di arrivo, insieme agli eventuali dazi.'],
            ['Chi se ne occupa', 'Rappresentante fiscale o spedizioniere specializzato.', 'Spedizioniere doganale o corriere che offre lo sdoganamento.'],
          ],
        },
        { type: 'invite', title: 'In quale Paese vorreste spedire?', text: 'Diteci dove avete già clienti o visitatori. Vediamo insieme se conviene e che cosa serve al negozio.' },
        'Per il dettaglio su IVA, accise e fatture leggete [che cosa sapere prima di vendere vino online](/blog/gestione-fiscale-ecommerce-vino-iva-fatturazione).',
      ],
    },
    {
      h2: 'Come scegliere il primo Paese',
      paragraphs: [
        'La domanda da farsi non è quale mercato sia più grande, ma **dove avete già qualcuno che vi conosce**. Chi è venuto in cantina e vuole riavere quel vino a casa è il cliente più facile da servire.',
        { type: 'photo', ...ospiti, caption: 'Gli ospiti stranieri che vi hanno visitato sono il primo mercato da servire online.' },
        {
          type: 'steps',
          items: [
            ['Contate', 'Da quali Paesi arrivano i visitatori e le richieste via email degli ultimi dodici mesi?'],
            ['Chiedete un prezzo vero', 'Fatevi dare da due spedizionieri il costo di un cartone da sei e da dodici in quel Paese, con accisa e pratiche comprese.'],
            ['Provate con pochi vini', 'Due o tre selezioni, spedite per qualche mese in un Paese solo. Poi si decide se aprirne un altro.'],
          ],
        },
      ],
    },
    {
      h2: 'Quanto deve valere un ordine dall’estero',
      paragraphs: [
        'Pratiche e trasporto costano di più, quindi serve un ordine più grande. La buona notizia è che gli stranieri comprano di più: secondo i dati Wine Suite del 2025 un loro ordine online vale in media 317 €, per 11,2 bottiglie, contro i 159,90 € degli italiani.',
        'Per questo all’estero conviene vendere **solo cartoni**, con il prezzo che comprende già spedizione e imposte. Il cliente non deve trovare un conto da pagare alla consegna.',
        { type: 'cta', label: 'Vedete come costruiamo un negozio per il vino', href: '/servizi/sviluppo-ecommerce', cta: 'articolo-export-vino-servizio' },
      ],
    },
    {
      h2: 'Che cosa cambia nel negozio online',
      paragraphs: [
        {
          type: 'scene',
          scene: {
            type: 'checklist',
            tone: 'vino',
            title: 'Un Paese pronto da aprire',
            rows: [
              ['Schede dei vini tradotte', 'Pronte', 'ok'],
              ['Prezzo con spedizione e imposte', 'Pronto', 'ok'],
              ['Spedizioniere e documenti', 'Pronti', 'ok'],
              ['Resi e bottiglie rotte', 'Da scrivere', 'fix'],
              ['Altri Paesi', 'Chiusi', 'todo'],
            ],
          },
        },
        'Tradurre il sito è solo una parte del lavoro. Contano anche le risposte: chi compra da lontano vuole sapere quando arriva il pacco e che cosa succede se una bottiglia si rompe, e vuole saperlo nella sua lingua.',
      ],
    },
  ],
  faq: [
    { q: 'Si può spedire vino a privati in tutta Europa?', a: 'Nell’Unione europea sì, rispettando IVA e accisa del Paese del cliente. In pratica conviene aprire solo i Paesi per cui avete già un prezzo e uno spedizioniere.' },
    { q: 'E verso Svizzera e Regno Unito?', a: 'Sono fuori dall’Unione europea, quindi ogni spedizione passa dalla dogana, anche se il cliente è un privato. Serve qualcuno che faccia la dichiarazione e un prezzo che comprenda le imposte di arrivo.' },
    { q: 'Meglio un importatore o la vendita diretta?', a: 'L’importatore porta volumi e ristoranti, la vendita diretta porta margine e contatti. Se lavorate già con un importatore, prima di aprire quel Paese ai privati controllate che cosa prevede il contratto.' },
  ],
  closing: {
    title: 'Quale Paese conviene aprire per primo?',
    text: 'Diteci da dove arrivano i vostri visitatori e chi vi chiede già di spedire. Nella consulenza gratuita vediamo se conviene e che cosa deve fare il negozio.',
  },
  sources: {
    checked: '2026-12-27',
    items: [
      ['WineNews, vendita a distanza di vino ai privati nell’Unione europea, marzo 2026', 'https://winenews.it/it/la-vendita-diretta-a-distanza-di-vino-ai-privati-in-ue-ha-margini-del-70-allo-scaffale-il-30_584287/'],
      ['ICE, regole per la vendita online in Svizzera', 'https://www.ice.it/it/sites/default/files/inline-files/Regolamentazione%20Vendite%20E-com.pdf'],
      ['Dati Wine Suite 2025, riportati da Forniture Alberghiere Online', 'https://www.forniturealberghiereonline.it/blog-hotel/1119-enoturismo-dati-e-statistiche-interessanti-per-hotel-cantine-e-operatori-del-territorio'],
    ],
  },
};

export default post;
