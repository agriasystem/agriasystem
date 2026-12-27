import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const terrazza = agriaImage('blog/software-per-agriturismi-terrazza');

const post = {
  slug: 'software-per-agriturismi',
  title: 'Gestionale per agriturismo: quale serve davvero e quando non serve',
  seoTitle: 'Gestionale agriturismo: quale scegliere e quando',
  description:
    'Gestionale, booking engine e channel manager: che cosa fa ognuno, quale serve a un agriturismo e quando basta collegare gli strumenti che avete già.',
  excerpt: 'Che cosa deve fare un gestionale per agriturismo, quando conviene cambiarlo e quando basta collegare gli strumenti che usate già.',
  date: '2026-08-05',
  updated: '2026-12-27',
  readingMinutes: 5,
  category: 'Agriturismi',
  sectors: ['strutture-ricettive'],
  featuredImage: '/images/blog/software-per-agriturismi.jpg',
  imageAlt: 'Ospite al banco dell’accoglienza di una struttura ricettiva',
  tags: ['Software', 'Agriturismo', 'Gestionale'],
  keywords: ['gestionale agriturismo', 'software agriturismi', 'software gestionale agriturismo', 'miglior software gestionale per agriturismo', 'booking engine per agriturismo'],
  relatedSlugs: ['commissioni-booking', 'agriturismo-booking-online-prenotazioni'],
  relatedLinks: [
    { label: 'Integrazioni: che cosa si collega e che cosa no', href: '/integrazioni' },
    { label: 'Servizio: Gestionali e software', href: '/servizi/gestionali-e-software' },
    { label: 'Settore strutture ricettive', href: '/settori/strutture-ricettive' },
  ],
  form: { sector: 'Hospitality', goal: 'Gestionali e software' },
  answer: {
    text: 'Il **gestionale** organizza camere, ospiti e conti. Il **booking engine** fa prenotare dal vostro sito. Il **channel manager** tiene allineati i portali. Se vendete su più canali vi servono tutte e tre le funzioni, ma non per forza tre programmi nuovi: spesso basta collegare quelli che avete.',
    label: 'Capite che cosa vi serve',
    href: '#cambiare-programma-o-collegare-quello-che-avete',
  },
  body: [
    {
      h2: 'Gestionale, booking engine e channel manager: chi fa che cosa',
      paragraphs: [
        'Sono tre lavori diversi. A volte li svolge un solo programma, a volte sono tre programmi collegati tra loro.',
        {
          type: 'table',
          columns: ['Strumento', 'Che cosa fa', 'Quando vi serve'],
          rows: [
            ['Gestionale', 'Tiene camere, ospiti, conti e documenti in un posto solo.', 'Quando agenda e fogli di calcolo non bastano più, o quando più persone lavorano sulle prenotazioni.'],
            ['Booking engine', 'Mostra date e prezzi sul vostro sito e raccoglie la prenotazione.', 'Sempre, se volete ricevere prenotazioni dirette.'],
            ['Channel manager', 'Aggiorna la disponibilità sui portali ogni volta che una camera si riempie.', 'Quando vendete su due o più portali.'],
          ],
        },
      ],
    },
    {
      h2: 'Che cosa deve fare un gestionale per agriturismo',
      paragraphs: [
        'Un agriturismo non vende solo notti: vende anche cene, degustazioni, corsi e prodotti dell’azienda. Un programma pensato per un hotel di città gestisce bene le camere e tratta tutto il resto come una nota. Controllate queste quattro cose.',
        '**Camere ed esperienze insieme.** Chi prenota la camera può aggiungere la cena, e chi viene solo a cena finisce nello stesso calendario.',
        '**Una sola disponibilità.** Il calendario mostra quello che è davvero libero, su tutti i canali, per le camere e per i posti a tavola.',
        '**Caparre e saldi registrati.** Nessuno deve confrontare a mano l’estratto conto con le prenotazioni.',
        '**Un’anagrafica degli ospiti.** Serve per richiamare chi è già stato da voi e per comunicare gli alloggiati senza riscrivere i dati.',
        { type: 'photo', ...terrazza, caption: 'La cena in terrazza si prenota insieme alla camera, oppure da sola.' },
      ],
    },
    {
      h2: 'Cambiare programma o collegare quello che avete',
      paragraphs: [
        'Una camera venduta due volte, il nome dell’ospite scritto tre volte, la cena segnata su un quaderno: spesso il problema non è il programma che manca, sono i programmi che non si parlano.',
        {
          type: 'table',
          columns: ['La vostra situazione', 'Che cosa conviene'],
          rows: [
            ['Usate agenda di carta, email e fogli di calcolo', 'Un gestionale. Non c’è ancora niente da collegare.'],
            ['Il gestionale funziona, ma le prenotazioni del sito arrivano per email', 'Un collegamento tra il sito e il gestionale.'],
            ['Il gestionale non esporta i dati e non si collega a nulla', 'Cambiarlo. Qualunque collegamento resterebbe fragile.'],
            ['Vi serve una funzione che nessun programma ha, per esempio i turni delle esperienze', 'Un piccolo software costruito solo per quella parte.'],
          ],
        },
        { type: 'invite', title: 'Non vi ritrovate in nessuna riga?', text: 'Diteci quali programmi usate. In una telefonata vi diciamo se conviene cambiare o collegare.' },
        'Il passaggio tra portali, channel manager e gestionale lo offre il fornitore di quei programmi, quindi va chiesto a lui. Noi lavoriamo sul resto: il sito, le richieste, l’anagrafica e le esperienze da vendere insieme al soggiorno.',
      ],
    },
    {
      h2: 'Booking engine per agriturismo: il primo pezzo da sistemare',
      paragraphs: [
        'Il booking engine è la prenotazione sul vostro sito. Conviene partire da qui perché su quelle prenotazioni non pagate commissioni al portale e il contatto dell’ospite resta vostro. Un buon booking engine mostra la disponibilità vera, incassa la caparra, manda la conferma e **scrive nello stesso calendario dei portali**.',
        {
          type: 'case',
          image: { src: '/progetti/la-mora/desktop-prenotazione.webp', width: 1440, height: 900, alt: 'Il calendario di prenotazione del sito dell’Agriturismo La Mora, aperto sopra la pagina, con le date libere e gli appartamenti' },
          title: 'Agriturismo La Mora, Assisi',
          text: 'Dal sito un pulsante apre il calendario del sistema di prenotazione della struttura, dove l’ospite trova prezzi e disponibilità.',
          label: 'Guardate il progetto',
          href: '/progetti/agriturismo-la-mora',
        },
        { type: 'cta', label: 'Vedete che cosa si può collegare', href: '/integrazioni', cta: 'articolo-software-agriturismi-integrazioni' },
      ],
    },
    {
      h2: 'Cinque domande da fare prima di firmare',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Possiamo esportare tutti i dati quando vogliamo?', 'Devono uscire in un formato aperto, come Excel o CSV. Una risposta vaga vale come un no.'],
            ['Si collega al sito, ai portali e alla fatturazione?', 'Chiedete come: collegamento diretto, file da importare o niente.'],
            ['Si possono vendere le esperienze insieme alla camera?', 'Con orari e posti propri, non come nota scritta.'],
            ['Come gestisce caparre, saldi e cancellazioni?', 'Fatevi mostrare tutto il percorso, dalla prenotazione all’incasso.'],
            ['Che cosa succede ai dati se smettiamo?', 'Chiedete per quanto tempo restano disponibili e in che forma.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Qual è il miglior software gestionale per agriturismo?', a: 'Quello che si collega a ciò che usate già. Un programma ricco di funzioni che non dialoga con il vostro channel manager vi dà più lavoro, non meno.' },
    { q: 'Con poche camere serve un gestionale?', a: 'Non sempre. Se le camere sono poche e i canali sono uno o due, può bastare un calendario collegato al sito. Il gestionale diventa utile quando aumentano camere, canali o persone.' },
    { q: 'Quanto costa un software costruito per una sola funzione?', a: `Da noi un software parte da ${prices.software} e copre un processo solo, con utenti, permessi e documenti in PDF. Se basta un collegamento tra due strumenti, si parte da ${prices.automazione}.` },
  ],
  closing: {
    title: 'Non sapete se vi serve un gestionale nuovo?',
    text: 'Segnate per una settimana ogni volta che riscrivete a mano un dato che esiste già. Guardiamo la lista insieme nella consulenza gratuita e vi diciamo che cosa collegare e che cosa cambiare.',
  },
};

export default post;
