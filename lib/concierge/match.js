// Ricerca del concierge: dalla domanda scritta alla risposta approvata più
// vicina. Nessun modello: parole ricondotte alla radice, sinonimi del settore e
// peso maggiore alle parole rare. Tre esiti:
//  - answer: una risposta sola, abbastanza sicura;
//  - maybe: due o tre domande vicine tra cui scegliere;
//  - person: chi scrive chiede una persona;
//  - none: nessuna risposta, si passa a una persona.
// Nel dubbio vince sempre "none": meglio una persona di una risposta sbagliata.
// Prove: scripts/verify-concierge.mjs.

const STOP = new Set(
  'a ad ai al alla alle allo agli anche ancora avere avete abbiamo hanno ha ho aver che chi ci cio come con cosa cui da dal dalla dalle dai degli dei del dell della delle dello di dove due e ed era essere fa fare fate fatto gia gli i il in io l la le lei li lo loro ma me mi mia mio molto ne nei nel nella nelle no noi non nostra nostre nostri nostro o ogni oppure per perche piu po poi possiamo posso potete puo possono qual quale quali quando quanto quanta quanti quante quella quello questa questo questi se sei senza si sia siamo siete solo sono sta stesso su sua sul sulla sulle suo sui te ti tra tu tua tuo tutti tutto un una uno va vi vostra vostre vostri vostro volta vorrei vorremmo voglio vogliamo buongiorno buonasera salve ciao grazie prego scusi scusate favore informazioni informazione info sapere chiedere domanda devo dobbiamo agria system'.split(' ')
);

// parola → concetto. Le radici a sinistra si confrontano con l'inizio della parola.
const CONCEPTS = [
  ['costo', ['cost', 'prezz', 'tariff', 'spes', 'spend', 'listin', 'economic', 'budget', 'canon']],
  ['preventivo', ['preventiv', 'offert', 'quotazion']],
  ['tempo', ['tempo', 'tempi', 'tempist', 'giorn', 'settiman', 'mesi', 'mese', 'consegn', 'veloc', 'rapid', 'durat']],
  ['ecommerce', ['ecommerc', 'commerce', 'negoz', 'shop', 'store', 'carrell']],
  ['vendere', ['vend', 'acquist', 'compr']],
  ['sito', ['sito', 'siti', 'website', 'web']],
  ['portali', ['portal', 'booking.com', 'bookingcom', 'airbnb', 'expedia', 'ota', 'intermediar', 'commission']],
  ['prenotare', ['prenot', 'camer', 'reserv', 'dispon']],
  ['assistente', ['assistent', 'chatbot', 'bot']],
  ['agente', ['agent']],
  ['ai', ['ai', 'ia', 'intelligenz', 'artificial', 'gpt', 'chatgpt']],
  ['gestionale', ['gestional', 'software', 'programm', 'applicativ']],
  ['google', ['google', 'seo', 'posizion', 'indicizz', 'ricerc', 'geo', 'aeo', 'ranking', 'compari', 'visibil']],
  ['care', ['care', 'manutenz', 'assistenz', 'support']],
  ['telefono', ['telefon', 'cellular', 'chiam', 'richiam', 'numer', 'recapit', 'contatt']],
  ['collegare', ['colleg', 'integr', 'connett', 'sincronizz', 'api']],
  ['proprieta', ['propriet', 'intestat', 'codice', 'sorgent', 'appartien', 'appartengon']],
  ['rifare', ['rifa', 'rifac', 'restyl', 'rinnov', 'vecchi', 'migliorar', 'aggiorn', 'riprogett']],
  ['excel', ['excel', 'fogl', 'quadern']],
  ['ristorante', ['ristor', 'trattor', 'pizzer', 'osteri', 'local']],
  ['ricettivo', ['hotel', 'albergh', 'agritur', 'ricettiv', 'b&b', 'bnb', 'breakfast', 'resort', 'affittacamer']],
  ['cantina', ['cantin', 'vitivinic', 'viticol']],
  ['vino', ['vin', 'enotec', 'bottigli']],
  ['frantoio', ['frantoi', 'oleific']],
  ['olio', ['oli', 'oliv']],
  ['shopify', ['shopify']],
  ['whatsapp', ['whatsapp', 'whatsap', 'wathsapp', 'watsapp']],
  ['testi', ['test', 'copy', 'contenut']],
  ['lingue', ['lingu', 'ingles', 'tedesc', 'frances', 'traduz', 'multilingu', 'stranier']],
  ['dove', ['sede', 'ufficio', 'uffici', 'indirizz', 'perugia', 'umbria']],
  ['luogo', ['toscan', 'lazio', 'roma', 'milan', 'lombard', 'pugli', 'sicili', 'venet', 'piemont', 'sardegn', 'calabri', 'campani', 'emili', 'liguri', 'trentin', 'abruzz', 'firenz', 'napol', 'torin', 'bologn', 'italia', 'lontan']],
  ['disdire', ['disd', 'recess', 'vincol', 'penal', 'contratt']],
  ['pagare', ['pag', 'incass', 'stripe', 'paypal']],
  ['rate', ['rate', 'rata', 'rateizz', 'rateal', 'accont', 'finanzi']],
  ['estero', ['ester', 'german', 'svizzer', 'stati', 'uniti', 'america', 'europ', 'francia', 'mercat']],
  ['gratis', ['gratis', 'gratuit']],
  ['dati', ['dati', 'dato', 'privacy', 'gdpr']],
  ['app', ['app', 'applicazion']],
];
const EXACT = new Set(['ai', 'ia', 'bot', 'ota', 'api', 'app', 'geo', 'aeo', 'seo', 'web', 'sito', 'siti', 'dati', 'dato', 'mesi', 'mese', 'tempo', 'tempi', 'rate', 'rata', 'sede']);
// l'inizio della parola deve essere quello e poco altro ("vini", non "vincolo")
const SHORT = { vin: /^vin[oi]$/, oli: /^oli[oi]?$/, test: /^test[oi]$/, pag: /^pag(a|ar|at|am|iam|he|hiam)/, local: /^local[ei]$/ };

