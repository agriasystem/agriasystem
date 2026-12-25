// =====================================================================
//  SOLUZIONI v2 — le sei pagine soluzione (riscrittura del 25/12/2026,
//  Lotto 3). Si parte dall'obiettivo: risposta, problema economico, passi,
//  vantaggi, esempio, FAQ. Limiti e inclusioni dal catalogo v1.1.
//
//  @typedef {Object} Solution
//  @property {string} slug        indirizzo: /soluzioni/<slug>
//  @property {string} key         identificatore breve (id CTA: soluzione-<key>-hero)
//  @property {string} title       titolo della soluzione (megamenu)
//  @property {string} crumb       nome breve nelle briciole di pane
//  @property {string} line        riga del megamenu
//  @property {string} icon
//  @property {string} updated
//  @property {{sector?:string, goal?:string}} form   valori già scelti nel modulo
//  @property {{title:string, description:string}} meta
//  @property {{h1:string, sub:string}} hero
//  @property {{title:string[], text:string}} economics   il problema economico
//  @property {{label:string, href:string}} [heroLink]   secondo pulsante; senza, WhatsApp
//  @property {{q:string, a:string}} answer   risposta diretta, 40–60 parole
//  @property {{title:string, text:string, service:string}[]} steps   service: slug del servizio
//  @property {string[]} benefits   vantaggi operativi
//  @property {string} serviceType  nodo Service dei dati strutturati
//  @property {{text:string, links:string[]}} sectors   links: slug dei settori
//  @property {{real:boolean, text:string, link?:{label:string, href:string, external?:boolean}}} example
//  @property {{q:string, a:string}[]} faq
// =====================================================================

import { AI, SOFTWARE } from './terms.js';
import { LA_MORA_CONCIERGE } from './services.js';

export const common = {
  label: 'SOLUZIONE',
  crumb: { name: 'Soluzioni', path: '/servizi#soluzioni' },
  problemLabel: 'IL PROBLEMA ECONOMICO',
  stepsTitle: 'Come funziona la soluzione',
  benefitsTitle: 'Che cosa cambia per la vostra azienda',
  sectorsTitle: 'Per quali settori è pensata',
  exampleReal: 'UN CASO REALE',
  exampleFlow: 'UN ESEMPIO DI COME FUNZIONA',
};

