import { agriaImage } from '@/lib/agria-images';

// foto Unsplash con autore e collegamento: content/agria/image-credits.json
const tavola = agriaImage('blog/ecommerce-per-frantoi-tavola');
const raccolta = agriaImage('blog/ecommerce-per-frantoi-raccolta');

const post = {
    slug: 'ecommerce-per-frantoi',
    title: 'Vendere olio online: dove farlo, come e che cosa serve',
    seoTitle: 'Vendere olio online: dove, come e che cosa serve',
    description:
      'Dove vendere olio extravergine, quali canali convengono e che cosa serve prima di partire: partita IVA, comunicazione al Comune, etichetta e spedizioni.',
    excerpt:
      'Dove vendere l’olio extravergine, che cosa serve prima di aprire un negozio online e come gestire formati, spedizioni, ristoranti e olio nuovo.',
    date: '2026-08-05',
    updated: '2026-12-27',
    readingMinutes: 10,
    category: 'Frantoi',
    sectors: ['frantoi'],
    featuredImage: '/images/blog/ecommerce-per-frantoi.jpg',
    imageAlt: 'Olive su un cucchiaio da cui cola un filo d’olio',
    tags: ['E-commerce', 'Olio', 'Frantoi'],
    keywords: ['vendere olio online', 'vendere olio extravergine di oliva', 'vendere olio di oliva', 'e-commerce olio'],
    relatedSlugs: ['ecommerce-vino-margini-vendita-diretta', 'seo-locale-agroalimentare-google-maps'],
    relatedLinks: [
      { href: '/servizi/sviluppo-ecommerce', label: 'Servizio: Sviluppo e-commerce' },
      { href: '/costi-e-tempi', label: 'Quanto costa un e-commerce e da cosa dipende' },
      { href: '/settori/frantoi', label: 'Settore Frantoi' },
    ],
    form: { sector: 'Frantoio / Olivicolo', goal: 'Sviluppo e-commerce' },
    answer: {
      text: 'Per vendere olio online servono di norma una **partita IVA**, la **comunicazione al Comune**, recipienti chiusi fino a **5 litri** e un’etichetta in regola. Potete vendere dal vostro e-commerce, sui marketplace o ai ristoranti. Il negozio proprio costa più lavoro all’inizio, ma il cliente resta vostro e non pagate commissioni a un marketplace.',
      label: 'Confrontate i canali',
      href: '#dove-vendere-olio-extravergine-quattro-canali-a-confronto',
    },
    faq: [
      { q: 'Si può vendere olio senza partita IVA?', a: 'Di norma no, se l’olio viene dai propri terreni ed è destinato alla vendita. Per i piccoli produttori c’è però il regime di esonero, che fino a 7.000 euro l’anno riduce gli adempimenti al minimo. Un commercialista vi dice in poco tempo se fa al caso vostro.' },
      { q: 'Quale piattaforma serve per vendere olio?', a: 'Una che calcoli la spedizione in base al peso, gestisca formati e lotti e permetta un listino riservato ai ristoranti. Noi costruiamo i negozi su Shopify, con l’account intestato all’azienda. Se avete un solo olio può bastare un [e-commerce monopagina](/servizi/sviluppo-ecommerce/ecommerce-monopagina).' },
      { q: 'Serve una piattaforma e-commerce diversa per privati e ristorazione?', a: 'No. Lo stesso negozio può gestire listini separati, accesso riservato ai clienti professionali e condizioni differenziate tra privati e clienti professionali. Due siti separati significano due cataloghi e due magazzini da tenere allineati.' },
      { q: 'Conviene vendere anche sui marketplace?', a: 'Possono dare visibilità e portare clienti nuovi, ma restano un canale complementare. Sul proprio e-commerce non si pagano commissioni al marketplace sul venduto e i dati dei clienti restano vostri.' },
      { q: 'Come si evita che le spedizioni mangino il margine?', a: 'Calcolando il costo per peso e formato, fissando una soglia per la spedizione gratuita coerente con i prezzi e proponendo confezioni multiple che rendono conveniente un ordine più grande.' },
      { q: 'Si possono vendere online i preordini dell’olio nuovo?', a: 'Sì, a patto di indicare chiaramente la data prevista di spedizione, le condizioni di pagamento e cosa succede se la campagna va diversamente dal previsto.' },
      { q: 'Quanto tempo serve per vedere risultati?', a: 'Dipende da quanti clienti avete già e da come promuovete il sito. Chi ha una clientela in frantoio può portarla online in fretta; il posizionamento sui motori di ricerca richiede mesi di lavoro costante.' },
    ],
    closing: {
      title: 'Volete vendere il vostro olio online?',
      text: 'Diteci come vendete oggi, a chi e in quali formati. Nella consulenza gratuita vediamo che cosa conviene mettere online per primo e che cosa può aspettare.',
    },
    sources: {
      checked: '2026-12-27',
      items: [
        ['Regolamento europeo 2022/2104, etichettatura e commercializzazione dell’olio', 'https://eur-lex.europa.eu/eli/reg_del/2022/2104/oj'],
      ],
    },
    midLink: {
      text: 'Listini distinti, preordini dell’olio nuovo e lotti che si esauriscono: sono i punti da cui partiamo quando lavoriamo con un frantoio.',
      label: 'Come lavoriamo con i frantoi',
      href: '/settori/frantoi',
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
          { type: 'cta', label: 'Vedete come costruiamo un e-commerce per l’olio', href: '/servizi/sviluppo-ecommerce', cta: 'articolo-ecommerce-per-frantoi-servizio' },
        ],
      },
      {
        h2: 'Cosa cambia quando a vendere olio online è un frantoio',
        paragraphs: [
          'Un e-commerce qualsiasi vende prodotti sempre disponibili, con un prezzo unico e spedizioni standard. Un frantoio no. L’olio è pesante, spesso in vetro, si produce una volta l’anno e si esaurisce. Lo comprano privati che vogliono una bottiglia e ristoranti che vogliono latte di grande formato, con fattura e condizioni proprie.',
          'Per questo un negozio online preso così com’è, con un catalogo e un carrello, di solito non basta. Funziona per la prima vendita, poi si inceppa: sulle spedizioni che costano più del previsto, sui clienti professionali che scrivono per email, sull’olio nuovo che nessuno sa quando arriverà.',
          'Chi cerca olio extravergine di qualità online non sceglie solo sul prezzo. Guarda la varietà, la zona, la data di raccolta, le certificazioni. **Se il sito mostra solo la bottiglia e il prezzo, il prezzo diventa l’unico criterio**, e un olio che costa di più diventa difficile da giustificare.',
        ],
      },
      {
        h2: 'Cosa serve per vendere olio online, prima ancora del sito',
        paragraphs: [
          'Prima di pensare alla piattaforma conviene mettere in ordine cinque punti. Valgono per il frantoio e per chi produce olio dai propri oliveti.',
          '**Partita IVA.** Chi vende l’olio dei propri terreni svolge di norma un’attività rilevante ai fini IVA, anche quando ha un altro lavoro. Sotto i 7.000 euro di volume d’affari l’anno esiste un regime di esonero che toglie quasi tutti gli adempimenti, ma la partita IVA serve comunque.',
          '**Comunicazione al Comune.** La vendita diretta dei prodotti agricoli, anche online, è regolata dal decreto legislativo 228 del 2001. Si può iniziare quando si invia la comunicazione al Comune in cui ha sede l’azienda, e i prodotti devono venire in prevalenza dalla propria produzione.',
          '**Recipienti.** Al consumatore finale l’olio si vende in recipienti chiusi fino a 5 litri, con una chiusura che non si può ripristinare dopo la prima apertura. La vendita sfusa è vietata, compresa quella alla spina. Per ristoranti e mense sono ammessi formati fino a 25 litri.',
          '**Etichetta.** L’olio ha regole proprie, fissate a livello europeo dal [regolamento 2022/2104](https://eur-lex.europa.eu/eli/reg_del/2022/2104/oj): categoria, origine e indicazioni di conservazione vanno scritte in un certo modo. Conviene farla controllare prima di stamparne mille.',
          '**Registro telematico.** Verificate se siete tenuti a registrare produzione e movimenti sul SIAN. Le regole sono in aggiornamento e prevedono esoneri per chi produce poco.',
          'Sono indicazioni per orientarsi, aggiornate a dicembre 2026. **Prima di partire controllatele con il commercialista o con la vostra associazione agricola**, perché dipendono dalla situazione di ogni azienda.',
        ],
      },
      {
        h2: 'Formati, peso e spedizioni: i problemi specifici dell’olio',
        paragraphs: [
          'Il formato decide molto più della grafica. La bottiglia in vetro è il formato del regalo e della tavola, ma è fragile e pesante. La latta protegge dalla luce, regge meglio il trasporto ed è il formato di chi consuma molto olio in casa. Il bag-in-box protegge bene l’olio e conviene a chi ne consuma molto, purché per i privati resti entro i 5 litri e sigillato. Offrire più formati significa servire clienti diversi con lo stesso olio.',
          'Il vetro richiede imballaggi pensati per resistere agli urti: separatori, scatole rigide, protezioni per il tappo. Una bottiglia rotta non è solo un rimborso. È olio sul resto del pacco, un cliente scontento e un’altra spedizione da pagare. Conviene decidere gli imballaggi prima di aprire il negozio, non dopo i primi reclami.',
          'Il peso incide sul costo della spedizione più di qualsiasi altra voce. Su un ordine piccolo la spedizione può pesare in proporzione quanto il prodotto. Per questo servono regole chiare: soglia per la spedizione gratuita, costi che salgono con il peso e non a forfait, confezioni multiple che rendono conveniente ordinare di più. **Il prezzo al cliente va calcolato tenendo conto della spedizione, non aggiunto dopo.**',
          'Poi c’è la conservazione. L’olio teme luce, calore e aria. Un pacco che resta ore in un furgone d’estate non fa bene al prodotto. Si può scegliere di limitare le spedizioni nei periodi più caldi, preferire formati che proteggono dalla luce e scrivere nella pagina come conservare l’olio una volta arrivato. È un’informazione utile, e dice al cliente che l’olio è trattato con cura.',
          'Le spedizioni all’estero sono possibili e l’olio italiano ha domanda anche fuori dai confini. Dentro l’Unione europea la vendita è più semplice; fuori, le regole doganali e i costi cambiano da paese a paese. Meglio aprire un mercato alla volta, con costi e tempi verificati, che attivare tutto il mondo e scoprire i problemi sugli ordini.',
        ],
      },
      {
        h2: 'Vendere olio extravergine di oliva ai privati: provenienza e scheda prodotto',
        paragraphs: [
          'La scheda prodotto sostituisce la conversazione che avverrebbe in frantoio. Deve dire da quali varietà nasce l’olio, dove sono gli oliveti, quando è stata fatta la raccolta, come e quanto tempo dopo sono state molite le olive. Se ci sono certificazioni, DOP, IGP o biologico, vanno indicate con chiarezza.',
          { type: 'photo', ...tavola },
          'Le analisi di laboratorio sono un argomento concreto. Chi le fa può pubblicarle per lotto, così come sono, senza trasformarle in slogan. Un cliente attento le legge; gli altri vedono che ci sono. Lo stesso vale per la tracciabilità: un codice sull’etichetta che porta alla pagina del lotto, con data di raccolta e di molitura, rende verificabile quello che il sito racconta.',
          'Serve anche un suggerimento d’uso concreto: con quali piatti si abbina, a crudo o in cottura, cosa distingue un olio dall’altro dello stesso frantoio. Chi compra un olio di fascia alta spesso non sa ancora come valorizzarlo. Due righe pratiche giustificano il prezzo più di un elenco di aggettivi.',
          'Il racconto della provenienza funziona quando è preciso. Il nome della contrada, la varietà, il giorno in cui avete iniziato a raccogliere, la foto della gramola in funzione. Niente formule generiche: ogni frantoio dice di fare olio buono, pochi mostrano come.',
        ],
      },
      {
        h2: 'Vendere olio di oliva a ristoranti e negozi: un canale diverso',
        paragraphs: [
          'Ristoranti, gastronomie e negozi comprano olio in modo diverso dai privati. Vogliono formati grandi, prezzi dedicati, quantità minime chiare, la fattura intestata correttamente e condizioni commerciali diverse da quelle riservate al pubblico. Se tutto questo passa da telefono ed email, ogni ordine richiede tempo e gli errori si ripetono.',
          'La soluzione è un’area riservata nello stesso e-commerce. Il cliente professionale accede con le sue credenziali, dopo che avete approvato la richiesta, e vede il suo listino: prezzi diversi, formati che al pubblico non mostrate, minimi d’ordine per prodotto o per ordine. Anche le condizioni di vendita, dalle modalità di pagamento ai tempi di consegna, possono essere diverse da quelle dei privati e si concordano cliente per cliente.',
          '**I listini devono restare separati**: il privato non deve vedere i prezzi riservati alla ristorazione, e il ristorante non deve pagare il prezzo al pubblico. I dati per la fatturazione, partita IVA e codice destinatario, vanno raccolti al momento della registrazione, non chiesti a ogni ordine. Per chi ha già un gestionale, gli ordini e le anagrafiche possono passare in automatico senza essere ricopiati a mano.',
          'Questo canale spesso vale più di quello ai privati, per volumi e continuità. Costruirlo bene è la parte del progetto che più cambia il modo di lavorare del frantoio. È il tipo di lavoro che facciamo con il [servizio e-commerce](/servizi/sviluppo-ecommerce): listini, accessi e condizioni pensati per chi vende davvero su più canali.',
        ],
      },
      {
        h2: 'Campagna olearia, olio nuovo e preordini',
        paragraphs: [
          'L’olio si produce in una stagione e si vende tutto l’anno, finché dura. Il negozio online deve seguire questo ritmo. Prima della raccolta si possono aprire i preordini dell’olio nuovo: il cliente prenota, sa quando riceverà l’olio, e voi sapete in anticipo quanto avete già venduto.',
          { type: 'photo', ...raccolta },
          'Il preordine richiede alcune decisioni. Se incassare subito o alla spedizione. Quante bottiglie mettere in prenotazione, tenendo conto che la resa della campagna non è nota in anticipo. Cosa comunicare se la raccolta slitta. Tutto va scritto nella pagina, in modo chiaro, prima che qualcuno paghi.',
          'Poi c’è la disponibilità limitata. Un olio monovarietale o una selezione di pochi lotti finisce. Il sito deve mostrare le giacenze reali, togliere dalla vendita ciò che è esaurito e permettere di lasciare un contatto per essere avvisati alla prossima campagna. Un prodotto esaurito, gestito bene, raccoglie clienti per l’anno dopo.',
          'Gestire i lotti significa anche sapere quale olio è partito con quale ordine. Se l’annata cambia, cambiano analisi, descrizione e a volte prezzo. **Ogni lotto dovrebbe avere la sua scheda**, non una pagina unica aggiornata a mano quando qualcuno se ne ricorda.',
        ],
      },
      {
        h2: 'Assortimenti, abbonamenti e riacquisto',
        paragraphs: [
          'Il margine migliore raramente sta nella bottiglia singola. Un assortimento di varietà da provare insieme, o una confezione regalo, alza il valore dell’ordine più facilmente di uno sconto, perché risponde a un bisogno diverso: scoprire, regalare. Distribuisce anche il costo della spedizione su più prodotti.',
          'L’olio si consuma con regolarità e finisce in tempi prevedibili. Un abbonamento con consegna periodica trasforma un acquisto isolato in un rapporto che continua. Non serve attivarlo subito: ha senso quando c’è già una base di clienti che riordina.',
          'Anche senza abbonamento, il dopo-vendita conta. Un messaggio quando la latta sta probabilmente per finire, l’avviso dell’apertura dei preordini, la comunicazione dell’olio nuovo in arrivo. Senza questi promemoria, un cliente soddisfatto ricompra altrove per semplice comodità.',
        ],
      },
      {
        h2: 'Da dove partire',
        paragraphs: [
          'Non serve costruire tutto insieme. **Il primo passo è scrivere su un foglio a chi vendete oggi, in quali formati e a quali prezzi**, separando privati e clienti professionali. Da lì si capisce se il primo lavoro è il catalogo per i privati, l’area riservata per la ristorazione o i preordini per la prossima campagna.',
          'Se volete un confronto su questo punto, trovate come lavoriamo nella pagina dedicata ai [frantoi](/settori/frantoi), oppure potete [scriverci](/contatti) direttamente.',
        ],
      },
    ],
};

export default post;