const plain = (text) =>
  String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/e-?commerce/g, 'ecommerce')
    .replace(/whats app/g, 'whatsapp')
    .replace(/booking\.com/g, 'bookingcom');

// solo lettere e cifre: per riconoscere la stessa domanda scritta uguale
const bare = (text) => (plain(text).match(/[a-z0-9]+/g) || []).join(' ');

// parole da non accorciare: "fatturato" non è "fattura"
const WHOLE = new Set(['fatturato', 'curriculum', 'social', 'sconto', 'sconti']);

const stem = (word) => {
  if (WHOLE.has(word)) return word;
  if (word.length <= 4) return word.length > 3 ? word.replace(/[aeio]$/, '') : word;
  return word.replace(/(azioni|azione|izioni|izione|amento|amenti|imento|imenti)$/, '').replace(/(iamo|iate|ate|ete|ite|are|ere|ire|ato|ata|ati|uto|uta|uti|ano|ono)$/, '').replace(/[aeio]{1,2}$/, '');
};

const concept = (word) => {
  for (const [name, roots] of CONCEPTS) {
    for (const root of roots) {
      if (EXACT.has(root) ? word === root : SHORT[root] ? SHORT[root].test(word) : word.startsWith(root)) return name;
    }
  }
  return null;
};

// "quanto costa/tempo" pesa come concetto anche se "quanto" è una parola vuota
export function tokens(text) {
  const words = plain(text).match(/[a-z0-9&]+/g) || [];
  const out = [];
  words.forEach((word) => {
    if (STOP.has(word)) return;
    const name = concept(word);
    const key = name ? `#${name}` : stem(word);
    if (key.length > 1) out.push(key);
  });
  return [...new Set(out)];
}

const UNKNOWN = 3.4;

