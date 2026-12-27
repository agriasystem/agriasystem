import { agriaImage } from '@/lib/agria-images';

const casale = agriaImage('blog/agriturismo-booking-casale');
const terrazza = agriaImage('blog/agriturismo-booking-terrazza');

const post = {
  slug: 'agriturismo-booking-online-prenotazioni',
  title: 'Prenotazioni online in agriturismo: come riceverle dal vostro sito',
  seoTitle: 'Prenotazioni online in agriturismo: come iniziare',
  description:
    'Come funziona la prenotazione dal sito di un agriturismo: calendario, caparra, conferma automatica e portali allineati, senza vendere due volte una camera.',
  excerpt: 'I passaggi per far prenotare dal vostro sito, gli errori che portano a vendere due volte la stessa camera e i messaggi che possono partire da soli.',
  date: '2026-08-01',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Agriturismi',
  sectors: ['strutture-ricettive'],
  featuredImage: casale.src,
  imageAlt: casale.alt,
  imageCredit: casale.credit,
  tags: ['Agriturismo', 'Prenotazioni dirette', 'Booking online'],
  keywords: ['prenotazioni online agriturismo', 'agriturismo booking online', 'prenotazioni agriturismo', 'overbooking agriturismo'],
  relatedSlugs: ['commissioni-booking', 'software-per-agriturismi'],
  relatedLinks: [
    { href: '/soluzioni/prenotazioni-dirette', label: 'Soluzione: prenotazioni dirette' },
    { href: '/settori/strutture-ricettive', label: 'Settore strutture ricettive' },
    { href: '/costi-e-tempi', label: 'Da che cosa dipendono costo e tempi di un sito' },
  ],
  form: { sector: 'Hospitality', goal: 'Sviluppo siti web' },
  answer: {
    text: 'Servono tre cose: **un calendario con date e prezzi veri** aperto dal vostro sito, **una caparra** da versare al momento della prenotazione e **un’unica disponibilità** condivisa con i portali. L’ospite prenota anche la sera, riceve subito la conferma e voi non riscrivete niente. I portali potete continuare a usarli.',
    label: 'Vedete i quattro passaggi',
    href: '#come-funziona-dal-primo-clic-alla-conferma',
  },
  body: [
    {
      h2: 'Come funziona, dal primo clic alla conferma',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['L’ospite sceglie le date', 'Vede subito quali camere sono libere e quanto costano, senza scrivervi per chiederlo.'],
            ['Aggiunge quello che gli serve', 'La cena, una degustazione o il transfer si scelgono meglio mentre si prenota che all’arrivo, con la valigia in mano.'],
            ['Versa la caparra', 'Anche una cifra contenuta rende la prenotazione un impegno e scoraggia chi poi non si presenta.'],
            ['Riceve la conferma', 'Arriva subito, con indicazioni per la strada, orari e regole di cancellazione. La camera si chiude nel calendario.'],
          ],
        },
        {
          type: 'scene',
          scene: {
            type: 'calendar',
            tone: 'bosco',
            month: 'Maggio',
            offset: 5,
            days: 31,
            picked: [14, 15, 16],
            full: [1, 2, 3, 8, 9, 22, 23, 29, 30],
            legend: ['Le date scelte dall’ospite', 'Già occupate'],
          },
        },
      ],
    },
    {
      h2: 'Come non vendere due volte la stessa camera',
      paragraphs: [
        'Succede quando ogni canale ha il suo calendario. La regola è una sola: **ogni prenotazione, da qualunque parte arrivi, finisce nello stesso calendario**.',
        {
          type: 'table',
          columns: ['Da dove arriva', 'Come entra nel calendario'],
          rows: [
            ['Dal vostro sito', 'Da sola, nel momento in cui l’ospite conferma.'],
            ['Dai portali', 'Da sola, se il portale e il vostro sistema di prenotazione sono collegati. Altrimenti va inserita a mano.'],
            ['Per telefono o di persona', 'La inserite voi, subito. È il passaggio che si dimentica più spesso.'],
          ],
        },
        { type: 'invite', title: 'Il vostro sistema di prenotazione si può aprire dal sito?', text: 'Diteci quale usate e con quali portali lavorate: lo verifichiamo prima della telefonata.' },
        'Prima di scegliere il sistema chiedete al fornitore con quali portali si collega e ogni quanto si aggiorna.',
      ],
    },
    {
      h2: 'Il sito deve convincere prima di far prenotare',
      paragraphs: [
        'Nessuno apre il calendario se le foto non gli hanno fatto venire voglia di partire. Mostrate le camere come sono, con la luce naturale, e gli spazi in cui l’ospite passerà la giornata.',
        { type: 'photo', ...terrazza, caption: 'Un posto preciso, come il tavolino al tramonto, dice più di dieci foto uguali del casale da fuori.' },
        {
          type: 'case',
          title: 'Agriturismo La Mora, Assisi',
          text: 'Un pulsante apre il calendario del sistema di prenotazione della struttura, con prezzi e disponibilità. Le offerte attive compaiono da sole nella pagina, con lo sconto e le date.',
          label: 'Guardate il progetto',
          href: '/progetti/agriturismo-la-mora',
        },
        { type: 'cta', label: 'Vedete come funziona la prenotazione diretta', href: '/soluzioni/prenotazioni-dirette', cta: 'articolo-booking-agriturismi-soluzione' },
      ],
    },
    {
      h2: 'I messaggi che possono partire da soli',
      paragraphs: [
        'Sono sempre gli stessi, quindi si scrivono una volta sola, con le vostre parole.',
        {
          type: 'scene',
          scene: {
            type: 'log',
            tone: 'grano',
            title: 'Un soggiorno di tre notti',
            rows: [
              ['Subito', 'Conferma della prenotazione, con la ricevuta della caparra'],
              ['−7 gg', 'Come arrivare, orari e che cosa portare'],
              ['−1 g', 'Promemoria e numero da chiamare per chi si perde'],
              ['+1 g', 'Ringraziamento e invito a lasciare una recensione'],
              ['+6 mesi', 'Un motivo per tornare, prenotando dal sito'],
            ],
          },
        },
      ],
    },
  ],
  faq: [
    { q: 'Bisogna lasciare i portali?', a: 'No. I portali vi fanno conoscere da chi non sa che esistete. Il sito serve a far prenotare da voi chi vi ha già trovato, chi torna e chi arriva con il passaparola.' },
    { q: 'Vale la pena con tre o quattro camere?', a: 'Sì, se oggi rispondete a mano a ogni richiesta. In una struttura piccola il tempo speso tra telefono ed email pesa di più, perché le persone sono poche.' },
    { q: 'Che fine fanno le prenotazioni già prese?', a: 'Restano valide. Si riportano nel nuovo calendario prima di aprirlo al pubblico, in automatico quando il portale lo permette, altrimenti a mano.' },
  ],
  closing: {
    title: 'Volete ricevere prenotazioni dal vostro sito?',
    text: 'Diteci quante camere avete, quali portali usate e quale sistema di prenotazione. Nella consulenza gratuita vi diciamo che cosa si può tenere e che cosa manca.',
  },
};

export default post;
