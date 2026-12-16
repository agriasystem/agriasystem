#!/usr/bin/env node
// =====================================================================
//  Verifica della produzione, in sola lettura: i testi delle fasi A e B del
//  Prompt 22, le pagine soluzione del Prompt 23 e l'eroe, la banda e la barra
//  contatti del Prompt 24 sono online, Poppins non si scarica su nessuna pagina,
//  le pagine rimosse rispondono ancora 410 e dal vecchio dominio ogni indirizzo
//  arriva a destinazione in non più di due salti.
//
//  Uso: node scripts/verifica-produzione.mjs [base]
//       base predefinita: https://agriasystem.com (per una prova in locale:
//       node scripts/verifica-produzione.mjs http://localhost:3000; il
//       controllo del vecchio dominio gira solo sulla base di produzione)
//
//  Stampa OK / NO per ogni controllo ed esce con codice 1 se uno non passa.
//  Gli indirizzi rimossi e reindirizzati si ricavano dalla migration map
//  (docs/agria/migration-map-v1.md) e dalle regole di lib/migration.js, più un
//  indirizzo di prova sotto ogni prefisso rimosso: nessun elenco scritto a mano.
//  Quando i testi controllati cambiano, si aggiorna questo file.
// =====================================================================

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CANONICAL_ORIGIN, GONE, GONE_PREFIXES, OLD_HOSTS, REDIRECTS, resolvePath } from '../lib/migration.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || 'https://agriasystem.com').replace(/\/+$/, '');
const TIMEOUT_MS = 20000;
const SERVICES = ['/servizi/digital-presence', '/servizi/digital-commerce', '/servizi/digital-automation'];
const SOLUTIONS = [
  ['/soluzioni/assistente-ai', 'Serve un chatbot per rispondere ai clienti?'],
  ['/soluzioni/gestione-richieste', 'Email, WhatsApp, telefono, portali: chi raccoglie le richieste?'],
  ['/soluzioni/collegare-gestionale-e-sito', 'Si può collegare quello che usate già? Sì, se il sistema lo permette.'],
];

const decode = (s) =>
  s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