// Prepara l'archivio una volta sola: radici di domanda, modi alternativi,
// risposta, e il peso di ogni parola (rara = pesante).
export function prepare(entries) {
  const docs = entries.map((entry) => ({
    entry,
    keys: [entry.q, ...(entry.k || [])].map(bare),
    q: new Set(tokens(entry.q)),
    wide: new Set([...tokens(entry.q), ...tokens(entry.l || '')]), // con l'argomento della pagina
    asks: (entry.k || []).map((ask) => new Set(tokens(ask))),
    a: new Set(tokens(entry.a)),
  }));
  const count = new Map();
  docs.forEach((doc) => {
    const all = new Set([...doc.q, ...doc.a, ...doc.asks.flatMap((ask) => [...ask])]);
    all.forEach((token) => count.set(token, (count.get(token) || 0) + 1));
  });
  // una parola che l'archivio non conosce pesa quanto una parola rara
  const weight = (token) => (count.has(token) ? Math.log(1 + docs.length / (1 + count.get(token))) : UNKNOWN);
  return { docs, weight };
}

const total = (set, weight) => [...set].reduce((sum, token) => sum + weight(token), 0);
const shared = (a, b, weight) => [...a].reduce((sum, token) => sum + (b.has(token) ? weight(token) : 0), 0);

const isHere = (doc, page) => Boolean(page && doc.entry.l && (page === doc.entry.p || page.startsWith(`${doc.entry.p}/`)));

// Quanto una domanda dell'archivio corrisponde: parole chieste che ci sono
// (copertura) e parole in più che nessuno ha chiesto (precisione).
function score(doc, asked, weight, page) {
  const mass = total(asked, weight);
  const against = (set) => {
    const hit = shared(asked, set, weight);
    if (!hit) return 0;
    const precision = hit / total(set, weight);
    return (hit / mass) * (0.62 + 0.38 * precision);
  };
  const best = Math.max(against(doc.q), 0.96 * against(doc.wide), ...doc.asks.map(against));
  const inAnswer = shared(asked, doc.a, weight) / mass;
  // chi scrive solo "quanto costa?" parla della pagina che sta leggendo
  const here = isHere(doc, page) && best > 0;
  return best * 0.88 + inAnswer * 0.12 + (here ? (asked.size === 1 ? 0.45 : 0.09) : 0);
}

// Chi chiede una persona la ottiene subito, senza cercare una risposta.
const PERSON = /\b(operator[ei]|umano|(ri)?chiamatemi|(ri)?contattatemi|(essere|venga|mi potete|potete|puo) (ri)?(chiamat[oaie]|chiamar(e|mi|ci)|contattat[oaie]|contattar(e|mi|ci))|(vorrei|voglio|posso|possiamo|devo|vorremmo) parlare (con|a))\b/;

const SURE = 0.6;
const NEAR = 0.4;
// parole che da sole non dicono che cosa si vuole sapere di noi ("quanto costa il
// vino"): al massimo si propongono domande vicine
const VAGUE = new Set(['#costo', '#vino', '#olio', '#ristorante', '#ricettivo', '#luogo', '#dove', '#prenotare']);

export function find(index, text, page = '') {
  if (PERSON.test(plain(text))) return { type: 'person', near: [] };
  const asked = new Set(tokens(text));
  const words = bare(text);
  const same = index.docs.find((doc) => doc.keys.includes(words));
  // "quanto costa?" su una pagina di servizio: vale la risposta di quella pagina
  const generic = asked.size === 1 && index.docs.some((doc) => isHere(doc, page) && [...asked].every((token) => doc.q.has(token)));
  if (same && !(generic && same.keys[0] !== words)) return { type: 'answer', entry: same.entry, near: [] };
  if (!asked.size) return { type: 'none', near: [] };
  const ranked = index.docs
    // a parità di argomento, a "quanto costa" risponde la domanda sul prezzo
    .map((doc) => ({ entry: doc.entry, value: score(doc, asked, index.weight, page) + (words.startsWith('quanto costa') && doc.keys[0].startsWith('quanto costa') ? 0.05 : 0) }))
    .sort((a, b) => b.value - a.value);
  const [first] = ranked;
  const near = ranked.filter(({ value }) => value >= NEAR).slice(0, 3).map(({ entry }) => entry);
  const vague = [...asked].every((token) => VAGUE.has(token)) && !generic;
  if (first.value >= SURE && !vague) return { type: 'answer', entry: first.entry, near: near.slice(1), value: first.value };
  if (near.length) return { type: 'maybe', near, value: first.value };
  return { type: 'none', near: [], value: first.value };
}
