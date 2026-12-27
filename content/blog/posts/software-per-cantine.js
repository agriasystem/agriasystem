import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const image = agriaImage('blog/software-per-cantine');
const serbatoi = agriaImage('blog/software-per-cantine-serbatoi');

const post = {
  slug: 'software-per-cantine',
  title: 'Gestionale per cantine: che cosa serve e che cosa si può collegare',
  seoTitle: 'Gestionale cantina: cosa serve e cosa collegare',
  description:
    'Area per area, che cosa richiede un gestionale vinicolo dedicato e che cosa si risolve collegando gli strumenti che la cantina usa già. Con una tabella.',
  excerpt: 'Produzione, magazzino, visite, vendite: quando serve un programma dedicato e quando basta collegare quello che la cantina usa già.',
  date: '2026-08-05',
  updated: '2026-12-27',
  readingMinutes: 5,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: image.src,
  imageAlt: image.alt,
  imageCredit: image.credit,
  tags: ['Software', 'Gestionale', 'Cantine'],
  keywords: ['gestionale cantina', 'gestionale vinicolo', 'software cantine', 'gestionale visite in cantina', 'gestionale per cantine'],
  relatedSlugs: ['degustazioni-cantina-trasformare-visite-vendite', 'ecommerce-vino-margini-vendita-diretta'],
  relatedLinks: [
    { label: 'Servizio: Gestionali e software', href: '/servizi/gestionali-e-software' },
    { label: 'Integrazioni: che cosa si collega e che cosa no', href: '/integrazioni' },
    { label: 'Settore Cantine', href: '/settori/cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Gestionali e software' },
  answer: {
    text: 'Per **produzione, lotti e registri** una cantina ha bisogno di un gestionale vinicolo dedicato. Per **clienti, visite, listini e vendita online** conviene quasi sempre partire dagli strumenti che ci sono già e collegarli. Un software nuovo serve solo per la parte che nessuno copre.',
    label: 'Guardate la tabella, area per area',
    href: '#gestionale-vinicolo-che-cosa-serve-area-per-area',
  },
  body: [
    {
      h2: 'Gestionale vinicolo: che cosa serve, area per area',
      paragraphs: [
        'Un solo programma che faccia bene tutto è raro, perché una cantina fa mestieri diversi: trasforma, conserva, vende e accoglie.',
        {
          type: 'table',
          columns: ['Area', 'Che cosa conviene', 'Perché'],
          rows: [
            ['Vasche, lotti, imbottigliamento', 'Un programma dedicato', 'Basta un travaso non segnato per perdere la corrispondenza tra vasca e bottiglia.'],
            ['Registri e documenti di trasporto', 'Un programma dedicato, scelto con il vostro consulente', 'Le regole cambiano e le aggiorna il fornitore.'],
            ['Magazzino', 'Un collegamento', 'Il programma c’è già, spesso più di uno. Va deciso quale conta e gli altri leggono da quello.'],
            ['Vendita in cantina e online', 'Un collegamento', 'L’ordine si scrive una volta e scala le bottiglie ovunque.'],
            ['Visite e degustazioni', 'Una prenotazione online', 'Date, posti e pagamento senza email avanti e indietro.'],
            ['Clienti, listini, club', 'Un CRM che si riempie da solo', 'Se ogni contatto va inserito a mano, dopo un mese nessuno lo aggiorna.'],
          ],
        },
        { type: 'invite', title: 'Quali aree sono già coperte da voi?', text: 'Diteci quali programmi usate. In una telefonata vi diciamo quali tenere e che cosa collegare.' },
        { type: 'photo', ...serbatoi, caption: 'In cantina serve un programma dedicato. Dall’imbottigliamento in poi, spesso basta collegare.' },
      ],
    },
    {
      h2: 'Come capire se cambiare o collegare',
      paragraphs: [
        'Se il problema sta **dentro** un programma, si valuta di cambiarlo. Se il problema sta **tra** i programmi, si collegano. Il secondo caso è il più frequente: un ordine del sito ricopiato nel magazzino, una visita chiesta per email e segnata a mano, un cliente della cantina che non compare tra i contatti della newsletter.',
        {
          type: 'scene',
          scene: {
            type: 'log',
            tone: 'vino',
            title: 'Un ordine dal sito',
            rows: [
              ['18:42', 'Il cliente ordina 6 bottiglie dal negozio online'],
              ['18:42', 'Il magazzino scende da 340 a 334'],
              ['18:43', 'I dati per la fattura sono già compilati'],
              ['18:43', 'La scheda del cliente mostra visita e ordini'],
            ],
          },
        },
        { type: 'cta', label: 'Vedete come colleghiamo gestionale e sito', href: '/soluzioni/collegare-gestionale-e-sito', cta: 'articolo-software-cantine-collegare' },
      ],
    },
    {
      h2: 'Che cosa deve saper fare un software per la gestione della cantina',
      paragraphs: [
        'Per la parte di produzione chiedete una prova con i vostri dati, non con quelli della dimostrazione, e controllate tre cose.',
        '**La tracciabilità completa.** Da una bottiglia si deve risalire al lotto, alle vasche e alle uve, e viceversa, in pochi passaggi.',
        '**L’uscita verso il magazzino.** L’imbottigliamento crea bottiglie da vendere: se quel dato resta chiuso nel programma, qualcuno dovrà ricopiarlo.',
        '**L’uso in cantina.** Se si può scrivere solo dall’ufficio, i travasi finiranno su un foglio e da lì, forse, nel computer.',
      ],
    },
    {
      h2: 'Gestionale per le visite in cantina',
      paragraphs: [
        'Finché le visite sono poche bastano email e calendario. Quando aumentano arrivano le sovrapposizioni, le conferme dimenticate e i visitatori che non si presentano. Serve una prenotazione con posti veri e pagamento, collegata all’anagrafica: chi ha visitato la cantina è il contatto migliore che avete, e dopo qualche giorno può ricevere i vini che ha assaggiato. Ne parliamo in [degustazioni e vendite](/blog/degustazioni-cantina-trasformare-visite-vendite).',
      ],
    },
    {
      h2: 'Quando ha senso un software su misura per la cantina',
      paragraphs: [
        'Quando avete una regola che nessun programma prevede: un club con selezioni diverse per livello, listini che cambiano per importatore, assegnazioni di annate limitate. In quel caso si costruisce solo quel pezzo e lo si collega al resto. La produzione e i registri, invece, conviene lasciarli a chi fa solo quello.',
      ],
    },
    {
      h2: 'Da dove partire, in tre passaggi',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Fate la mappa', 'Elencate i programmi che usate, chi li usa e dove qualcuno ricopia un dato a mano.'],
            ['Scegliete il punto che costa più ore', 'Può essere il magazzino, possono essere le visite. Si sistema quello, e solo quello.'],
            ['Decidete dove stanno i dati buoni', 'Un solo posto per le giacenze, un solo posto per i clienti. Tutto il resto si collega lì.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Esiste un gestionale che fa tutto?', a: 'Esistono programmi molto completi, pensati di solito per aziende grandi. Una cantina piccola o media rischia di pagare funzioni che non usa e di trovarsi scoperta proprio su visite e vendita diretta.' },
    { q: 'Quanto costa collegare gli strumenti di una cantina?', a: `Da noi un’automazione parte da ${prices.automazione} e un software da ${prices.software}. Prima di iniziare verifichiamo che cosa permettono i vostri programmi e ve lo scriviamo.` },
    { q: 'Che cosa chiedere al fornitore prima di firmare?', a: 'Se i dati si esportano in un formato aperto, se il programma si collega ad altri sistemi e come, e che cosa succede ai vostri dati se smettete di usarlo.' },
  ],
  closing: {
    title: 'Volete mettere in ordine i dati della cantina?',
    text: 'Diteci quali programmi usate e dove si perde più tempo. Nella consulenza gratuita vi diciamo che cosa tenere, che cosa collegare e che cosa, eventualmente, sostituire.',
  },
};

export default post;
