import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const piscina = agriaImage('blog/siti-web-per-agriturismi-piscina');

const post = {
  slug: 'siti-web-per-agriturismi',
  title: 'Sito web per agriturismo: che cosa serve per ricevere prenotazioni dirette',
  seoTitle: 'Sito web per agriturismo: prenotazioni dirette',
  description:
    'Che cosa cerca l’ospite sul sito di un agriturismo, quali pagine servono, quali foto mostrare e quanto costa un sito che riceve prenotazioni dirette.',
  excerpt: 'Le risposte che l’ospite cerca, le pagine che servono davvero, le foto da scattare e quanto costa un sito per agriturismo.',
  date: '2026-08-05',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Agriturismi',
  sectors: ['strutture-ricettive'],
  featuredImage: '/images/blog/siti-web-per-agriturismi.jpg',
  imageAlt: 'Casale tra cipressi e colline, vista dall’alto',
  tags: ['Agriturismo', 'Siti web', 'Prenotazioni dirette'],
  keywords: ['sito web per agriturismo', 'siti web agriturismi', 'prenotazioni dirette agriturismo', 'sito agriturismo prenotazione online'],
  relatedSlugs: ['commissioni-booking', 'agriturismo-booking-online-prenotazioni'],
  relatedLinks: [
    { href: '/servizi/sviluppo-siti-web', label: 'Servizio: Sviluppo siti web' },
    { href: '/soluzioni/prenotazioni-dirette', label: 'Soluzione: prenotazioni dirette' },
    { href: '/settori/strutture-ricettive', label: 'Settore strutture ricettive' },
  ],
  form: { sector: 'Hospitality', goal: 'Sviluppo siti web' },
  answer: {
    text: 'Un sito per agriturismo deve rispondere in pochi secondi a tre domande: **è libero nelle mie date, quanto costa, che cosa trovo lì**. Servono quindi il calendario con i prezzi, una pagina per ogni camera, foto vere e le indicazioni per arrivare. Se manca la disponibilità, l’ospite torna sul portale.',
    label: 'Vedete le pagine che servono',
    href: '#le-pagine-che-servono-davvero',
  },
  body: [
    {
      h2: 'Che cosa cerca chi arriva sul sito',
      paragraphs: [
        'Di solito vi ha già visti su un portale, su una mappa o da un amico, e vuole verificare. Ogni risposta che manca è un motivo per tornare indietro.',
        {
          type: 'scene',
          scene: {
            type: 'compare',
            tone: 'bosco',
            before: { title: 'Il sito che si guarda e si chiude', items: ['«Contattateci per la disponibilità»', 'Una pagina sola per tutte le camere', 'Foto dei fiori e nessuna del bagno'] },
            after: { title: 'Il sito che riceve prenotazioni', items: ['Date libere e prezzi a un tocco', 'Una pagina per camera, con foto e servizi', 'Piscina, cucina e parcheggio in vista'] },
          },
        },
      ],
    },
    {
      h2: 'Le pagine che servono davvero',
      paragraphs: [
        {
          type: 'table',
          columns: ['Pagina', 'Che cosa ci deve essere'],
          rows: [
            ['Apertura', 'Dove siete, che cosa si fa da voi e il pulsante per vedere le date.'],
            ['Camere o appartamenti', 'Una pagina per ciascuno: posti letto, metri quadri, servizi, foto e prezzo di partenza.'],
            ['Esperienze', 'Cene, degustazioni, corsi: durata, prezzo, giorni e come si prenotano.'],
            ['Dove siamo', 'La strada vera, l’ultimo tratto sterrato, le distanze in minuti dalle città vicine.'],
            ['Domande frequenti', 'Animali, bambini, orario di arrivo, colazione, cancellazione.'],
          ],
        },
        { type: 'invite', title: 'Quali di queste pagine mancano al vostro sito?', text: 'Mandateci l’indirizzo. Lo guardiamo prima di sentirci e vi diciamo da dove partire.' },
        'Se avete ospiti stranieri, le stesse pagine servono almeno in inglese, tradotte da una persona o riviste da chi conosce la lingua.',
      ],
    },
    {
      h2: 'Quali foto mostrare',
      paragraphs: [
        'La prima foto decide se l’ospite resta. Scegliete il posto in cui passerà più tempo, non la facciata. Poi una serie per ogni camera, con il bagno, e almeno una foto con delle persone.',
        { type: 'photo', ...piscina, caption: 'La piscina tra i cipressi fa capire dove si passa la giornata, prima ancora di leggere.' },
        'Le foto vanno alleggerite prima di pubblicarle: un sito lento, sul telefono e in campagna, si chiude prima di aprirsi.',
        {
          type: 'case',
          image: { src: '/progetti/la-mora/desktop-lingue.webp', width: 1440, height: 900, alt: 'L’apertura del sito dell’Agriturismo La Mora con la piscina e il menu delle lingue aperto in alto a destra' },
          title: 'Agriturismo La Mora, Assisi',
          text: 'Quattro lingue, calendario con prezzi e disponibilità, guide su Assisi e un assistente che risponde agli ospiti. Dal lancio di fine settembre al 17 dicembre 2026 il sito ha ricevuto 2.819 clic da Google (dati Google Search Console).',
          label: 'Guardate il progetto',
          href: '/progetti/agriturismo-la-mora',
        },
        { type: 'cta', label: 'Vedete come costruiamo un sito', href: '/servizi/sviluppo-siti-web', cta: 'articolo-siti-agriturismi-servizio' },
      ],
    },
    {
      h2: 'Come farsi trovare accanto ai portali',
      paragraphs: [
        'Sulle ricerche generiche, come «agriturismo Umbria», i portali sono molto forti. Voi potete farvi trovare in tre punti in cui loro sono più deboli.',
        {
          type: 'steps',
          items: [
            ['Il vostro nome', 'Chi vi cerca per nome deve trovare il vostro sito per primo, non la vostra scheda sul portale.'],
            ['La mappa', 'La scheda Google con foto recenti, orari, recensioni e il collegamento al sito.'],
            ['Le ricerche precise', '«Agriturismo con cena vicino ad Assisi» o «agriturismo per cani con piscina»: basta una pagina che parli proprio di quello.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Quanto costa un sito per agriturismo?', a: `Da noi un sito completo parte da ${prices.sito} e il rifacimento di un sito esistente da ${prices.restyling}. La cifra dipende da pagine, lingue e collegamenti: la spieghiamo in [costi e tempi](/costi-e-tempi).` },
    { q: 'Se siamo già sui portali, il sito serve?', a: 'Sì. Molti ospiti vi scoprono sul portale e poi vi cercano per nome. Se trovano un sito con date e prezzi possono prenotare da voi, senza commissione.' },
    { q: 'Possiamo tenere il sistema di prenotazione che usiamo?', a: 'Di solito sì. Se il vostro sistema offre un link o un riquadro da inserire nelle pagine, il sito apre quel calendario e voi continuate a lavorare come prima.' },
  ],
  closing: {
    title: 'Volete più prenotazioni dirette?',
    text: 'Mandateci l’indirizzo del vostro sito. Nella consulenza gratuita vi diciamo dove si perdono le prenotazioni e da che cosa partire.',
  },
};

export default post;
