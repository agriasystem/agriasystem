import { agriaImage } from '@/lib/agria-images';
import { prices } from '@/content/v2/prices';

const telefono = agriaImage('blog/chatbot-cantina-telefono');
const botti = agriaImage('blog/chatbot-cantina-botti');

const post = {
  slug: 'chatbot-cantina-ai-customer-service',
  title: 'Chatbot per cantine: a che cosa può rispondere e quando conviene',
  seoTitle: 'Chatbot per cantine: quando conviene e quanto costa',
  description:
    'A quali domande può rispondere un assistente AI in una cantina, quando deve passare la parola a una persona, che cosa chiede la legge e quanto costa.',
  excerpt: 'Le domande che un assistente AI può gestire da solo, quelle da lasciare a voi, l’obbligo di legge in vigore da agosto e quanto costa.',
  date: '2026-08-01',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: telefono.src,
  imageAlt: telefono.alt,
  imageCredit: telefono.credit,
  tags: ['Assistente AI', 'Chatbot', 'Cantine'],
  keywords: ['chatbot cantina', 'chatbot per cantine', 'assistente AI cantina', 'chatbot e-commerce vino'],
  relatedSlugs: ['degustazioni-cantina-trasformare-visite-vendite', 'siti-web-per-cantine'],
  relatedLinks: [
    { href: '/servizi/chatbot-e-integrazioni-ai', label: 'Servizio: Chatbot e integrazioni AI' },
    { href: '/soluzioni/assistente-ai', label: 'Soluzione: assistente AI per le richieste' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Chatbot e integrazioni AI' },
  answer: {
    text: 'Un chatbot conviene **se ricevete ogni settimana le stesse domande** su orari, visite e spedizioni e spesso rispondete il giorno dopo. Può rispondere da solo a quelle, a ogni ora. Prezzi per ristoranti, reclami e conferme restano a una persona. Dal **2 agosto 2026** il cliente deve sapere che parla con un’AI.',
    label: 'Vedete a che cosa può rispondere',
    href: '#a-che-cosa-puo-rispondere-e-a-che-cosa-no',
  },
  body: [
    {
      h2: 'A che cosa può rispondere, e a che cosa no',
      paragraphs: [
        {
          type: 'table',
          columns: ['Il cliente chiede', 'Chi risponde'],
          rows: [
            ['Orari, strada, parcheggio, bambini e cani', 'L’assistente, subito.'],
            ['Dove spedite, quanto costa, quando arriva', 'L’assistente, con le condizioni che avete approvato.'],
            ['Quale vino con l’arrosto, che cosa regalare', 'L’assistente, scegliendo tra i vini che gli avete descritto.'],
            ['Una degustazione per sabato', 'L’assistente raccoglie giorno e numero di persone. La conferma è vostra.'],
            ['Il listino per un ristorante o un importatore', 'Voi. L’assistente prende nota e vi avvisa.'],
            ['Un pacco arrivato rotto', 'Voi, sempre.'],
          ],
        },
        { type: 'invite', title: 'Quali domande ricevete più spesso?', text: 'Mandatecene cinque. Vi diciamo quali può gestire un assistente e quali conviene lasciare a voi.' },
      ],
    },
    {
      h2: 'Una conversazione di sera',
      paragraphs: [
        'Chi organizza un fine settimana lo fa dopo cena, quando in cantina non c’è nessuno alla scrivania.',
        {
          type: 'scene',
          scene: {
            type: 'chat',
            tone: 'vino',
            channel: 'Sul sito della cantina',
            messages: [
              { me: true, text: 'Buonasera, sabato siamo in quattro. Fate visite in inglese?' },
              { me: false, text: 'Buonasera, sono l’assistente AI della cantina. Sì, il sabato alle 11 e alle 16, anche in inglese. Dura un’ora e mezza.' },
              { me: true, text: 'Alle 16 va bene. Possiamo portare il cane?' },
              { me: false, text: 'Certo, al guinzaglio. Passo la richiesta a chi si occupa delle visite: vi scrive domattina per confermare.' },
            ],
          },
        },
        { type: 'photo', ...botti, caption: 'Chi lavora in cantina non può fermarsi a ogni messaggio. Un assistente tiene il posto finché torna.' },
        {
          type: 'case',
          image: { src: '/progetti/la-mora/desktop-concierge.webp', width: 1440, height: 900, alt: 'L’assistente dell’Agriturismo La Mora aperto in basso a destra, con il messaggio di benvenuto e le domande suggerite' },
          title: 'Agriturismo La Mora, Assisi',
          text: 'Non è una cantina, ma le domande si somigliano: orari, animali, strada, disponibilità. Sul sito un assistente AI risponde agli ospiti direttamente nella pagina.',
          label: 'Guardate il progetto',
          href: '/progetti/agriturismo-la-mora',
        },
        { type: 'cta', label: 'Vedete come funziona un assistente AI', href: '/servizi/chatbot-e-integrazioni-ai/chatbot-ai', cta: 'articolo-chatbot-cantina-servizio' },
      ],
    },
    {
      h2: 'Che cosa chiede la legge',
      paragraphs: [
        'Dal 2 agosto 2026 si applica l’articolo 50 del regolamento europeo sull’intelligenza artificiale. In pratica, chi scrive deve capire subito che sta parlando con un sistema di AI. Basta dirlo nel primo messaggio, come nell’esempio qui sopra. Se l’assistente raccoglie nomi e recapiti, serve anche l’informativa sulla privacy.',
      ],
    },
    {
      h2: 'Come si prepara, in tre passaggi',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Scrivete le venti domande più frequenti', 'Le trovate nelle email e nei messaggi dell’ultimo mese. Accanto mettete la risposta giusta.'],
            ['Decidete dove si ferma', 'Che cosa non deve mai dire, e quando deve chiamare una persona.'],
            ['Provatelo su domande vere', 'Prima di pubblicarlo, e poi ogni volta che cambiano orari, prezzi o annate.'],
          ],
        },
      ],
    },
    {
      h2: 'Quando non conviene',
      paragraphs: [
        'Se ricevete pochi messaggi a settimana, o se il sito non dice ancora orari, prezzi delle visite e zone di spedizione. In quel caso scrivete prima quelle risposte nelle pagine: costa meno e serve anche a chi vi cerca su Google.',
      ],
    },
  ],
  faq: [
    { q: 'Quanto costa un chatbot per una cantina?', a: `Da noi un assistente AI parte da ${prices.assistente}. L’assistenza è compresa per tre mesi, poi parte da ${prices.careAssistente} al mese. I consumi dell’AI sono intestati a voi, senza ricarichi.` },
    { q: 'Può dare una risposta sbagliata?', a: 'Sì, come ogni sistema di questo tipo. Per ridurre il rischio risponde solo con le informazioni che avete approvato, lo si prova su domande vere e passa a una persona quello che non sa.' },
    { q: 'Funziona anche su WhatsApp?', a: 'Sì, con un account WhatsApp Business intestato alla cantina.' },
  ],
  closing: {
    title: 'Quante volte avete risposto alla stessa domanda questa settimana?',
    text: 'Mandateci le domande che ricevete più spesso. Nella consulenza gratuita vi diciamo quali può gestire un assistente e se vi conviene davvero.',
  },
  sources: {
    checked: '2026-12-27',
    items: [
      ['Commissione europea, le regole di trasparenza per i sistemi di AI', 'https://digital-strategy.ec.europa.eu/it/factpages/quick-facts-transparency-rules-ai-systems'],
      ['Milano Finanza, obblighi di trasparenza per i chatbot, luglio 2026', 'https://www.milanofinanza.it/news/ai-act-dal-2-agosto-2026-entrano-in-vigore-gli-obblighi-di-trasparenza-per-i-chatbot-ecco-cosa-202607311152178104'],
    ],
  },
};

export default post;