// path relativo alla base, oppure indirizzo completo (fogli di stile su altri domini)
async function get(path) {
  try {
    const res = await fetch(new URL(path, `${BASE}/`), {
      redirect: 'manual',
      headers: { 'User-Agent': 'agria-verifica-produzione' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    return { status: res.status, location: res.headers.get('location'), html: decode(await res.text()) };
  } catch (error) {
    return { status: 0, html: '', error: error.cause?.code || error.message };
  }
}

// segue i redirect uno alla volta: quanti salti, indirizzo e stato finali
async function follow(url) {
  for (let hops = 0; hops <= 5; hops++) {
    try {
      const res = await fetch(url, {
        redirect: 'manual',
        headers: { 'User-Agent': 'agria-verifica-produzione' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      await res.body?.cancel();
      const location = res.headers.get('location');
      if (res.status < 300 || res.status >= 400 || !location) return { hops, url, status: res.status };
      url = new URL(location, url).href;
    } catch (error) {
      return { hops, url, status: 0, error: error.cause?.code || error.message };
    }
  }
  return { hops: 6, url, status: 0, error: 'troppi redirect' };
}

const results = [];
const check = (label, ok, detail = '') => {
  results.push(ok);
  console.log(`${ok ? 'OK' : 'NO'}  ${label}${!ok && detail ? `\n    ${detail}` : ''}`);
};
const page = async (path) => {
  const res = await get(path);
  if (res.status !== 200) check(`${path} risponde 200`, false, res.error || `risponde ${res.status}`);
  return res.html;
};
// testo di un titolo con id, senza i tag interni (titoli bicolori, parola che si riscrive)
const headingText = (html, id) =>
  (html.match(new RegExp('<h([1-6])[^>]*id="' + id + '"[^>]*>([\\s\\S]*?)</h\\1>'))?.[2] || '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
// <title> e primo h1 con le entità decodificate (B&B, apostrofi), con decode() in cima
const titleOf = (html) => decode(html.match(/<title>([^<]*)<\/title>/)?.[1] || '');
const h1Text = (html) =>
  decode(
    (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] || '')
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
const h = (level, text, id) =>
  new RegExp(`<h${level}[^>]*${id ? `id="${id}"[^>]*` : ''}>${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</h${level}>`);

console.log(`Verifica di ${BASE}\n`);

// Fase A
const hospitality = await page('/settori/hospitality');
// Prompt 33: h1 con la frase cercata (prima «Siti e prenotazioni dirette per agriturismi e hotel.»)
check('Hospitality, h1: "Siti web e prenotazioni dirette per agriturismi, hotel, B&B e strutture ricettive."', h1Text(hospitality) === 'Siti web e prenotazioni dirette per agriturismi, hotel, B&B e strutture ricettive.', h1Text(hospitality));

const azienda = await page('/azienda');
check(
  'Azienda, title: "Agria System: siti web, e-commerce e AI per strutture ricettive, ristoranti e aziende agricole"',
  titleOf(azienda) === 'Agria System: siti web, e-commerce e AI per strutture ricettive, ristoranti e aziende agricole'
);
check(
  'Azienda, lead: "Agria System lavora in quattro settori: hospitality (agriturismi, hotel e strutture ricettive), ristorazione, cantine e frantoi."',
  azienda.includes('Agria System lavora in quattro settori: hospitality (agriturismi, hotel e strutture ricettive), ristorazione, cantine e frantoi.')
);

const home = await page('/');
const plain = (html) => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/ /g, ' ').replace(/\s+/g, ' ');
const homeText = plain(home.match(/<main[\s\S]*<\/main>/)?.[0] || '');

// Prompt 28, Fase A: la nuova home su base chiara
check(
  'Home, title: "Siti web, e-commerce e AI per hotel, ristoranti, agriturismi, cantine e frantoi | Agria System"',
  titleOf(home) === 'Siti web, e-commerce e AI per hotel, ristoranti, agriturismi, cantine e frantoi | Agria System'
);
// Prompt 31: gli articoli senza "| Agria System" nel titolo (la home e le altre pagine lo tengono)
for (const [path, title] of [
  ['/blog/ecommerce-per-frantoi', 'Vendere olio online: cosa serve a un frantoio'],
  ['/blog/gestione-fiscale-ecommerce-vino-iva-fatturazione', 'Vendere vino online: IVA, accise e fatturazione'],
]) {
  const html = await page(path);
  const found = html.match(/<title>([^<]*)<\/title>/)?.[1];
  check(`${path}, title: "${title}", senza marchio`, found === title, found);
}

// Prompt 36: privacy policy, il primo contatto torna via email (poi, se serve, una
// telefonata); niente più «il primo contatto avviene per telefono» (Prompt 32)
{
  const html = await page('/privacy-policy');
  const sentence = 'Oltre al primo contatto descritto sopra';
  check(`/privacy-policy: "${sentence}"`, html.includes(sentence));
  check('/privacy-policy: nessun «il primo contatto avviene per telefono»', !html.includes('il primo contatto avviene per telefono'));
  // Prompt 33: la frase introduttiva nomina anche le aziende che contattiamo noi
  const lead =
    'Come trattiamo i dati di chi visita il sito, di chi ci contatta e delle aziende che contattiamo noi, ai sensi degli articoli 13 e 14 del Regolamento (UE) 2016/679 (GDPR).';
  check('/privacy-policy: frase introduttiva con le aziende che contattiamo noi', decode(html).includes(lead));
}

// Prompt 33: titoli per Google con la frase cercata e le categorie (il marchio
// solo dove indicato), mai più il nome del servizio in apertura
{
  const TITLES = [
    ['/', 'Siti web, e-commerce e AI per hotel, ristoranti, agriturismi, cantine e frantoi | Agria System'],
    ['/azienda', 'Agria System: siti web, e-commerce e AI per strutture ricettive, ristoranti e aziende agricole'],
    ['/settori', 'Siti e software per hotel, ristoranti, agriturismi, cantine e frantoi'],
    ['/settori/hospitality', 'Siti web e booking engine per agriturismi, hotel, B&B, resort, spa, masserie e relais'],
    ['/settori/cantine', 'Siti web ed e-commerce per cantine e aziende vitivinicole'],
    ['/settori/frantoi', 'Siti web ed e-commerce per frantoi e produttori di olio'],
    ['/servizi/digital-presence', 'Realizzazione siti web per hotel, ristoranti, agriturismi, B&B, cantine, frantoi e aziende agricole'],
    ['/servizi/digital-commerce', 'E-commerce per cantine, frantoi e aziende agricole: vendere vino e olio online'],
    ['/servizi/digital-automation', 'Intelligenza artificiale per hotel, ristoranti, agriturismi, cantine e frantoi'],
    ['/soluzioni/assistente-ai', 'Chatbot e assistente AI per hotel, ristoranti, agriturismi, B&B, cantine e strutture turistiche'],
    ['/soluzioni/collegare-gestionale-e-sito', 'Integrare gestionale, PMS e sito web per hotel e agriturismi'],
    ['/blog', 'Guide su siti web, e-commerce e AI per hotel, cantine e frantoi | Blog Agria System'],
    // Prompt 34
    ['/servizi', 'Servizi: realizzazione siti web, e-commerce, booking engine e chatbot AI | Agria System'],
  ];
  const old = [];
  for (const [path, title] of TITLES) {
    const html = await page(path);
    const found = titleOf(html);
    check(`${path}, title: "${title}"`, found === title, found);
    if (/Digital (Presence|Commerce|Automation) —/.test(found)) old.push(path);
    if (path === '/settori/cantine') {
      const h1 = 'Siti web ed e-commerce per cantine e aziende vitivinicole.';
      check(`Cantine, h1: "${h1}"`, h1Text(html) === h1, h1Text(html));
    }
    if (path === '/settori/frantoi') {
      const h1 = 'Siti web ed e-commerce per frantoi e produttori di olio.';
      check(`Frantoi, h1: "${h1}"`, h1Text(html) === h1, h1Text(html));
    }
  }
  check('Nessuno di questi title apre più con "Digital Presence —", "Digital Commerce —" o "Digital Automation —"', old.length === 0, old.join(' '));
}

// Prompt 37: fornitori del bot in privacy, quarta scheda nelle soluzioni,
// sezione con etichetta e riquadri della pagina Ristorazione
{
  const privacy = await page('/privacy-policy');
  check('/privacy-policy: voce «Google Maps Platform» tra i fornitori', /<strong[^>]*>Google Maps Platform<\/strong> \(Google Ireland Limited e Google LLC\)/.test(privacy));
  check('/privacy-policy: Google Workspace anche per le email di primo contatto', decode(privacy).includes('e da cui partono le email di primo contatto descritte al punto 3.'));
  const sol = await page('/soluzioni/assistente-ai');
  const sectorsSection = sol.match(/<section[^>]*aria-labelledby="assistente-ai-settori"[\s\S]*?<\/section>/)?.[0] || '';
  const names = [...sectorsSection.matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((m) => m[1]);
  check('/soluzioni/assistente-ai: quattro schede settore (Hospitality, Cantine, Frantoi, Ristorazione)', names.join() === 'Hospitality,Cantine,Frantoi,Ristorazione', names.join());
  const rist = decode(await page('/settori/ristorazione'));
  check(
    '/settori/ristorazione: sezione con l\'etichetta «Ristorante» e i riquadri Menù, Tavoli, Recensioni',
    />Ristorante</.test(rist) && ['Prezzi ed esauriti dal telefono', 'Prenotazioni in un elenco solo', 'Richieste dopo la cena'].every((t) => rist.includes(t))
  );
}

// Prompt 36, Parte C: pagina Progetti
{
  const html = await page('/progetti');
  const title = 'Progetti: siti web realizzati per agriturismi e ristoranti | Agria System';
  const h1 = 'I nostri progetti, da esplorare.';
  check(`/progetti, title: "${title}"`, titleOf(html) === title, titleOf(html));
  check(`/progetti, h1: "${h1}"`, h1Text(html) === h1, h1Text(html));
  check(
    '/progetti: i link ai due siti (La Mora e Ristorantino) in una nuova scheda',
    ['https://www.lamoraassisi.com', 'https://www.ilristorantinodellacarne.it'].every((url) =>
      new RegExp(`<a[^>]*href="${url.replace(/[.]/g, '\\.')}"[^>]*target="_blank"|<a[^>]*target="_blank"[^>]*href="${url.replace(/[.]/g, '\\.')}"`).test(html)
    )
  );
  check('/progetti: riga «Schermata illustrativa» sul pannello del Ristorantino', html.includes('Schermata illustrativa: il pannello vero è privato.'));
  // barra di navigazione: Servizi, Settori, Progetti, Azienda
  const header = home.match(/<header[\s\S]*?<\/header>/)?.[0] || '';
  const posSettori = header.indexOf('>Settori');
  const posProgetti = header.indexOf('href="/progetti"');
  const posAzienda = header.indexOf('href="/azienda"');
  check('Barra: voce Progetti tra Settori e Azienda', posSettori > 0 && posProgetti > posSettori && posAzienda > posProgetti, `${posSettori} ${posProgetti} ${posAzienda}`);
}

// Prompt 36, Parte B: settore Ristorazione e quattro settori
{
  const html = await page('/settori/ristorazione');
  const title = 'Siti web, menù digitale e prenotazioni per ristoranti, pizzerie e trattorie';
  const h1 = 'Siti web e menù digitale per ristoranti, pizzerie e trattorie.';
  check(`/settori/ristorazione, title: "${title}"`, titleOf(html) === title, titleOf(html));
  check(`/settori/ristorazione, h1: "${h1}"`, h1Text(html) === h1, h1Text(html));
  check(
    'Pannello Settori: voce Ristorazione verso /settori/ristorazione',
    /<a[^>]*href="\/settori\/ristorazione"[^>]*>[\s\S]{0,400}?Ristorazione/.test(home)
  );
}
check('Home, h1: "Il vostro sito, collegato a tutto il resto."', headingText(home, 'home-hero-title') === 'Il vostro sito, collegato a tutto il resto.', headingText(home, 'home-hero-title'));
check(
  'Home: etichetta e lead dell\'apertura',
  homeText.includes('( SITI, E-COMMERCE E AUTOMAZIONI · AGRITURISMI, HOTEL, RISTORANTI, CANTINE E FRANTOI )') &&
    homeText.includes('Un dato inserito una volta arriva ovunque serve.')
);
const SECTIONS_28 = [
  ['home-hero-title', 'Il vostro sito, collegato a tutto il resto.'],
  ['home-glance-label', null],
  ['home-piani-title', 'Si parte dal sito. Poi si sale.'],
  ['come-funziona-titolo', 'Oggi ogni programma lavora per conto suo. Con Agria si parlano.'],
  ['home-assistente-title', 'Risponde subito. Decide la reception.'],
  ['home-reparti-title', 'Dove interveniamo, reparto per reparto.'],
  ['selezione-titolo', 'Scegliamo i progetti. E ve lo diciamo subito.'],
  ['come-lavoriamo-titolo', 'Quattro passi. Il primo dura tre minuti.'],
  ['home-team-title', 'Tre persone, a Perugia. Chi progetta è chi costruisce.'],
  ['home-faq-title', 'Le domande che ci fanno prima di firmare.'],
  ['home-news-title', 'Guide pratiche, scritte da chi costruisce.'],
  ['home-chiusura-title', "Ogni sistema che funziona è partito da un'analisi."],
];
const badTitles = SECTIONS_28.filter(([id, text]) => text && headingText(home, id) !== text).map(([id]) => `${id}: "${headingText(home, id)}"`);
check('Home: titoli delle sezioni (bicolori, letti senza i tag)', badTitles.length === 0, badTitles.join(' · '));
const order = SECTIONS_28.map(([id]) => home.indexOf(`id="${id}"`));
check('Home: sezioni nell\'ordine del Prompt 28', order.every((pos, i) => pos > 0 && (i === 0 || pos > order[i - 1])), JSON.stringify(order));
const goneSections = ['Tre aree, un solo sistema.', 'Componete il vostro sistema.', 'Strumenti nostri, in sviluppo.', 'Da Perugia, in tutta Italia', 'Quando serviamo, e quando no.', 'Oggi i vostri dati stanno in sei posti.', 'Fatto da noi', 'Guardate il risultato, per settore.'];
const still = goneSections.filter((t) => homeText.includes(t));
check('Home: le sezioni uscite non ci sono più', still.length === 0, still.join(' · '));
const labels = homeText.match(/\( [A-ZÀ-Ù0-9 ,·'-]+ \)/g) || [];
check('Home: etichette tra parentesi su ogni sezione con etichetta (almeno 8)', labels.length >= 8, labels.join(' '));
check(
  'Home: ancora #come-funziona sullo schema (sezione 5) e #selezione',
  /<section[^>]*id="come-funziona"[^>]*aria-labelledby="come-funziona-titolo"/.test(home) && home.includes('id="selezione"')
);
const faqLd = [...home.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
  try {
    return JSON.parse(m[1])['@graph'] || [];
  } catch {
    return [];
  }
}).find((n) => n['@type'] === 'FAQPage');
check('Home: dati strutturati FAQPage con le sei domande', faqLd?.mainEntity?.length === 6 && faqLd.mainEntity[0].name === 'Dobbiamo cambiare gestionale?');
check(
  'Home: foto del team (1600 e 800 px) con il testo alternativo dei tre nomi',
  home.includes('alt="Matteo Garuzzo, Matteo De Pilla e Alessandro Poponi"') && home.includes('team.jpg') && home.includes('team-800.jpg')
);
const mainSections = [...(home.match(/<main[\s\S]*<\/main>/)?.[0] || '').matchAll(/<section[^>]*class="([^"]*)"[^>]*aria-labelledby="([^"]+)"/g)];
const inkSections = mainSections.filter((m) => m[1].includes('bg-agria-ink')).map((m) => m[2]);
check(
  'Home: fondo ink solo in "L\'assistente al lavoro" e nella chiusura, tra le sezioni a sfondo per classe (l\'apertura ha il suo)',
  inkSections.join() === 'home-assistente-title,home-chiusura-title',
  inkSections.join()
);
const banned = ['passione', 'eccellenza', 'su misura', 'a 360 gradi', 'soluzioni innovative', 'partner ideale', 'giovani e dinamici', 'agenzia', 'la nostra società', 'il nostro staff', 'nessun impegno', 'preventivo gratuito'];
const bannedFound = banned.filter((w) => homeText.toLowerCase().includes(w));
check('Home: nessuna parola vietata', bannedFound.length === 0, bannedFound.join(', '));
check(
  'Barra in cima: "Sito, gestionale e pagamenti che si parlano da soli." con il link a /contatti',
  /Sito, gestionale e pagamenti che si parlano da soli\.(?:<!-- -->)?\s*<a[^>]*href="\/contatti"[^>]*>Vi mostriamo come, sui vostri programmi/.test(home)
);
const contatti = await page('/contatti');
check('/contatti: card "Poi decidete voi", nessun "Nessun impegno"', contatti.includes('Poi decidete voi') && !/nessun impegno/i.test(contatti));

// Prompt 28, Fase B: lista dei problemi, edificio, correzioni della Fase A
check(
  'Home: parole del titolo (sito, e-commerce, gestionale, booking, calendario), nessun "sistema di prenotazione"',
  ['sito,', 'e-commerce,', 'gestionale,', 'booking,', 'calendario,'].every((w) => home.includes(`data-text="${w}"`)) &&
    !home.includes('sistema di prenotazione') &&
    // Prompt 34: «Il vostro prenotazioni» era un errore di concordanza
    !(home.match(/<h1[^>]*id="home-hero-title"[\s\S]*?<\/h1>/)?.[0] || '').includes('prenotazioni,')
);
// Prompt 36: la sezione degli otto problemi («Quante ne riconoscete?») è uscita
// dalla home; i vecchi link /contatti?problemi=… aprono il modulo e il parametro
// si ignora
check(
  'Home: niente più sezione «Quante di queste succedono anche da voi?» (otto schede, ?problemi=)',
  !home.includes('id="home-problemi-title"') &&
    !home.includes('Quante di queste succedono anche da voi?') &&
    !/name="problemi"/.test(home) &&
    !home.includes('permettervele')
);
{
  const res = await get('/contatti?problemi=prenotazioni&problemi=richieste');
  check('/contatti?problemi=…: risponde 200 con il modulo, il parametro si ignora', res.status === 200 && res.html.includes('Richiesta di prima analisi'), res.error || `risponde ${res.status}`);
}
// l'edificio dell'apertura finisce alla base (248: Prompt 30, base che sfuma)
const buildings = (home.match(/<svg[^>]*viewBox="0 44 [0-9]+ (?:256|248)"/g) || []).length;
check('Home: l\'edificio nell\'apertura, nella sezione 4 e nella chiusura', buildings === 3, `${buildings} edifici`);

// Prompt 30: edificio dell'apertura e lista dei problemi
const heroHtml = home.match(/<section[^>]*aria-labelledby="home-hero-title"[\s\S]*?<\/section>/)?.[0] || '';
const heroSvg = heroHtml.match(/<svg[^>]*viewBox="0 44 [0-9]+ 248"[\s\S]*?<\/svg>/)?.[0] || '';
const heroWrap = heroHtml.match(/<div[^>]*data-play[^>]*class="([^"]*)"|<div class="([^"]*)"[^>]*>\s*<div[^>]*>\s*<svg[^>]*viewBox="0 44 [0-9]+ 248"/);
const heroWrapClass = heroWrap ? heroWrap[1] || heroWrap[2] : '';
check(
  "Home: edificio dell'apertura senza linea di terra, a piani in ciclo, nascosto sotto md",
  heroSvg !== '' &&
    !/<line[^>]*y1="292"[^>]*y2="292"/.test(heroSvg) &&
    (heroSvg.match(/data-floor="[0-2]"/g) || []).length === 3 &&
    /(^| )hidden( |$)/.test(heroWrapClass) &&
    /(^| )md:block( |$)/.test(heroWrapClass),
  heroWrapClass
);

// Prompt 28, Fase C: schema, assistente, reparti
const board = home.match(/<div[^>]*id="come-funziona-tavola"[\s\S]*?<\/ul>/)?.[0] || '';
const nodeLabels = ['Sito', 'Portali di prenotazione', 'Fogli di calcolo', 'Pagamenti online', 'Gestionale', 'Email e messaggi'];
check(
  'Home: schema "Come funziona" con i sei riquadri, le righe della sequenza, il centro e la nota',
  nodeLabels.every((t) => board.includes(`>${t}<`)) &&
    board.includes('4 · conferma e promemoria') &&
    homeText.includes('Un unico sistema') &&
    homeText.includes('Ogni collegamento dipende da cosa permettono i programmi che usate')
);
check(
  'Home: assistente con le due finestre, la riga di fantasia e le due card',
  ['SITO DI ESEMPIO · AGRITURISMO DI FANTASIA', 'RICHIESTA PRONTA · DA CONFERMARE', 'laura.esempio@example.com', 'Esempio illustrativo: nomi e contenuti di fantasia.', 'Cosa non fanno, di proposito', 'Tre impegni'].every((t) =>
    homeText.includes(t)
  )
);
check(
  'Home: reparti (Reception, Prenotazioni e vendita, Amministrazione, Ordini) e "Mappiamo insieme il vostro lavoro"',
  ['Reception', 'Prenotazioni e vendita', 'Amministrazione', 'Ordini, per cantine e frantoi', 'Il report settimanale, che arriva da solo.', 'Mappiamo insieme il vostro lavoro'].every((t) =>
    homeText.includes(t)
  )
);
const blog = await page('/blog');
check('/blog: chiusura con "Richiedete la prima analisi"', plain(blog.match(/<main[\s\S]*<\/main>/)?.[0] || '').includes('Richiedete la prima analisi'));

// Prompt 29: rimando breve a "Quando sì, quando no" su tutte e tre le pagine area
for (const path of SERVICES) {
  const html = await page(path);
  check(
    `${path}: rimando breve con il link a /#selezione`,
    html.includes('Non prendiamo progetti che non cambiano il modo di lavorare o di vendere') && html.includes('href="/#selezione"')
  );
}

// Prompt 29: pagine area nella struttura nuova (otto sezioni, etichette, schermate)
const NEW_AREAS = [
  {
    key: 'presence',
    path: '/servizi/digital-presence',
    title: 'Realizzazione siti web per hotel, ristoranti, agriturismi, B&B, cantine, frantoi e aziende agricole',
    h1: 'Realizzazione siti web per hotel, ristoranti, agriturismi, cantine e frantoi.',
    subtitle: 'Il sito che porta clienti, non quello che fa bella figura.',
    sections: [
      ['problemi', 'Tre cose che costano più di un sito nuovo.'],
      ['schermata', "Com'è fatto un sito che prenota."],
      ['costruiamo', 'Quattro cose, in ogni progetto.'],
      ['mestiere', 'Progettato per quello che fate voi.'],
    ],
    closing: 'Raccontateci come vi trovano oggi.',
    screen: ['orvenna.example', 'Il cliente sceglie camera e date da solo, anche alle undici di sera.'],
    old: ['La presenza digitale come infrastruttura commerciale', 'Quattro impianti', 'Core Web Vitals', 'hreflang', 'Design system', 'Made in Italy, leggibile anche fuori'],
  },
  {
    key: 'commerce',
    path: '/servizi/digital-commerce',
    title: 'E-commerce per cantine, frantoi e aziende agricole: vendere vino e olio online',
    h1: 'E-commerce e prenotazioni dirette per cantine, frantoi e strutture ricettive.',
    subtitle: 'Vendete voi, senza passare da nessuno.',
    sections: [
      ['problemi', 'Il margine se ne va prima di arrivare a voi.'],
      ['schermata', "Com'è fatto un negozio che vende da solo."],
      ['costruiamo', "Quattro modi di vendere, uno accanto all'altro."],
      ['mestiere', 'Ogni settore vende in modo diverso.'],
    ],
    closing: 'Raccontateci come vendete oggi.',
    screen: ['calvena.example/shop', 'calvena.example/buoni-regalo', 'Ordini, pagamenti e magazzino si aggiornano da soli.', "L'ordine arriva già registrato, pronto da preparare."],
    old: ["l'AI con cui lavoriamo", 'Alla consegna resta questo'],
  },
  {
    key: 'automation',
    path: '/servizi/digital-automation',
    title: 'Intelligenza artificiale per hotel, ristoranti, agriturismi, cantine e frantoi',
    h1: 'Intelligenza artificiale e automazioni per hotel, ristoranti, agriturismi e cantine.',
    subtitle: 'Il lavoro che si rifà ogni giorno lo fa il sistema.',
    sections: [
      ['problemi', 'Il costo che pagate ogni giorno senza vederlo.'],
      ['schermata', 'Come lavora un assistente.'],
      ['costruiamo', 'Quattro automazioni che cambiano la settimana.'],
      ['mestiere', 'Processi diversi, stesso principio.'],
    ],
    closing: 'Raccontateci una vostra giornata.',
    method: 'Prima si guarda, poi si automatizza.',
    labels: ['( COSA VI COSTA )', '( COME LAVORA )', '( COSA COSTRUIAMO )', '( PER IL VOSTRO MESTIERE )', '( DALLA RICHIESTA ALLA CONSEGNA )', '( DOMANDE FREQUENTI )'],
    screen: ['Orvenna · Agriturismo', 'Richiesta pronta · da confermare', 'La giornata', 'Ogni conferma passa da una persona.', 'Promemoria e richiesta di recensione partono da soli.'],
    old: ['Automatizzare non significa spersonalizzare', "L'AI che implementiamo nei vostri processi", 'Alla consegna resta questo', 'Prima si misura, poi si automatizza'],
  },
];
const LABELS_29 = ['( COSA VI COSTA )', "( COM'È FATTO )", '( COSA COSTRUIAMO )', '( PER IL VOSTRO MESTIERE )', '( DALLA RICHIESTA ALLA CONSEGNA )', '( DOMANDE FREQUENTI )'];
for (const a of NEW_AREAS) {
  const html = await page(a.path);
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] || '';
  const text = plain(main);
  check(`${a.path}, title per Google: "${a.title}"`, titleOf(html) === a.title, titleOf(html));
  check(`${a.path}, h1: "${a.h1}"`, headingText(html, `${a.key}-title`) === a.h1, headingText(html, `${a.key}-title`));
  // Prompt 33: la frase d'effetto di prima, subito sotto l'h1
  const sub = html.match(new RegExp(`id="${a.key}-title"[^>]*>[\\s\\S]*?</h1>\\s*<p[^>]*>([^<]*)</p>`))?.[1];
  check(`${a.path}, sottotitolo sotto l'h1: "${a.subtitle}"`, decode(sub || '') === a.subtitle, sub);
  const ids = [
    `${a.key}-title`,
    ...a.sections.map(([s]) => `${a.key}-${s}-title`),
    'come-lavoriamo-titolo',
    `${a.key}-faq-title`,
    `${a.key}-cta-titolo`,
  ];
  const bad = a.sections.filter(([s, t]) => headingText(html, `${a.key}-${s}-title`) !== t).map(([s]) => `${s}: "${headingText(html, `${a.key}-${s}-title`)}"`);
  const order = ids.map((id) => html.indexOf(`id="${id}"`));
  check(`${a.path}: otto sezioni nell'ordine del Prompt 29, con i titoli nuovi`, bad.length === 0 && order.every((pos, i) => pos > 0 && (i === 0 || pos > order[i - 1])) && headingText(html, `${a.key}-cta-titolo`) === a.closing, bad.join(' · ') || JSON.stringify(order));
  const missingLabels = (a.labels ?? LABELS_29).filter((l) => !text.includes(l));
  check(`${a.path}: etichette tra parentesi sulle sei sezioni (la chiusura senza)`, missingLabels.length === 0, missingLabels.join(' '));
  check(`${a.path}: schermate con il sito inventato, le didascalie e la riga di fantasia`, [...a.screen, 'Esempio illustrativo: nomi e contenuti di fantasia.'].every((t) => text.includes(t)));
  check(
    `${a.path}: i quattro passi della homepage (#come-lavoriamo) e le sei domande nei dati strutturati`,
    html.includes('id="come-lavoriamo"') && ['La richiesta', 'La prima analisi', 'Il progetto', 'Costruzione ed evoluzione'].every((t) => text.includes(t)) && (html.match(/"@type":"Question"/g) || []).length === 6
  );
  const faqPos = html.indexOf(`id="${a.key}-faq-title"`);
  const whenPos = html.indexOf('href="/#selezione"');
  const ctaPos = html.indexOf(`id="${a.key}-cta-titolo"`);
  if (a.method) check(`${a.path}: titolo proprio sopra i quattro passi: "${a.method}"`, headingText(html, 'come-lavoriamo-titolo') === a.method, headingText(html, 'come-lavoriamo-titolo'));
  check(`${a.path}: rimando a /#selezione tra le domande frequenti e la chiusura`, faqPos > 0 && whenPos > faqPos && ctaPos > whenPos);
  const old = a.old.filter((t) => text.includes(t));
  check(`${a.path}: nessun testo della pagina di prima`, old.length === 0, old.join(' · '));
  check(`${a.path}: nessuna fotografia (al loro posto le schermate)`, !/<img\b/.test(main), (main.match(/<img[^>]*src="([^"]+)"/g) || []).join(' '));
}

// Prompt 23: pagine soluzione, contatto rapido nell'header, indicazioni della hero
for (const [path, title] of SOLUTIONS) {
  const html = await page(path);
  check(`${path}, h1: "${title}"`, h(1, title).test(html) && html.includes('id="cosa-non-fa"'));
}
const soluzioni = await get('/soluzioni');
check(
  '/soluzioni rimanda a /servizi (308)',
  soluzioni.status === 308 && soluzioni.location && new URL(soluzioni.location, `${BASE}/`).pathname === '/servizi',
  soluzioni.error || `risponde ${soluzioni.status} verso ${soluzioni.location}`
);
const automation = (await page('/servizi/digital-automation')).match(/<main[\s\S]*<\/main>/)?.[0] || '';
check('/servizi/digital-automation: link alle tre pagine soluzione', SOLUTIONS.every(([path]) => automation.includes(`href="${path}"`)));
const anchors = home.match(/<a\s[^>]*>/g) || [];
check(
  'Header: telefono e WhatsApp con data-analytics e location "header"',
  [
    ['href="tel:', 'phone'],
    ['href="https://wa.me/', 'whatsapp'],
  ].every(([href, event]) =>
    anchors.some((a) => a.includes(href) && a.includes(`data-analytics="${event}"`) && a.includes('data-analytics-location="header"'))
  )
);

// Prompt 24: eroe e banda della home, scritta del logo, barra contatti sotto md
const wordmark = home.match(/aria-label="Agria System, home"[\s\S]*?<span aria-hidden="true" class="leading-none([^"]*)"/)?.[1];
check('Header: scritta "Agria System" visibile anche su mobile', wordmark !== undefined && !wordmark.includes('hidden'));
const headerLinks = anchors.filter((a) => a.includes('data-analytics-location="header"'));
check('Header: telefono e WhatsApp una volta sola (su mobile li porta la barra)', headerLinks.length === 2);
// la barra sta nel layout: si controlla anche su una pagina diversa dalla home
const hrefOf = (a) => a.match(/href="([^"]*)"/)?.[1];
for (const [name, html] of [['Home', home], ['/azienda', azienda]]) {
  const bar = [...html.matchAll(/<a\s[^>]*data-analytics-location="barra_mobile"[^>]*>([\s\S]*?)<\/a>/g)];
  check(
    `${name}: barra contatti con WhatsApp e Chiamateci, stessi recapiti dell'header, spazio riservato sul body`,
    bar.map((m) => m[1].replace(/<[^>]+>/g, '')).join() === 'WhatsApp,Chiamateci' &&
      bar.every((m) => headerLinks.some((a) => hrefOf(a) === hrefOf(m[0]))) &&
      /<body[^>]*class="[^"]*pb-\[var\(--contact-bar\)\]/.test(html)
  );
}

// Poppins non si scarica su nessuna pagina della sitemap (Prompt 23). Un font web
// si scarica solo se un foglio di stile lo dichiara (@font-face, @import) o se
// un <link> lo carica: il controllo fallisce appena Poppins diventa scaricabile,
// anche quando l'ordine dei fogli di stile lo lascerebbe inutilizzato.
// --font-poppins non conta: è il nome storico della variabile del font di sistema.
const paths = [...(await get('/sitemap.xml')).html.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()).pathname);
check('Sitemap: le tre pagine soluzione', SOLUTIONS.every(([path]) => paths.includes(path)));

// /promo: online per chi arriva dalle email, mai nei motori di ricerca né nel sito
const promoPage = await fetch(new URL('/promo', `${BASE}/`), { redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) });
const promoHtml = decode(await promoPage.text());
check(
  '/promo: risponde 200, noindex e nofollow (pagina e intestazione), Referrer-Policy no-referrer',
  promoPage.status === 200 &&
    /<meta name="robots" content="noindex, nofollow"/.test(promoHtml) &&
    promoPage.headers.get('x-robots-tag') === 'noindex, nofollow' &&
    promoPage.headers.get('referrer-policy') === 'no-referrer',
  `risponde ${promoPage.status}`
);
check(
  '/promo: fuori dalla sitemap e senza link dalle pagine del sito',
  !paths.includes('/promo') && !/href="[^"]*\/promo["?]/.test(home)
);
const brochure = await fetch(new URL('/promo/brochure.pdf', `${BASE}/`), { redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) });
check(
  '/promo/brochure.pdf: PDF dal nostro dominio, noindex, e nessun link della pagina verso Agria Commercial',
  brochure.status === 200 &&
    brochure.headers.get('content-type') === 'application/pdf' &&
    brochure.headers.get('x-robots-tag') === 'noindex, nofollow' &&
    promoHtml.includes('href="/promo/brochure.pdf"') &&
    !/<a\b[^>]*href="https:\/\/commercial\./.test(promoHtml),
  `risponde ${brochure.status}`
);
check('/promo: Open Graph con titolo, descrizione e immagine assoluta', ['og:title', 'og:description'].every((p) => promoHtml.includes(`property="${p}"`)) && /property="og:image" content="https:\/\//.test(promoHtml));
const sheets = new Map(); // foglio di stile (o stile in linea) -> { css, pages }
const poppinsLinks = [];
const oldMethod = []; // Prompt 34: il titolo del metodo di /servizi di prima
const threeSectors = []; // Prompt 36: «tre settori», «tre mestieri, non tutti»
for (const path of paths) {
  const html = await page(path);
  if (html.includes('Prima capire, poi costruire')) oldMethod.push(path);
  if (/tre settori|tre mestieri, non tutti/i.test(decode(html.replace(/<[^>]+>/g, ' ')))) threeSectors.push(path);
  for (const tag of html.match(/<link\b[^>]*>/g) || []) {
    const href = tag.match(/\bhref="([^"]*)"/)?.[1] || '';
    if (/poppins/i.test(href)) poppinsLinks.push(`${path}: ${href}`);
    if (!/\brel="stylesheet"/.test(tag)) continue;
    if (!sheets.has(href)) {
      const res = await get(href);
      sheets.set(href, { css: res.status === 200 ? res.html : null, pages: [] });
    }
    sheets.get(href).pages.push(path);
  }
  for (const [, css] of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)) {
    sheets.set(`${path} (stile in linea)`, { css, pages: [path] });
  }
}
check(`Nessuna pagina della sitemap dice ancora «tre settori» o «tre mestieri, non tutti» (${paths.length} pagine)`, paths.length > 0 && threeSectors.length === 0, threeSectors.join(' '));
check(`Nessuna pagina della sitemap dice ancora "Prima capire, poi costruire" (${paths.length} pagine)`, paths.length > 0 && oldMethod.length === 0, oldMethod.join(' '));
const where = (name, { pages }) => `${name} (${pages.length === 1 ? pages[0] : `${pages.length} pagine`})`;
const unreadable = [...sheets].filter(([, s]) => s.css === null).map(([name, s]) => `${where(name, s)} non risponde 200`);
const downloadable = [...sheets]
  .filter(([, s]) => s.css && [...(s.css.match(/@font-face\s*{[^}]*}/g) || []), ...(s.css.match(/@import[^;]*;/g) || [])].some((r) => /poppins/i.test(r)))
  .map(([name, s]) => `${where(name, s)}: @font-face o @import Poppins`);
check(
  `Poppins non si scarica: nessun @font-face, @import o <link> Poppins su ${paths.length} pagine (${sheets.size} fogli di stile)`,
  paths.length > 0 && !unreadable.length && !downloadable.length && !poppinsLinks.length,
  [...unreadable, ...downloadable, ...poppinsLinks].join('\n    ') || 'sitemap vuota o non leggibile'
);
const named = [...sheets]
  .filter(([, s]) => s.css && /poppins/i.test(s.css.replace(/--font-poppins\b/g, '')))
  .map(([name, s]) => where(name, s));
check('Nessun foglio di stile nomina Poppins (--font-poppins è system-ui, sans-serif)', !named.length, named.join('\n    '));

// Indirizzi vecchi: quelli della mappa e delle regole che hanno una regola
// (redirect o "gone")
const candidates = new Set([...GONE, ...Object.keys(REDIRECTS)]);
for (const line of readFileSync(join(ROOT, 'docs/agria/migration-map-v1.md'), 'utf8').split('\n')) {
  if (!line.startsWith('| ') || line.startsWith('|---')) continue;
  for (const cell of line.slice(1, -1).split('|')) {
    const first = cell.trim().split(' ')[0];
    // esclusi i segnaposto della mappa (/proposta/[id], /blog/tag/*): i prefissi hanno già una prova
    if (first.startsWith('/') && !first.startsWith('/en') && !/[[*]/.test(first)) candidates.add(first);
  }
}
for (const prefix of GONE_PREFIXES) {
  candidates.add(prefix.replace(/\/$/, ''));
  candidates.add(`${prefix}prova-sotto-percorso`);
}
const rules = [...candidates]
  .sort()
  .map((path) => [path, resolvePath(path)])
  .filter(([, rule]) => rule);
const gone = rules.filter(([, rule]) => rule.type === 'gone').map(([path]) => path);

// Pagine rimosse
const wrong = [];
for (const path of gone) {
  const res = await get(path);
  if (res.status !== 410) wrong.push(`${path} risponde ${res.status || res.error}`);
}
check(
  `Indirizzi rimossi (mappa, regole e una prova per prefisso): ${gone.length - wrong.length} su ${gone.length} rispondono 410`,
  wrong.length === 0,
  wrong.join('\n    ')
);

// Vecchio dominio, solo sulla produzione vera. Vercel reindirizza ogni host di
// OLD_HOSTS su agriasystem.com, stesso percorso, prima dell'app: i redirect della
// mappa fanno quindi due salti (308 del dominio, 301 dell'app), i 410 uno. Le
// build locali non passano da quel redirect, che va controllato qui: ogni
// indirizzo vecchio arriva in non più di due salti alla destinazione della mappa
// (200) o al 410 previsto.
if (BASE === CANONICAL_ORIGIN) {
  const MAX_HOPS = 2;
  const wrongOld = [];
  for (const host of OLD_HOSTS) {
    for (const [path, rule] of rules) {
      const url = new URL(rule.type === 'redirect' ? rule.to : path, CANONICAL_ORIGIN).href;
      const status = rule.type === 'redirect' ? 200 : 410;
      const end = await follow(`https://${host}${path}`);
      if (end.hops > MAX_HOPS || end.url !== url || end.status !== status) {
        wrongOld.push(
          `${host}${path}: ${end.hops} salti, ${end.status || end.error} su ${end.url} (attesi al più ${MAX_HOPS} salti, ${status} su ${url})`
        );
      }
    }
  }
  check(
    `Vecchio dominio (${OLD_HOSTS.join(', ')}): ${rules.length - gone.length} redirect e ${gone.length} indirizzi rimossi arrivano a destinazione (200 o 410) in al più ${MAX_HOPS} salti`,
    wrongOld.length === 0,
    wrongOld.join('\n    ')
  );
} else {
  console.log(`--  Vecchio dominio: saltato, si controlla solo su ${CANONICAL_ORIGIN}`);
}

const failed = results.filter((ok) => !ok).length;
console.log(`\n${results.length - failed} controlli superati, ${failed} non superati.`);
if (failed) process.exitCode = 1;