/** @type {Solution[]} */
export const solutions = [
  {
    slug: 'prenotazioni-dirette',
    key: 'prenotazioni',
    title: 'Aumentare le prenotazioni dirette',
    crumb: 'Prenotazioni dirette',
    line: 'Un sito che fa prenotare da voi chi vi ha già trovato.',
    icon: 'calendar',
    updated: '2026-12-25',
    form: { sector: 'Hospitality', goal: 'Sviluppo siti web' },
    serviceType: 'Soluzione per le prenotazioni dirette di strutture ricettive',
    meta: {
      title: 'Aumentare le prenotazioni dirette di hotel e agriturismi | Agria System',
      description:
        'Come far prenotare dal sito chi vi ha già trovato, con pagine in più lingue, un assistente AI e un link o un widget verso il vostro booking engine.',
    },
    hero: {
      h1: 'Come aumentare le prenotazioni dirette e pagare meno commissioni ai portali',
      sub: 'Il sito risponde alle domande dell\'ospite e lo porta al sistema di prenotazione che usate già, così chi vi conosce non ha più bisogno di tornare sul portale.',
    },
    answer: {
      q: 'Come si aumentano le prenotazioni dirette?',
      a: 'Bisogna rendere semplice prenotare dal proprio sito quanto lo è su un portale. Servono pagine veloci nelle lingue degli ospiti, risposte immediate alle domande e un pulsante che apra il calendario della struttura. Agria System costruisce questo percorso e lo collega al vostro booking engine con un link o un widget.',
    },
    economics: {
      title: ['Un ospite che vi conosce già', 'può costarvi ancora una commissione'],
      text: 'Le commissioni dei portali vanno in genere dal 15% al 25% per prenotazione, secondo la guida alle prenotazioni dirette di SiteMinder aggiornata a giugno 2026. Le pagate anche quando l\'ospite vi ha cercato per nome, se sul vostro sito non ha trovato come prenotare.',
    },
    steps: [
      { title: 'L\'ospite trova il vostro sito', text: 'Le pagine sono scritte nelle sue lingue e contengono dati che Google e gli assistenti AI possono leggere.', service: 'seo-geo-aeo' },
      { title: 'Riceve subito una risposta', text: 'Un assistente AI risponde sul sito o su WhatsApp alle domande che precedono la prenotazione.', service: 'chatbot-e-integrazioni-ai' },
      { title: 'Apre il vostro calendario', text: 'Un link o un widget lo porta al booking engine, dove vede prezzi e disponibilità e conferma.', service: 'sviluppo-siti-web' },
      { title: 'Voi gestite tutto come oggi', text: 'La prenotazione arriva nel vostro sistema, e il channel manager continua a lavorare senza modifiche.', service: 'sviluppo-siti-web' },
    ],
    benefits: [
      'Chi prenota dal vostro sito non genera commissioni ai portali.',
      'I contatti degli ospiti diretti restano alla struttura.',
      'Le domande ricorrenti ricevono risposta anche di notte.',
      'Non cambiate booking engine né channel manager.',
    ],
    sectors: {
      text: 'È pensata per agriturismi, hotel, B&B, masserie, relais e strutture con spa che ricevono già ospiti dai portali e vogliono aumentare la quota diretta.',
      links: ['strutture-ricettive'],
    },
    example: {
      real: true,
      text: 'Dal sito dell\'Agriturismo La Mora di Assisi l\'ospite arriva al calendario della struttura, dove trova prezzi e disponibilità, mentre un concierge AI risponde alle sue domande.',
      link: { label: 'Guardate il progetto', href: '/progetti/agriturismo-la-mora' },
    },
    faq: [
      {
        q: 'Per avere più prenotazioni dirette bisogna lasciare i portali?',
        a: 'No. I portali fanno scoprire la struttura a chi non la conosce. Il sito serve a far prenotare direttamente chi vi ha già trovato, chi torna e chi arriva con un passaparola.',
      },
      {
        q: 'Il sito mostra le stesse disponibilità del channel manager?',
        a: 'Le mostra il vostro booking engine, che si apre dal sito con un link o un widget. Il sito non legge e non modifica il channel manager, quindi prezzi e disponibilità si aggiornano solo dove li gestite oggi.',
      },
      {
        q: 'E se non abbiamo ancora un sistema di prenotazione online?',
        a: 'Possiamo iniziare con un modulo o con WhatsApp, che raccolgono date, ospiti e richieste. Se in seguito scegliete un booking engine, aggiungiamo al sito il link o il widget.',
      },
      {
        q: 'Bisogna rifare il sito che abbiamo già?',
        a: 'Dipende da quanto è veloce, da quali lingue contiene e da che cosa permette di modificare. Lo guardiamo insieme nella prima telefonata e vi diciamo se conviene migliorarlo o rifarlo.',
      },
      {
        q: 'Quanto costa un percorso di prenotazione diretta?',
        a: 'Il costo dipende da pagine, lingue, presenza dell\'assistente AI e lavoro sulla visibilità. Potete iniziare dal sito e aggiungere il resto più avanti, sempre con un prezzo scritto nella proposta.',
      },
    ],
  },
  {
    slug: 'rifare-il-sito',
    key: 'restyling',
    title: 'Rifare il sito senza perdere posizioni',
    crumb: 'Rifare il sito',
    line: 'Un sito nuovo che conserva quello che il vecchio ha già conquistato.',
    icon: 'layers',
    updated: '2026-12-25',
    form: { goal: 'Restyling del sito' },
    serviceType: 'Restyling di siti web con reindirizzamento dei vecchi indirizzi',
    meta: {
      title: 'Rifare il sito senza perdere posizioni su Google | Agria System',
      description:
        'Restyling di siti per agriturismi, cantine, frantoi e ristoranti: nuova grafica, testi rivisti e reindirizzamenti dalle vecchie pagine alle nuove.',
    },
    hero: {
      h1: 'Come rifare il sito senza perdere il posizionamento su Google',
      sub: 'Rinnoviamo la grafica, riordiniamo i contenuti e colleghiamo ogni vecchia pagina a quella nuova, così chi vi trovava prima continua a trovarvi.',
    },
    answer: {
      q: 'Come si rifà un sito senza perdere il posizionamento?',
      a: 'Bisogna sapere quali pagine portano visite prima di cambiarle, conservarne i contenuti utili e reindirizzare ogni vecchio indirizzo a quello nuovo. Agria System segue questo ordine nel restyling: esame del sito attuale, nuova struttura, testi rivisti, reindirizzamenti e controllo dopo la pubblicazione, che avviene solo quando avete approvato il lavoro.',
    },
    economics: {
      title: ['Un sito vecchio allontana i clienti,', 'uno rifatto male li fa sparire da Google'],
      text: 'Un sito lento o difficile da leggere sul telefono fa perdere richieste ogni giorno. Rifarlo senza badare agli indirizzi delle pagine crea però un danno diverso, perché i risultati di Google portano a pagine che non esistono più, e le visite costruite negli anni si interrompono.',
    },
    steps: [
      { title: 'Esaminiamo il sito attuale', text: 'Raccogliamo gli indirizzi delle pagine, guardiamo quali portano visite e capiamo che cosa va conservato.', service: 'sviluppo-siti-web' },
      { title: 'Riordiniamo i contenuti', text: 'Partiamo dai testi che avete già, li rivediamo e togliamo quello che non serve più.', service: 'sviluppo-siti-web' },
      { title: 'Costruiamo il nuovo sito', text: 'La nuova grafica nasce prima per il telefono, con la SEO e la GEO di base già comprese.', service: 'sviluppo-siti-web' },
      { title: 'Colleghiamo il vecchio al nuovo', text: 'Ogni vecchio indirizzo porta alla pagina corrispondente, e dopo la pubblicazione controlliamo che funzioni.', service: 'seo-geo-aeo' },
    ],
    benefits: [
      'I vecchi link portano ancora alle pagine giuste.',
      'Il sito si legge bene dal telefono.',
      'I testi già validi non vanno riscritti da capo.',
      'Il dominio e i dati restano della vostra azienda.',
    ],
    sectors: {
      text: 'È pensata per chi ha già un sito e lo trova vecchio, lento o difficile da aggiornare: strutture ricettive, cantine, frantoi e ristoranti.',
      links: ['strutture-ricettive', 'cantine', 'frantoi', 'ristorazione'],
    },
    example: {
      real: true,
      text: 'Per l\'Agriturismo La Mora di Assisi abbiamo realizzato il nuovo sito e reindirizzato il vecchio dominio, agriturismoinassisi.it, così chi usa ancora quell\'indirizzo arriva a quello nuovo.',
      link: { label: 'Guardate il progetto', href: '/progetti/agriturismo-la-mora' },
    },
    faq: [
      {
        q: 'Quando conviene rifare il sito e quando basta migliorarlo?',
        a: 'Conviene rifarlo quando non si legge bene dal telefono, quando è molto lento o quando la piattaforma non permette di modificare titoli, testi e pagine. Se la base è buona, vi diciamo che basta un intervento più piccolo.',
      },
      {
        q: 'Potete garantire le stesse posizioni su Google?',
        a: 'No, e nessuno può farlo seriamente. Possiamo ridurre il rischio conservando i contenuti utili e reindirizzando gli indirizzi. Nelle prime settimane qualche oscillazione è possibile, mentre Google legge le nuove pagine.',
      },
      {
        q: 'Che cosa comprende il restyling?',
        a: 'Comprende una nuova grafica, contenuti riorganizzati e testi rivisti fino a 8 pagine in una lingua, i reindirizzamenti dal vecchio sito e la SEO e la GEO di base. Altre lingue, altre pagine e testi nuovi si aggiungono nella proposta.',
      },
      {
        q: 'Il vecchio sito resta online durante i lavori?',
        a: 'Sì. Lavoriamo su una versione separata, che vedete e approvate prima della pubblicazione. Il passaggio avviene quando il nuovo sito è pronto.',
      },
      {
        q: 'Rifate anche i negozi online?',
        a: 'Questo percorso riguarda i siti. Se avete un negozio online lo guardiamo nella prima telefonata, e vi diciamo se conviene sistemarlo o passare a un nuovo negozio su Shopify.',
      },
      {
        q: 'Quanto costa rifare un sito?',
        a: 'Il costo dipende dal numero di pagine, dalle lingue e da quanto dei testi attuali si può conservare. Dopo l\'esame del sito ricevete una proposta scritta con prezzo, perimetro e tempi.',
      },
    ],
  },
  {
    slug: 'vendita-online-e-horeca',
    key: 'vendita',
    title: 'Vendere vino e olio online e ai ristoranti',
    crumb: 'Vendere vino e olio online',
    line: 'Un negozio per i privati e un listino riservato per i professionisti.',
    icon: 'cart',
    updated: '2026-12-25',
    form: { goal: 'Sviluppo e-commerce' },
    serviceType: 'Soluzione per la vendita online di vino e olio a privati e ristoranti',
    meta: {
      title: 'Vendere vino e olio online e ai ristoranti | Agria System',
      description:
        'Un solo e-commerce su Shopify per vendere vino e olio ai privati e raccogliere gli ordini di ristoranti, enoteche e negozi con un listino riservato.',
    },
    hero: {
      h1: 'Come vendere vino e olio online a privati e ristoranti',
      sub: 'Un solo negozio su Shopify serve due clienti diversi, perché il privato compra al prezzo pubblico e il ristorante entra in un listino riservato con le sue condizioni.',
    },
    answer: {
      q: 'Come si vende vino e olio online a privati e ristoranti?',
      a: 'Si può fare con un unico e-commerce e due accessi. I privati comprano dal negozio pubblico, mentre ristoranti, enoteche e negozi entrano nel listino riservato, vedono i loro prezzi e inviano l\'ordine da soli. Agria System costruisce il negozio su Shopify, lo intesta alla vostra azienda e scrive le schede dei prodotti.',
    },
    economics: {
      title: ['Gli ordini al telefono e nei messaggi', 'costano ore di lavoro e qualche errore'],
      text: 'Un ordine ricevuto a voce va trascritto, confrontato con il listino giusto e confermato. Nel frattempo il privato che ha assaggiato il prodotto non sa come ricomprarlo, e una possibile vendita diretta si perde.',
    },
    steps: [
      { title: 'Il privato compra dal negozio', text: 'Sceglie i prodotti, paga online e riceve la conferma con le spese di spedizione già calcolate.', service: 'sviluppo-ecommerce' },
      { title: 'Il ristorante usa il suo listino', text: 'Entra con il proprio accesso, vede le condizioni concordate e compone l\'ordine.', service: 'sviluppo-ecommerce' },
      { title: 'Voi trovate gli ordini insieme', text: 'Arrivano nello stesso pannello, con cliente, quantità e prezzi, e li preparate per il corriere.', service: 'sviluppo-ecommerce' },
      { title: 'I clienti continuano a trovarvi', text: 'Le pagine rispondono a chi cerca il vostro vino, il vostro olio e il vostro territorio.', service: 'seo-geo-aeo' },
    ],
    benefits: [
      'Il margine della vendita diretta resta all\'azienda.',
      'Ogni professionista vede solo i propri prezzi.',
      'Gli ordini arrivano scritti e completi.',
      'Clienti e storico degli ordini restano nel vostro account.',
    ],
    sectors: {
      text: 'È pensata per cantine, frantoi e aziende olivicole che vendono sia al consumatore sia a ristoranti, enoteche e negozi.',
      links: ['cantine', 'frantoi'],
    },
    example: {
      real: false,
      text: 'Un ristorante entra nel listino riservato, sceglie tre etichette e invia l\'ordine. Voi lo trovate nel pannello di Shopify con quantità e prezzi concordati, lo controllate e preparate la consegna.',
    },
    faq: [
      {
        q: 'Per vendere a privati e ristoranti servono due siti diversi?',
        a: 'No, basta un solo negozio. I privati vedono i prezzi al pubblico, mentre i clienti professionali entrano con il loro accesso e trovano il listino riservato.',
      },
      {
        q: 'Il listino riservato è compreso nell\'e-commerce?',
        a: 'È una funzione aggiuntiva, disponibile con tutti i livelli di negozio. Potete chiederla subito oppure aggiungerla quando iniziate a lavorare con i professionisti.',
      },
      {
        q: 'Chi si occupa di accise, dogane e fatture?',
        a: 'Accise e dogane restano al vostro commercialista e le fatture al gestionale fiscale che usate già. Noi configuriamo mercati, valute e tariffe di spedizione nel negozio.',
      },
      {
        q: 'Chi spedisce gli ordini?',
        a: 'Spedite voi con il corriere che preferite. Nel negozio impostiamo le tariffe e le zone, così il cliente vede il costo prima di pagare.',
      },
      {
        q: 'Quanto costa vendere vino o olio online?',
        a: 'Lo sviluppo dipende da prodotti, lingue, mercati e funzioni come il listino riservato. A parte pagate a Shopify il piano mensile e le commissioni sui pagamenti, con un account intestato a voi.',
      },
    ],
  },
  {
    slug: 'assistente-ai',
    key: 'assistente',
    title: 'Rispondere ai clienti a ogni ora',
    crumb: 'Assistente AI',
    line: 'Un assistente che risponde subito alle domande ricorrenti.',
    icon: 'chat',
    updated: '2026-12-25',
    form: { goal: 'Chatbot e integrazioni AI' },
    serviceType: 'Assistente AI per rispondere ai clienti sul sito e su WhatsApp',
    meta: {
      title: 'Assistente AI che risponde ai clienti a ogni ora | Agria System',
      description:
        'Un assistente AI sul sito o su WhatsApp risponde alle domande dei clienti anche quando siete chiusi e passa a voi le richieste che richiedono una persona.',
    },
    hero: {
      h1: 'Come rispondere ai clienti a ogni ora con un assistente AI',
      sub: 'L\'assistente usa le informazioni della vostra azienda per rispondere subito alle domande ricorrenti, e vi lascia le conversazioni in cui serve la vostra esperienza.',
    },
    heroLink: { label: 'Provate l\'assistente AI di La Mora', href: LA_MORA_CONCIERGE },
    answer: {
      q: 'Come si risponde ai clienti quando l\'azienda è chiusa?',
      a: 'Si può affidare la prima risposta a un assistente AI sul sito o su WhatsApp. L\'assistente conosce orari, servizi e regole dell\'azienda, risponde a ogni ora e raccoglie i dati di chi vuole prenotare o ordinare. Quando la domanda esce da ciò che conosce, passa la conversazione a una persona.',
    },
    economics: {
      title: ['Il cliente che aspetta una risposta', 'nel frattempo contatta qualcun altro'],
      text: 'Le domande arrivano anche la sera e nei fine settimana, proprio quando siete al lavoro con altri clienti o avete chiuso. Una risposta data il giorno dopo può arrivare quando il cliente ha già prenotato o comprato altrove.',
    },
    steps: [
      { title: 'Raccogliamo le informazioni', text: 'Partiamo dalle domande vere dei vostri clienti e dalle risposte che date oggi.', service: 'chatbot-e-integrazioni-ai' },
      { title: 'Costruiamo e proviamo', text: 'Prepariamo l\'assistente e lo proviamo su 30 domande vere, che controllate insieme a noi.', service: 'chatbot-e-integrazioni-ai' },
      { title: 'L\'assistente risponde', text: 'Lavora sul sito o su WhatsApp Business e vi passa le richieste che hanno bisogno di una persona.', service: 'chatbot-e-integrazioni-ai' },
      { title: 'Lo controlliamo nel tempo', text: 'Agria Care tiene sotto controllo spesa, collegamenti e qualità delle risposte.', service: 'agria-care' },
    ],
    benefits: [
      'Le domande ricorrenti non interrompono il lavoro.',
      'Chi scrive di sera riceve subito una risposta.',
      'Prenotazioni, ordini e preventivi li confermate voi.',
      'Un avviso vi segnala quando la spesa si avvicina alla soglia scelta.',
    ],
    sectors: {
      text: 'È utile a chi riceve ogni giorno le stesse domande, come strutture ricettive, ristoranti, cantine e frantoi.',
      links: ['strutture-ricettive', 'ristorazione', 'cantine', 'frantoi'],
    },
    example: {
      real: true,
      text: 'Sul sito dell\'Agriturismo La Mora di Assisi un concierge AI risponde alle domande degli ospiti su camere, servizi e dintorni.',
      link: { label: 'Provate l\'assistente AI di La Mora', href: LA_MORA_CONCIERGE, external: true },
    },
    faq: [
      {
        q: 'L\'assistente AI può dare una risposta sbagliata?',
        a: `Può succedere, quindi lo limitiamo alle informazioni che avete approvato e gli facciamo passare a voi ciò che non conosce. ${AI.campione}`,
      },
      {
        q: 'L\'assistente può confermare una prenotazione da solo?',
        a: 'No, la conferma resta a voi. L\'assistente raccoglie la richiesta e, con il livello AI Complete, può preparare la prenotazione o il preventivo da approvare.',
      },
      {
        q: 'L\'assistente può rispondere su WhatsApp?',
        a: 'Sì, con un account WhatsApp Business intestato alla vostra azienda. Il livello Essential comprende un canale a scelta tra sito e WhatsApp, mentre il Complete ne comprende due.',
      },
      {
        q: 'In quante lingue può rispondere?',
        a: 'Le lingue si scelgono all\'inizio del progetto, in base ai vostri clienti, e si possono aggiungere in seguito.',
      },
      {
        q: 'Quanto costa un assistente AI?',
        a: `Il costo del progetto dipende da canali, documenti e sistemi collegati, mentre Agria Care è compreso per i primi tre mesi. ${AI.consumi}`,
      },
    ],
  },
  {
    slug: 'collegare-gestionale-e-sito',
    key: 'integrazioni',
    title: 'Collegare il sito al gestionale',
    crumb: 'Collegare sito e gestionale',
    line: 'Meno dati da ricopiare tra sito, ordini ed email.',
    icon: 'layers',
    updated: '2026-12-25',
    form: { goal: 'Gestionali e software' },
    serviceType: 'Integrazione tra sito e strumenti di lavoro dell\'azienda',
    meta: {
      title: 'Collegare il sito al gestionale che usate già | Agria System',
      description:
        'Che cosa si può collegare tra sito, gestionale, pagamenti ed email, che cosa resta separato e come verificarlo prima di iniziare, senza cambiare programmi.',
    },
    hero: {
      h1: 'Come collegare il sito al gestionale che usate già',
      sub: 'Verifichiamo che cosa permette il vostro programma, automatizziamo i passaggi possibili e vi diciamo prima di iniziare quali è meglio lasciare come sono.',
    },
    answer: {
      q: 'Come si collega un sito al gestionale?',
      a: 'Si parte da una verifica, perché un collegamento diretto è possibile solo se il gestionale mette a disposizione API documentate. Le prenotazioni si aprono invece con un link o un widget verso il booking engine. Agria System controlla i vostri programmi, vi scrive che cosa si può fare e costruisce soltanto i passaggi verificati.',
    },
    economics: {
      title: ['Lo stesso ordine scritto tre volte', 'triplica il lavoro e le occasioni di errore'],
      text: 'Una richiesta arriva dal sito, viene ricopiata in un foglio e poi riscritta in un\'email di conferma. Ogni passaggio occupa una persona e può cambiare una data, un prezzo o una quantità, con un errore che scoprite davanti al cliente.',
    },
    steps: [
      { title: 'Verifichiamo i programmi', text: 'Controlliamo quali dati il vostro sistema permette di leggere o scrivere e vi mandiamo l\'esito.', service: 'chatbot-e-integrazioni-ai' },
      { title: 'Colleghiamo ciò che è possibile', text: 'Le regole fisse spostano i dati e un registro mostra ogni operazione eseguita.', service: 'chatbot-e-integrazioni-ai' },
      { title: 'Costruiamo ciò che manca', text: 'Se nessun programma copre un passaggio, possiamo realizzare uno strumento dedicato.', service: 'gestionali-e-software' },
      { title: 'Manteniamo i collegamenti', text: 'Con Agria Care li aggiorniamo quando i sistemi esterni cambiano.', service: 'agria-care' },
    ],
    benefits: [
      'Diminuiscono i dati da ricopiare a mano.',
      'Sapete prima di iniziare che cosa si può collegare.',
      'Un registro permette di controllare ogni operazione.',
      'I programmi che conoscete restano al loro posto.',
    ],
    sectors: {
      text: 'È utile a chi riceve richieste, ordini o contatti dal sito e li riporta a mano in un altro programma.',
      links: ['strutture-ricettive', 'cantine', 'frantoi', 'ristorazione'],
    },
    example: {
      real: false,
      text: 'Un cliente compila il modulo del sito. Il contatto entra nel CRM, il responsabile riceve un avviso e al cliente arriva l\'email di conferma con i testi che avete approvato.',
    },
    faq: [
      {
        q: 'Il sito si può collegare direttamente al channel manager?',
        a: 'Noi non promettiamo questo collegamento. Il sito apre il vostro booking engine con un link o un widget, mentre il channel manager continua a distribuire prezzi e disponibilità come fa oggi.',
      },
      {
        q: 'Quali piattaforme collegate?',
        a: 'Lavoriamo con Shopify per gli ordini, Stripe per i pagamenti e WhatsApp Business per i messaggi. Ogni altro programma va verificato prima, perché dipende dalle API che il produttore mette a disposizione.',
      },
      {
        q: 'Che cosa succede se il nostro gestionale non si può collegare?',
        a: 'Ve lo diciamo al termine della verifica, prima di iniziare il lavoro. A volte basta un\'esportazione periodica, altre volte conviene lasciare il passaggio com\'è.',
      },
      {
        q: 'Che cosa succede quando il gestionale si aggiorna?',
        a: `Un aggiornamento può interrompere il collegamento. ${AI.collegamenti} Senza Agria Care, dove è facoltativo, l'intervento si paga a ore.`,
      },
      {
        q: 'Quanto costa collegare il sito al gestionale?',
        a: 'Il costo dipende da quanti sistemi e passaggi servono e da che cosa emerge dalla verifica preliminare, il cui costo si scala dal progetto. Il prezzo finale è scritto nella proposta.',
      },
    ],
  },
  {
    slug: 'da-excel-a-gestionale',
    key: 'excel',
    title: 'Passare da Excel a un gestionale',
    crumb: 'Da Excel a un gestionale',
    line: 'Un solo strumento al posto di fogli e quaderni.',
    icon: 'software',
    updated: '2026-12-25',
    form: { goal: 'Gestionali e software' },
    serviceType: 'Passaggio da fogli Excel a un gestionale',
    meta: {
      title: 'Passare da Excel a un gestionale per cantine e frantoi | Agria System',
      description:
        'Come sostituire fogli e quaderni con un gestionale per conferimenti, ordini e degustazioni, un processo alla volta e senza cambiare il programma fiscale.',
    },
    hero: {
      h1: 'Come passare da Excel a un gestionale costruito sul vostro lavoro',
      sub: 'Si parte dal processo che oggi vi fa perdere più tempo, si costruisce uno strumento che tutti possono usare e si lascia al suo posto il programma fiscale.',
    },
    answer: {
      q: 'Come si passa da Excel a un gestionale?',
      a: 'Si passa un processo alla volta. Prima si disegna la mappa del lavoro di oggi, poi si costruisce uno strumento con elenchi, schede, documenti PDF e permessi per ogni persona. Agria System segue l\'analisi, lo sviluppo e la formazione, mentre fatture elettroniche e registro SIAN restano sul gestionale fiscale che usate già.',
    },
    economics: {
      title: ['Un foglio per ogni persona', 'significa nessun numero di cui fidarsi'],
      text: 'Quando ognuno aggiorna la propria copia, per sapere quanto avete venduto o ricevuto bisogna unire i fogli a mano. Il tempo speso a cercare la versione giusta si ripete ogni settimana, e una formula cancellata per errore può falsare i conti della stagione.',
    },
    steps: [
      { title: 'Analizziamo il processo', text: 'Guardiamo i fogli che usate, chi li compila e quali informazioni servono davvero.', service: 'gestionali-e-software' },
      { title: 'Costruiamo il primo strumento', text: 'Partiamo da un solo processo, come i conferimenti o le degustazioni, e vi mostriamo il lavoro mentre avanza.', service: 'gestionali-e-software' },
      { title: 'Formiamo chi lo userà', text: 'La formazione in videochiamata è compresa e si svolge sul vostro strumento.', service: 'gestionali-e-software' },
      { title: 'Lo manteniamo attivo', text: 'Agria Care comprende hosting, aggiornamenti e backup, e i primi tre mesi sono nel progetto.', service: 'agria-care' },
    ],
    benefits: [
      'Tutti leggono gli stessi dati aggiornati.',
      'Ogni persona vede solo ciò che le serve.',
      'I documenti si stampano senza ricopiare i dati.',
      'Potete esportare gli elenchi in Excel quando volete.',
    ],
    sectors: {
      text: 'È pensata per cantine, frantoi e agriturismi in cui il lavoro quotidiano passa da fogli condivisi, quaderni e messaggi.',
      links: ['cantine', 'frantoi', 'strutture-ricettive'],
    },
    example: {
      real: false,
      text: 'In un frantoio chi porta le olive viene registrato una volta sola, con data e quantità. Il documento si stampa in PDF e a fine campagna l\'elenco dei conferimenti si esporta in Excel.',
    },
    faq: [
      {
        q: 'Quando conviene passare da Excel a un gestionale?',
        a: 'Conviene quando più persone usano gli stessi dati, quando li ricopiate da un foglio all\'altro o quando un errore costa denaro. Se il foglio lo usa una sola persona e funziona, spesso basta tenerlo.',
      },
      {
        q: 'I dati dei vecchi fogli vengono trasferiti?',
        a: 'Il trasferimento dello storico non è compreso automaticamente, perché dipende da come sono scritti i fogli. Li guardiamo durante l\'analisi e, se conviene, lo inseriamo nella proposta con il suo prezzo.',
      },
      {
        q: 'Fatture elettroniche e registro SIAN passano nel nuovo gestionale?',
        a: 'No, restano sul gestionale fiscale che usate già. Il nuovo strumento serve a organizzare il lavoro quotidiano.',
      },
      {
        q: 'Possiamo continuare a usare Excel?',
        a: `Sì. ${SOFTWARE.export}`,
      },
      {
        q: 'Quanto costa passare da Excel a un gestionale?',
        a: 'Il costo dipende dal numero di processi, dalle persone che lo useranno e dai collegamenti. Iniziare da un solo processo permette di contenere la spesa e di valutare lo strumento prima di estenderlo.',
      },
    ],
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);
export const solutionPath = (slug) => `/soluzioni/${slug}`;
