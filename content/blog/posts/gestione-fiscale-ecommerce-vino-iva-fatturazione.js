// Fisco: fonti lette il 27/12/2026. Prima di ogni revisione ricontrollare soglia
// OSS, aliquota IVA, accisa e licenza fiscale (D.Lgs. 43/2025).
import { agriaImage } from '@/lib/agria-images';

const bottiglie = agriaImage('blog/gestione-fiscale-vino-bottiglie');

const post = {
  slug: 'gestione-fiscale-ecommerce-vino-iva-fatturazione',
  title: 'Vendere vino online: IVA, accise e fatture, che cosa sapere prima di partire',
  seoTitle: 'Vendere vino online: IVA, accise e fatturazione',
  description:
    'IVA sul vino in bottiglia, accise in Italia e nell’Unione europea, soglia dei 10.000 euro, fatture e documenti: le regole di dicembre 2026 in una tabella.',
  excerpt: 'Quale IVA si applica, quando si paga l’accisa, che cosa cambia vendendo all’estero e quali dati chiedere al cliente quando ordina.',
  date: '2026-08-04',
  updated: '2026-12-27',
  readingMinutes: 4,
  category: 'Cantine',
  sectors: ['cantine'],
  featuredImage: '/images/blog/gestione-fiscale-ecommerce-vino-iva-fatturazione.jpg',
  imageAlt: 'Fatture e documenti fiscali su una scrivania accanto a un laptop',
  tags: ['E-commerce', 'Fisco', 'Cantine'],
  keywords: ['iva vino in bottiglia', 'fatturazione vendita vino online', 'adempimenti e-commerce vino', 'accise vino e-commerce'],
  relatedSlugs: ['vendita-internazionale-vino-dtc-export-estero', 'ecommerce-vino-margini-vendita-diretta'],
  relatedLinks: [
    { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
    { href: '/costi-e-tempi', label: 'Quanto costa un e-commerce e da che cosa dipende' },
    { href: '/settori/cantine', label: 'Settore Cantine' },
  ],
  form: { sector: 'Cantina / Vitivinicolo', goal: 'Sviluppo e-commerce' },
  answer: {
    text: 'Sul vino in bottiglia venduto a privati in Italia si applica l’**IVA al 22%** e l’**accisa è a zero**. Se spedite a privati in altri Paesi dell’Unione, l’accisa si paga nel Paese del cliente e oltre **10.000 € l’anno** si applica anche la sua IVA, che potete dichiarare dall’Italia.',
    label: 'Guardate la tabella per Paese',
    href: '#iva-e-accise-sul-vino-che-cosa-si-applica',
  },
  notice: ['**Regole in vigore a dicembre 2026.** Questo articolo vi aiuta a preparare le domande giuste e non sostituisce il commercialista o il consulente doganale.'],
  body: [
    {
      h2: 'IVA e accise sul vino: che cosa si applica',
      paragraphs: [
        {
          type: 'table',
          caption: 'La soglia di 10.000 € è una sola per tutte le vendite a privati negli altri Paesi dell’Unione, sommate tra loro e al netto dell’IVA.',
          columns: ['A chi vendete', 'IVA', 'Accisa'],
          rows: [
            ['Privati in Italia', '22%, già compresa nel prezzo che mostrate.', 'Aliquota zero.'],
            ['Privati nell’Unione europea, fino a 10.000 € l’anno', 'Potete applicare quella italiana.', 'Si paga nel Paese del cliente, dove è prevista.'],
            ['Privati nell’Unione europea, oltre 10.000 € l’anno', 'Quella del Paese del cliente. Con lo sportello OSS la dichiarate in Italia ogni tre mesi.', 'Si paga nel Paese del cliente, dove è prevista.'],
            ['Privati fuori dall’Unione', 'Di norma l’esportazione è senza IVA italiana.', 'Valgono dazi, imposte e regole del Paese di arrivo.'],
          ],
        },
        'Per pagare l’accisa in un altro Paese serve di norma un rappresentante fiscale sul posto. Molte cantine piccole si affidano a spedizionieri specializzati, che si occupano anche di quella parte.',
      ],
    },
    {
      h2: 'Che cosa serve per vendere vino online in Italia',
      paragraphs: [
        '**La comunicazione al Comune.** L’avvio dell’attività si comunica allo Sportello unico, il SUAP. Dal 1° gennaio 2026 chi vende alcolici solo in Italia non deve più chiedere la licenza fiscale alle Dogane.',
        '**Il prezzo finale.** Al privato si mostra il prezzo con l’IVA, e la spesa di spedizione deve comparire prima del pagamento.',
        '**Le informazioni dell’etichetta.** Quelle obbligatorie vanno rese disponibili prima dell’acquisto, quindi nella scheda del vino.',
        '**La maggiore età.** Vendere alcolici ai minori è vietato. Il sito lo ricorda e chiede conferma, e conviene scegliere un corriere che controlli alla consegna.',
        { type: 'photo', ...bottiglie, caption: 'Ogni vino in vendita ha bisogno della sua scheda, con le stesse informazioni dell’etichetta.' },
      ],
    },
    {
      h2: 'Fatture: i dati da chiedere quando il cliente ordina',
      paragraphs: [
        'Come registrare le vendite ai privati lo decide il commercialista. Il sito deve raccogliere i dati giusti al primo colpo, con una casella «Mi serve la fattura» che apre solo i campi necessari.',
        {
          type: 'table',
          columns: ['Chi compra', 'Che cosa chiedere'],
          rows: [
            ['Privato', 'Nome, indirizzo di fatturazione e codice fiscale.'],
            ['Azienda, ristorante, enoteca', 'Ragione sociale, partita IVA e codice destinatario o PEC.'],
          ],
        },
        { type: 'invite', title: 'Quanto tempo perdete a ricopiare ordini e fatture?', text: 'Diteci quali programmi usate. Vediamo insieme che cosa può passare dal negozio alla contabilità senza riscriverlo.' },
        { type: 'cta', label: 'Vedete come costruiamo un negozio per il vino', href: '/servizi/sviluppo-ecommerce', cta: 'articolo-fisco-vino-servizio' },
      ],
    },
    {
      h2: 'Che cosa deve fare il negozio online',
      paragraphs: [
        {
          type: 'steps',
          items: [
            ['Vendere solo dove siete pronti', 'Si parte dall’Italia e i Paesi si aprono uno alla volta. Un negozio aperto a tutto il mondo raccoglie ordini che non potete spedire.'],
            ['Applicare l’imposta giusta', 'Il prezzo o l’IVA cambiano in base al Paese di consegna, secondo quello che avete deciso con il commercialista.'],
            ['Preparare il riepilogo', 'Ogni ordine registra Paese, imponibile e imposta. A fine periodo il commercialista riceve un file già pronto.'],
          ],
        },
      ],
    },
  ],
  faq: [
    { q: 'Quale IVA si applica al vino in bottiglia?', a: 'In Italia il 22%. Negli altri Paesi dell’Unione l’aliquota cambia: per esempio 19% in Germania e 20% in Francia.' },
    { q: 'Serve la fattura per ogni ordine di un privato?', a: 'Il cliente può chiederla e il sito deve renderlo semplice. Come registrare gli ordini senza fattura lo stabilisce il vostro commercialista, in base al vostro regime.' },
    { q: 'Si può spedire vino a un privato in Germania o in Francia?', a: 'Sì, ma l’accisa si paga nel Paese del cliente, dove è prevista, e i documenti sono diversi da quelli di una spedizione in Italia. Verificate prima con il consulente o con uno spedizioniere specializzato.' },
  ],
  closing: {
    title: 'Volete vendere vino online senza ricopiare ordini e documenti?',
    text: 'Diteci in quali Paesi volete vendere e come lavorate oggi. Nella consulenza gratuita vediamo che cosa deve fare il sito e che cosa va chiarito prima con il commercialista.',
  },
  sources: {
    checked: '2026-12-27',
    items: [
      ['WineNews, vendita a distanza di vino ai privati nell’Unione europea, marzo 2026', 'https://winenews.it/it/la-vendita-diretta-a-distanza-di-vino-ai-privati-in-ue-ha-margini-del-70-allo-scaffale-il-30_584287/'],
      ['Fisco e Tasse, come si calcola la soglia OSS dei 10.000 euro', 'https://www.fiscoetasse.com/domande-e-risposte/12235-regime-oss-come-va-calcolata-la-soglia-dei-10000-eur-di-venduto.html'],
      ['Regione Friuli Venezia Giulia, SUAP: vendita di alcolici dal 2026', 'https://suap.regione.fvg.it/portale/cms/it/apertura-modifica/Vendita-di-alcolici/?md=257142&ambito=SUAP'],
      ['Laboratorio chimico della Camera di commercio di Torino, informazioni nella vendita a distanza', 'https://www.lab-to.camcom.it/media/events/attachment/Giovannini_Luca_08112021.pdf'],
    ],
  },
};

export default post;
