import { agriaImage } from '@/lib/agria-images';

// foto della pipeline Unsplash (scripts/images.config.json): URL, alt e credito dal manifest
const image = agriaImage('blog/software-per-cantine');

const post = {
    slug: 'software-per-cantine',
    title: 'Software gestionale per cantine: cosa serve e cosa si può collegare',
    seoTitle: 'Gestionale cantina: cosa serve e cosa collegare',
    description:
      'Produzione, magazzino, vendita diretta ed export: cosa deve gestire una cantina, quali strumenti servono davvero e come farli lavorare insieme.',
    excerpt:
      'Per chi guida una cantina e deve decidere se cambiare gestionale: area per area, cosa richiede uno strumento dedicato e cosa si risolve collegando quello che già usate.',
    date: '2026-08-05',
    updated: '2026-12-27',
    readingMinutes: 11,
    category: 'Cantine',
    sectors: ['cantine'],
    featuredImage: image.src,
    imageAlt: image.alt,
    imageCredit: image.credit,
    tags: ['Software', 'CRM', 'Gestionale', 'Agribusiness'],
    keywords: ['gestionale cantina', 'software cantine', 'software gestione cantina', 'gestionale per cantine'],
    relatedSlugs: ['degustazioni-cantina-trasformare-visite-vendite', 'vendita-internazionale-vino-dtc-export-estero'],
    relatedLinks: [
      { label: 'Servizio: Gestionali e software', href: '/servizi/gestionali-e-software' },
      { label: 'Integrazioni: cosa si collega e cosa no', href: '/integrazioni' },
      { label: 'Quanto costa un gestionale e da cosa dipende', href: '/costi-e-tempi' },
      { label: 'Settore Cantine', href: '/settori/cantine' },
    ],
    midLink: {
      text: 'Collegare vendite, contatti, degustazioni e magazzino senza cambiare ogni strumento è il lavoro che facciamo con le cantine.',
      label: 'Come lavoriamo con le cantine',
      href: '/settori/cantine',
    },
    cta: {
      title: 'Volete mettere in ordine i dati della cantina?',
      text: 'Scriveteci quali strumenti usate oggi e dove si perde più tempo. Vi rispondiamo con una prima analisi: cosa tenere, cosa collegare e cosa, eventualmente, sostituire.',
    },
    body: [
      {
        h2: 'Perché scegliere un gestionale per cantine è più difficile che in altri settori',
        paragraphs: [
          '**In breve.** Per produzione, registri e fatture una cantina ha bisogno di un programma specializzato. Per clienti, degustazioni, listini e vendita online conviene invece partire dagli strumenti che ci sono già e collegarli, oppure costruire solo la parte che manca.',
          'Una cantina non fa un solo mestiere. Trasforma l’uva in vino, lo conserva per mesi o anni, lo imbottiglia in formati e annate diversi, lo vende a privati, ristoranti, enoteche e importatori, e spesso accoglie visitatori in azienda. Ognuna di queste attività ha regole, tempi e persone diverse.',
          'Per questo le esigenze sono frammentate. Chi segue la cantina ragiona per vasche e lotti. Chi segue la vendita ragiona per clienti e ordini. Chi segue l’accoglienza ragiona per date e posti disponibili. Chi segue gli adempimenti ragiona per registri e documenti. Un unico software che faccia bene tutto questo è raro, e quando esiste è spesso pensato per aziende molto più grandi.',
          'Il risultato, nella maggior parte delle cantine, è una combinazione di strumenti scelti in momenti diversi: un programma per il registro di cantina, un foglio di calcolo per le giacenze, un negozio online, un calendario per le degustazioni, una rubrica di contatti sparsa tra telefoni e caselle email. Ognuno funziona. Nessuno parla con gli altri.',
          'La domanda giusta quindi non è quale sia il miglior software per cantine. È **quali aree richiedono davvero uno strumento dedicato e quali si risolvono facendo lavorare insieme ciò che c’è già**.',
        ],
      },
      {
        h2: 'Gestionale nuovo o strumenti collegati: il criterio per decidere',
        paragraphs: [
          'Un gestionale nuovo serve quando un’area non è coperta affatto, oppure quando lo strumento attuale non regge più: dati che non si possono esportare, funzioni che mancano, un fornitore che non aggiorna il prodotto. In questi casi sostituire ha senso.',
          'Collegare serve quando gli strumenti funzionano bene nella loro area, ma il lavoro si perde nei passaggi tra uno e l’altro. È il caso più frequente. L’ordine arriva dal negozio online e qualcuno lo ricopia nel magazzino. La prenotazione di una degustazione arriva per email e qualcuno la segna sul calendario. Il cliente che ha comprato in cantina non compare tra i contatti a cui mandare la newsletter.',
          'Una regola pratica: se il problema è dentro uno strumento, si valuta di cambiarlo. Se il problema è tra gli strumenti, si collegano.',
        ],
      },
      {
        h2: 'Cosa significa collegare, in concreto',
        paragraphs: [
          'Collegare non vuol dire comprare un altro programma. Vuol dire fare in modo che i dati passino da uno strumento all’altro senza che qualcuno li riscriva. In una cantina questo si traduce in tre risultati precisi.',
          '**Un’anagrafica unica.** Lo stesso cliente esiste una volta sola, con il suo storico: cosa ha acquistato in cantina, cosa ha ordinato online, a quale degustazione ha partecipato, se è un ristorante o un privato. Non tre schede diverse in tre posti diversi.',
          '**Giacenze che si aggiornano da sole.** Quando una bottiglia viene venduta online, in cantina o a un ristorante, la disponibilità scende ovunque. Il negozio online non vende un’annata esaurita, e chi prepara un’offerta per un importatore vede numeri reali.',
          '**Un ordine che non si riscrive.** L’ordine nasce una volta e da lì genera ciò che serve: la conferma al cliente, lo scarico di magazzino, i dati per la fatturazione, l’aggiornamento della scheda cliente. Ogni passaggio manuale eliminato è un errore in meno.',
          'È il lavoro di [automazione e integrazione tra gli strumenti che l’azienda già usa](/servizi/chatbot-e-integrazioni-ai): si parte da ciò che c’è, si individuano i passaggi manuali e si sostituiscono con flussi che girano da soli.',
        ],
      },
      {
        h2: 'Produzione e lavorazioni di cantina: qui serve uno strumento dedicato',
        paragraphs: [
          'La parte produttiva è quella dove uno strumento specifico ha più senso. Vendemmia, conferimenti, vasche, travasi, tagli, affinamento, imbottigliamento: ogni operazione cambia la composizione e la posizione del vino, e deve restare tracciata per lotto.',
          'Un software di cantina ben fatto permette di sapere in ogni momento cosa c’è in ogni contenitore, da quali uve proviene, quali lavorazioni ha subito e in quali bottiglie è finito.',
          'Qui un foglio di calcolo mostra presto i suoi limiti: basta un travaso non segnato per perdere la corrispondenza tra vasca e lotto. Se oggi questa parte è gestita a mano o con strumenti generici, è probabilmente l’area in cui un gestionale dedicato ripaga di più.',
          'Il punto da verificare, nella scelta, è cosa esce da questo strumento. L’imbottigliamento genera prodotto finito: se quel dato non arriva al magazzino di vendita, qualcuno dovrà ricopiarlo. Un software di cantina che non permette di esportare o condividere i dati chiude la produzione in una stanza separata dal resto dell’azienda.',
        ],
      },
      {
        h2: 'Magazzino e giacenze per formato e annata',
        paragraphs: [
          'Il magazzino di una cantina non conta semplicemente bottiglie. Conta lo stesso vino in annate diverse, in formati diversi, in confezioni diverse, a volte in più sedi: la cantina, un deposito, un magazzino logistico per le spedizioni.',
          'Il problema tipico non è la mancanza di un programma di magazzino. È che ne esistono diversi. Il negozio online ha le sue giacenze, il gestionale di fatturazione le sue, chi gestisce la vendita in cantina ne tiene un’altra copia. Quando i numeri non coincidono, nessuno sa quale sia quello giusto.',
          'Qui di solito non serve un nuovo gestionale: serve decidere **quale strumento è la fonte unica delle giacenze** e collegare gli altri a quello. Ogni vendita, da qualsiasi canale, scarica dallo stesso punto. Ogni imbottigliamento carica nello stesso punto. È la differenza tra controllare le giacenze e fidarsi delle giacenze.',
        ],
      },
      {
        h2: 'Adempimenti: registri e documenti di accompagnamento',
        paragraphs: [
          'Le cantine hanno obblighi specifici: la tenuta dei registri in forma telematica, i documenti che accompagnano il vino quando viene spostato o venduto, le dichiarazioni periodiche. Sono regole che cambiano nel tempo e che dipendono dal tipo di azienda e di prodotto.',
          'Per questa area serve uno strumento dedicato e aggiornato, scelto insieme a chi segue gli adempimenti dell’azienda: il consulente, lo studio, l’associazione di categoria. Non è una parte da risolvere con collegamenti improvvisati o con strumenti generici.',
          'Quello che si può fare è ridurre la doppia digitazione. Se le lavorazioni sono già registrate nel software di cantina, o se le vendite sono già registrate altrove, conviene verificare con chi segue gli adempimenti quali dati possono passare da uno strumento all’altro senza essere reinseriti. Ogni scelta tecnica in questa area va validata con loro.',
        ],
      },
      {
        h2: 'Vendita diretta in cantina e online',
        paragraphs: [
          'La vendita diretta è spesso divisa in due mondi che non si parlano. In cantina si vende con la cassa o con un gestionale di fatturazione. Online si vende con una piattaforma e-commerce. Gli ordini telefonici o via email finiscono su un quaderno o in un foglio di calcolo.',
          'Non serve un unico programma per tutti i canali. Serve che tutti i canali portino allo stesso posto: lo stesso catalogo, gli stessi prezzi per tipo di cliente, le stesse giacenze, la stessa anagrafica. Un cliente che compra in cantina durante una visita e riordina online un mese dopo deve essere riconosciuto come la stessa persona.',
          'Qui il collegamento risolve quasi sempre più di una sostituzione. La piattaforma online resta, la cassa resta, il gestionale di fatturazione resta. Cambia il fatto che l’ordine, ovunque nasca, entra una volta sola e aggiorna tutto il resto.',
        ],
      },
      {
        h2: 'Degustazioni e visite prenotabili',
        paragraphs: [
          'Molte cantine gestiscono le visite con email, telefonate e un calendario condiviso. Funziona finché i numeri sono piccoli. Quando aumentano, compaiono i problemi: sovrapposizioni, conferme dimenticate, visitatori che non si presentano, nessun seguito dopo la visita.',
          'Uno strumento di prenotazione online, con disponibilità reali e pagamento o caparra al momento della prenotazione, risolve la parte organizzativa. Ma il valore di una degustazione non finisce quando il visitatore esce: chi ha visitato la cantina è il contatto più caldo che l’azienda abbia.',
          'Per questo la prenotazione va collegata al resto. Il visitatore entra nell’anagrafica, gli acquisti fatti in cantina si legano alla sua scheda, e dopo qualche giorno può partire un messaggio con i vini assaggiati e il modo per riordinarli. Come trasformare le visite in vendite ripetute è spiegato nell’articolo su [degustazioni in cantina e vendite](/blog/degustazioni-cantina-trasformare-visite-vendite).',
        ],
      },
      {
        h2: 'Clienti privati, club e ristorazione: il CRM della cantina',
        paragraphs: [
          'Una cantina ha clienti molto diversi tra loro. Il privato che compra qualche bottiglia a Natale. Il socio del club che riceve spedizioni periodiche. Il ristorante che ordina con regolarità e ha un listino dedicato. L’enoteca, il distributore, l’agente.',
          'Un CRM serve a tenere questi rapporti in un posto solo: chi sono, cosa comprano, quando hanno comprato l’ultima volta, a quale listino hanno diritto, chi in azienda li segue. Senza questo, la relazione vive nella memoria di chi vende e nei suoi messaggi personali.',
          'Il CRM ha valore solo se si alimenta da solo. Se ogni contatto va inserito a mano, dopo poche settimane nessuno lo aggiorna più. Collegato alla vendita online, alla cassa della cantina e alle prenotazioni, invece, si riempie con i dati reali: ogni ordine e ogni visita aggiornano la scheda del cliente.',
          'Per il club vale lo stesso principio. Le regole del club, cioè chi riceve cosa, quando e a quale prezzo, devono vivere nello stesso posto dei clienti e delle giacenze. Altrimenti ogni spedizione diventa un lavoro di confronto tra elenchi.',
        ],
      },
      {
        h2: 'Export: listini in valuta, schede in inglese, importatori',
        paragraphs: [
          'L’export aggiunge complessità a ogni area: listini in valute diverse, condizioni diverse per importatore, schede tecniche e materiali in inglese o in altre lingue, campionature, documenti di spedizione, a volte vendita diretta a privati all’estero con regole proprie.',
          'Anche qui il problema raramente è la mancanza di uno strumento. È che le informazioni sono sparse: il listino per l’importatore sta in un file, le schede tecniche in un altro, le giacenze disponibili per l’estero non si sanno con certezza. Preparare un’offerta richiede di mettere insieme pezzi da posti diversi.',
          'Collegare significa che listini, schede prodotto e disponibilità derivano dalla stessa fonte. La scheda in inglese si aggiorna quando si aggiorna quella in italiano. Il listino in valuta parte dal listino base. La disponibilità per un importatore è quella reale. Per chi valuta anche la vendita diretta all’estero, gli aspetti operativi sono trattati nell’articolo su [vendita internazionale del vino](/blog/vendita-internazionale-vino-dtc-export-estero); per quelli fiscali, il riferimento resta chi segue la contabilità dell’azienda.',
        ],
      },
      {
        h2: 'Domande da farsi prima di scegliere un software gestionale per la cantina',
        paragraphs: [
          '**Dove si perde più tempo oggi?** Non in generale: in quale attività, ogni settimana, qualcuno ricopia dati da un posto all’altro.',
          '**Quale strumento è la fonte delle giacenze?** Se la risposta è più di uno, il problema principale è già individuato.',
          '**Quante anagrafiche clienti esistono?** Contate i posti in cui un cliente può essere registrato: negozio online, fatturazione, prenotazioni, rubriche personali.',
          '**I dati sono esportabili?** Per ogni strumento che usate e per ogni strumento che valutate: potete estrarre clienti, ordini e prodotti in un formato leggibile, senza chiedere il permesso al fornitore?',
          '**Lo strumento si può collegare?** Chiedete se espone i dati ad altri sistemi e in che modo. Uno strumento chiuso diventa un’isola.',
          '**Chi lo userà davvero?** Un software che la persona in cantina o in accoglienza trova scomodo verrà aggirato con un foglio di carta.',
          '**Cosa succede se cambiate idea?** Chiedete come si esce, non solo come si entra.',
        ],
      },
      {
        h2: 'Un percorso per fasi: partire dall’area che fa perdere più tempo',
        paragraphs: [
          'Mettere in ordine i dati di una cantina non si fa in un colpo solo. Si fa per fasi, e ogni fase deve produrre un risultato utilizzabile prima di passare alla successiva.',
          '**Prima fase: la mappa.** Si elencano gli strumenti in uso, chi li usa, quali dati contengono e dove i dati vengono ricopiati a mano. Spesso basta questo per vedere dove sta il problema principale.',
          '**Seconda fase: l’area più costosa.** Si parte da lì. Per alcune cantine è il magazzino disallineato tra canali, per altre sono le prenotazioni gestite a mano, per altre ancora è l’anagrafica clienti dispersa. Si risolve quella, e solo quella.',
          '**Terza fase: le colonne portanti.** Una volta sistemata la prima area, si stabiliscono la fonte unica delle giacenze e l’anagrafica unica dei clienti. Sono i due dati su cui si appoggia tutto il resto.',
          '**Quarta fase: i canali.** Si collegano uno alla volta vendita online, cassa, prenotazioni, club, export. Ogni collegamento elimina un passaggio manuale ed è verificabile da subito.',
          'Solo a questo punto, se un’area resta scoperta o uno strumento non regge, si valuta di sostituirlo.',
        ],
      },
      {
        h2: 'Domande frequenti sul gestionale per cantine',
        paragraphs: [
          '**Esiste un unico software che gestisca tutta la cantina?** Esistono prodotti che coprono molte aree, ma difficilmente le coprono tutte bene. Nella maggior parte dei casi conviene uno strumento dedicato per produzione e adempimenti, e strumenti collegati per vendita, clienti e degustazioni.',
          '**Serve cambiare il software di cantina per collegare le vendite?** Non necessariamente. Se il software attuale permette di esportare o condividere i dati, si può collegare. Se non lo permette, è un buon motivo per valutarne la sostituzione.',
          '**Un foglio di calcolo può bastare per il magazzino?** Per una cantina molto piccola con un solo canale di vendita, a volte sì. Quando i canali diventano più di uno, il foglio di calcolo smette di essere affidabile perché nessuno lo aggiorna in tempo reale.',
          '**I dati restano dell’azienda?** Devono restarlo. Chiedetelo esplicitamente a ogni fornitore e verificate che clienti, ordini e prodotti si possano esportare in qualsiasi momento.',
          '**Da quale area conviene iniziare?** Da quella in cui oggi si ricopiano più dati a mano. È quella che restituisce più tempo al team, ed è quella in cui il risultato si vede prima.',
        ],
      },
      {
        h2: 'Da dove partire',
        paragraphs: [
          'Prendete un foglio e scrivete, per una settimana, ogni volta che qualcuno in azienda ricopia un dato da uno strumento a un altro: un ordine, un contatto, una giacenza, una prenotazione. Alla fine della settimana saprete da quale area partire.',
          'Se volete un secondo sguardo su quella mappa, [scriveteci](/contatti): vi diciamo cosa tenere, cosa collegare e cosa, se serve, sostituire. Qui trovate [come lavoriamo con le cantine](/settori/cantine).',
        ],
      },
    ],
};

export default post;
