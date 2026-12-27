#!/usr/bin/env node
// =====================================================================
//  Verifica della produzione, in sola lettura (rifacimento 2027, Prompt 38).
//  I testi attesi si leggono dai file dati di content/v2: quando un testo
//  cambia lì, la verifica lo segue senza ritocchi a questo file.
//  Controlla:
//  - ogni pagina dei file dati: 200, <title>, h1, canonical, dati strutturati;
//  - sitemap, robots.txt e /llms.txt;
//  - modulo, WhatsApp e barra in basso su ogni pagina; solo i prezzi di content/v2/prices.js;
//  - statistiche: Vercel Web Analytics sul sito e non su /promo, nessuna
//    traccia di Google Analytics, dell'avviso sui cookie e di HubSpot;
//  - privacy e cookie policy aggiornate (Prompt 38, punto 10);
//  - /promo e la brochure come prima; Poppins non si scarica;
//  - ogni redirect arriva alla destinazione con un solo 301, le pagine
//    rimosse rispondono 410 e dal vecchio dominio ogni indirizzo arriva a
//    destinazione in non più di due salti.
//
//  Uso: node scripts/verifica-produzione.mjs [base]
//       base predefinita: https://agriasystem.com (per una prova in locale o
//       su un'anteprima: node scripts/verifica-produzione.mjs http://localhost:3000;
//       il controllo del vecchio dominio gira solo sulla base di produzione)
//
//  Stampa OK / NO per ogni controllo ed esce con codice 1 se uno non passa.
// =====================================================================

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { CANONICAL_ORIGIN, GONE, GONE_PREFIXES, OLD_HOSTS, REDIRECTS, resolvePath } from '../lib/migration.js';
import { readSitemap } from './sitemap-lettura.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BASE = (process.argv[2] || 'https://agriasystem.com').replace(/\/+$/, '');
const TIMEOUT_MS = 20000;
const data = (name) => import(pathToFileURL(join(ROOT, 'content', 'v2', `${name}.js`)).href);
const [services, sectors, solutions, projects, home, about, contact, site, llms, subs, guides] = await Promise.all(
  ['services', 'sectors', 'solutions', 'projects', 'home', 'about', 'contact', 'site', 'llms', 'subservices', 'guides'].map(data)
);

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

const { prices: startingPrices } = await data('prices');
const published = new Set([...Object.values(startingPrices).map((price) => price.replace(/\s+/g, ' ')), '2 €']);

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

const joined = (title) => (Array.isArray(title) ? title.join(' ') : title);
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
const main = (html) => html.match(/<main[\s\S]*<\/main>/)?.[0] || '';
const ldTypes = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      return (JSON.parse(m[1])['@graph'] || []).flatMap((node) => node['@type']);
    } catch {
      return ['JSON-LD non valido'];
    }
  });
const ldNodes = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((m) => {
    try {
      return JSON.parse(m[1])['@graph'] || [];
    } catch {
      return [];
    }
  });

// Pagine dei file dati: [percorso, title, h1, tipi di dati strutturati attesi]
const PAGES = [
  ['/', `${home.meta.title}`, home.hero.h1, ['WebPage']],
  ['/settori', sectors.index.meta.title, joined(sectors.index.hero.title), ['CollectionPage', 'BreadcrumbList']],
  ...sectors.sectors.map((s) => [sectors.sectorPath(s.slug), s.meta.title, s.hero.h1, ['WebPage', 'BreadcrumbList', 'Service', 'FAQPage']]),
  ['/servizi', services.index.meta.title, joined(services.index.hero.title), ['CollectionPage', 'BreadcrumbList', 'FAQPage']],
  ...services.allServices.map((s) => [services.servicePath(s.slug), s.meta.title, s.hero.h1, ['WebPage', 'BreadcrumbList', 'Service', 'FAQPage']]),
  ...subs.subServices.map((s) => [subs.subServicePath(s), s.meta.title, s.hero.h1, ['WebPage', 'BreadcrumbList', 'Service', 'FAQPage']]),
  ...solutions.solutions.map((s) => [solutions.solutionPath(s.slug), s.meta.title, s.hero.h1, ['WebPage', 'BreadcrumbList', 'Service', 'FAQPage']]),
  ...guides.guides.map((g) => [guides.guidePath(g.slug), g.meta.title, g.hero.h1, ['WebPage', 'BreadcrumbList', 'FAQPage']]),
  ['/progetti', projects.index.meta.title, joined(projects.index.title), ['CollectionPage', 'BreadcrumbList']],
  ...projects.projects.map((p) => [projects.projectPath(p.slug), p.meta.title, p.name, ['WebPage', 'BreadcrumbList', 'CreativeWork']]),
  ['/su-di-noi', about.meta.title, about.hero.h1, ['AboutPage', 'BreadcrumbList', 'Person', 'FAQPage']],
  ['/contatti', contact.meta.title, joined(contact.page.title), ['ContactPage', 'BreadcrumbList', 'FAQPage']],
];

const pages = new Map();
const noForm = [];
const noWhatsapp = [];
const noBar = [];
const prices = [];
const traces = [];
const TRACES = [/googletagmanager\.com/i, /google-analytics\.com/i, /gtag\(/, /analytics_consent/, /hubspot/i, /hs-scripts/i, /hsforms/i, /Preferenze cookie/, /hubspotutk/];
for (const [path, title, h1, types] of PAGES) {
  const html = await page(path);
  // le parole composte stanno in uno <span> che non le spezza (lib/typography.js):
  // per i confronti di testo si tolgono i tag
  pages.set(path, html.replace(/<span class="whitespace-nowrap">([^<]*)<\/span>/g, '$1'));
  const found = ldTypes(html);
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const expected = `${CANONICAL_ORIGIN}${path === '/' ? '' : path}`;
  const problems = [
    titleOf(html) !== title && `title "${titleOf(html)}"`,
    h1Text(html) !== h1 && `h1 "${h1Text(html)}"`,
    (html.match(/<h1[\s>]/g) || []).length !== 1 && 'più di un h1',
    canonical !== expected && `canonical ${canonical}`,
    ...types.filter((type) => !found.includes(type)).map((type) => `manca ${type}`),
    !['Organization', 'WebSite'].every((type) => found.includes(type)) && 'manca Organization o WebSite',
    found.includes('JSON-LD non valido') && 'JSON-LD non valido',
    found.some((type) => /Rating|Review/.test(type)) && 'valutazioni nei dati strutturati',
  ].filter(Boolean);
  check(`${path}: title, h1, canonical e dati strutturati (${types.join(', ')})`, problems.length === 0, problems.join(' · '));
  if (!/<a[^>]*data-form=""[^>]*data-cta="/.test(html) && !/<a[^>]*data-cta="[^"]*"[^>]*data-form/.test(html)) noForm.push(path);
  if (!html.includes(`href="${site.whatsappHref(path).replace(/&/g, '&')}"`) && !decode(html).includes(site.whatsappHref(path))) noWhatsapp.push(path);
  if (!/pb-\[var\(--contact-bar\)\]/.test(html)) noBar.push(path);
  // ammesse solo le cifre di content/v2/prices.js e la marca da bollo
  const amounts = text(main(html)).match(/[\d.,]+\s*€|\beuro\b|\bEUR\b/gi) || [];
  const unknown = amounts.filter((amount) => !published.has(amount.replace(/\s+/g, ' ')));
  if (unknown.length) prices.push(`${path}: ${unknown.join(', ')}`);
  if (TRACES.some((re) => re.test(html))) traces.push(`${path}: ${TRACES.filter((re) => re.test(html)).join(' ')}`);
}
check(`Bottone "Consulenza gratuita" (apre il modulo) su tutte le ${PAGES.length} pagine`, noForm.length === 0, noForm.join(' '));
check('WhatsApp con il messaggio della pagina su tutte le pagine', noWhatsapp.length === 0, noWhatsapp.join(' '));
check('Spazio riservato alla barra in basso sul body, su tutte le pagine', noBar.length === 0, noBar.join(' '));
check('Nelle pagine solo i prezzi di content/v2/prices.js', prices.length === 0, prices.join(' '));
check('Nessuna traccia di Google Analytics, avviso sui cookie o HubSpot nelle pagine', traces.length === 0, traces.join('\n    '));

// Home: WebSite con il nome, Organization con knowsAbout e i tre fondatori;
// nell'indirizzo solo località, provincia e paese (Prompt 39, 4.3)
{
  const nodes = ldNodes(pages.get('/'));
  const website = nodes.find((node) => node['@type'] === 'WebSite');
  const organization = nodes.find((node) => [].concat(node['@type']).includes('Organization'));
  check('Home: dati strutturati WebSite con name "Agria System"', website?.name === 'Agria System');
  check(
    'Home: Organization + ProfessionalService con @id, knowsAbout e tre fondatori con il ruolo',
    organization?.['@id'] === `${CANONICAL_ORIGIN}/#organization` && [].concat(organization['@type']).includes('ProfessionalService') && organization.knowsAbout?.length > 0 && organization.founder?.length === 3 && organization.founder.every((person) => person.name && person.jobTitle)
  );
  const address = organization?.address || {};
  check(
    'Home: indirizzo con sole località, provincia e paese; niente coordinate, mappa né orari',
    address.addressLocality === 'Perugia' && address.addressRegion === 'PG' && address.addressCountry === 'IT' && !address.streetAddress && !address.postalCode && !organization.geo && !organization.hasMap && !organization.openingHours && !organization.openingHoursSpecification
  );
  const homeText = text(main(pages.get('/')));
  const banned = ['passione', 'eccellenza', 'su misura', 'a 360 gradi', 'soluzioni innovative', 'partner ideale', 'giovani e dinamici', 'agenzia', 'la nostra società', 'il nostro staff', 'nessun impegno', 'preventivo gratuito', 'technology company', 'lock-in'];
  // «software su misura» è il nome di un servizio: resta vietato ogni altro «su misura»
  const homeWords = homeText.toLowerCase().replaceAll('software su misura', 'software');
  const bannedFound = banned.filter((word) => homeWords.includes(word));
  check('Home: nessuna parola vietata', bannedFound.length === 0, bannedFound.join(', '));
  check('Home: sottotitolo e titoli delle sezioni dai file dati', [home.hero.sub, joined(home.worlds.title), joined(home.services.title), joined(home.demo.title), home.connect.title, joined(home.method.title), joined(home.projects.title), joined(home.team.title)].every((t) => homeText.includes(t)));
  const homeMain = main(pages.get('/'));
  check('Home: nessuna schermata dei progetti e nessun collegamento ai siti dei clienti', !/\/progetti\/[a-z-]+\/(?:desktop|mobile)-/.test(homeMain) && !projects.projects.some((project) => homeMain.includes(project.url)));
  {
    // megamenu: ogni servizio e ogni sotto-servizio è un collegamento nel documento, su ogni pagina
    const menu = pages.get('/').match(/<header[\s\S]*?<\/header>/)?.[0] || '';
    const wanted = [...services.allServices.map((s) => services.servicePath(s.slug)), ...subs.subServices.map(subs.subServicePath)];
    const missing = wanted.filter((path) => !menu.includes(`href="${path}"`));
    check(`Megamenu: ${wanted.length} pagine di servizio raggiungibili dal menu`, missing.length === 0, missing.join(' '));
  }
  check('Home: avviso che la demo è un esempio, accanto alla demo dell\'assistente', homeText.includes(home.demo.notice));
}

// Condivisione e intestazioni: ogni pagina ha la propria immagine social, che
// risponde come PNG; intestazioni di sicurezza e colore della barra
{
  const images = new Map();
  for (const [path] of PAGES) images.set(path, pages.get(path).match(/<meta property="og:image" content="([^"]*)"/)?.[1] || '');
  const wrong = [];
  for (const [path, url] of images) {
    if (!url.startsWith(`${CANONICAL_ORIGIN}/og/`)) {
      wrong.push(`${path}: ${url}`);
      continue;
    }
    const res = await fetch(new URL(new URL(url).pathname, `${BASE}/`), { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (res.status !== 200 || res.headers.get('content-type') !== 'image/png') wrong.push(`${path}: ${url} risponde ${res.status}`);
    await res.arrayBuffer();
  }
  check(`Immagine social propria su tutte le ${PAGES.length} pagine`, wrong.length === 0 && new Set(images.values()).size === PAGES.length, wrong.join('\n    '));
  const res = await fetch(`${BASE}/`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
  await res.text();
  const expected = { 'x-content-type-options': 'nosniff', 'x-frame-options': 'SAMEORIGIN', 'referrer-policy': 'strict-origin-when-cross-origin' };
  const missing = Object.entries(expected).filter(([name, value]) => res.headers.get(name) !== value).map(([name]) => name);
  check('Intestazioni di sicurezza e nessun x-powered-by', missing.length === 0 && !res.headers.get('x-powered-by'), missing.join(' '));
}

// Risposte dirette, progetti, persone
{
  const missing = [...sectors.sectors.map((s) => [sectors.sectorPath(s.slug), s.answer]), ...services.allServices.map((s) => [services.servicePath(s.slug), s.answer]), ...subs.subServices.map((s) => [subs.subServicePath(s), s.answer]), ...solutions.solutions.map((s) => [solutions.solutionPath(s.slug), s.answer]), ...guides.guides.map((g) => [guides.guidePath(g.slug), g.answer])]
    .filter(([path, answer]) => !text(pages.get(path)).includes(answer.a) || !new RegExp('<h2[^>]*>' + answer.q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</h2>').test(decode(pages.get(path))))
    .map(([path]) => path);
  check('Risposta diretta (domanda in h2 e risposta) su settori, servizi e soluzioni', missing.length === 0, missing.join(' '));
  for (const project of projects.projects) {
    const html = pages.get(projects.projectPath(project.slug));
    check(`${projects.projectPath(project.slug)}: collegamento al sito del cliente e numeri con la fonte`, html.includes(`href="${project.url}"`) && project.facts.filter((fact) => fact.source).every((fact) => text(html).includes(fact.source)));
  }
  const aboutText = text(pages.get('/su-di-noi'));
  check('/su-di-noi: i fondatori con il ruolo', about.founders.people.every((person) => aboutText.includes(person.name) && aboutText.includes(person.role)));
  const contactHtml = pages.get('/contatti');
  check('/contatti: modulo a domande nella pagina, senza calendario e senza indirizzo email', contactHtml.includes('id="modulo"') && text(contactHtml).includes(contact.form.questions.settore.title) && !/meetings\.|calendario/i.test(text(main(contactHtml))) && !/mailto:/.test(main(contactHtml)));
}

// Statistiche: Vercel Web Analytics sul sito. Il componente inserisce lo script
// dal browser: si cerca il file JavaScript del layout che lo contiene, e si
// controlla che ogni pagina lo carichi (e che /promo non lo carichi, più sotto).
// Su Vercel gli indirizzi dei file hanno in coda ?dpl=<deploy>: non fa parte del nome.
const scriptsOf = (html) => [...html.matchAll(/<script[^>]*src="([^"?]+\.js)(?:\?[^"]*)?"/g)].map((m) => m[1]);
const analyticsChunks = [];
for (const src of scriptsOf(pages.get('/'))) {
  const res = await get(src);
  if (res.status === 200 && res.html.includes('/_vercel/insights')) analyticsChunks.push(src);
}
{
  const without = PAGES.map(([path]) => path).filter((path) => !scriptsOf(pages.get(path)).some((src) => analyticsChunks.includes(src)));
  check('Vercel Web Analytics caricato su tutte le pagine del sito', analyticsChunks.length > 0 && without.length === 0, analyticsChunks.length ? without.join(' ') : 'nessun file JavaScript della home contiene /_vercel/insights');
}

// Privacy e cookie policy (Prompt 38, punto 10; le frasi dei Prompt 33, 36 e 37 restano)
{
  const html = decode(await page('/privacy-policy'));
  const t = text(html);
  check('/privacy-policy: "Oltre al primo contatto descritto sopra" e frase introduttiva con le aziende che contattiamo noi', t.includes('Oltre al primo contatto descritto sopra') && t.includes('Come trattiamo i dati di chi visita il sito, di chi ci contatta e delle aziende che contattiamo noi'));
  check('/privacy-policy: Google Maps Platform e Google Workspace tra i fornitori', t.includes('Google Maps Platform (Google Ireland Limited e Google LLC)') && t.includes('e da cui partono le email di primo contatto descritte al punto 3'));
  check('/privacy-policy: Vercel Web Analytics, senza cookie, con il legittimo interesse', t.includes('Vercel Web Analytics (Vercel Inc.)') && t.includes('legittimo interesse a migliorare il sito'));
  check('/privacy-policy: il modulo arriva ad Agria Commercial, su un server di netcup GmbH (Karlsruhe, Germania) nell\'Unione europea', t.includes('Agria Commercial, il nostro gestionale commerciale interno') && t.includes('netcup GmbH (Karlsruhe, Germania)') && t.includes('data center nell\'Unione europea'));
  check('/privacy-policy: nessun Google Analytics, nessun HubSpot, nessuna videocall', !/Google Analytics|HubSpot|videocall|Preferenze cookie/i.test(t));
  // solo il contenuto: il footer nomina gli assistenti AI tra i servizi
  const cookie = text(main(decode(await page('/cookie-policy'))));
  check('/cookie-policy: solo strumenti necessari e reCAPTCHA; nessun Google Analytics, HubSpot, assistente o "Preferenze cookie"', cookie.includes('Google reCAPTCHA') && cookie.includes('Vercel Web Analytics') && !/Google Analytics|HubSpot|assistente|Preferenze cookie|analytics_consent/i.test(cookie));
}

// Blog: gli stessi articoli agli stessi indirizzi, title senza marchio
{
  const blog = await page('/blog');
  const kept = readFileSync(join(ROOT, 'content/blog/kept.js'), 'utf8').match(/'[a-z0-9-]+'/g).map((slug) => slug.slice(1, -1));
  const missing = kept.filter((slug) => !blog.includes(`href="/blog/${slug}"`));
  check(`/blog: i ${kept.length} articoli, agli stessi indirizzi`, kept.length >= 14 && missing.length === 0, missing.join(' '));
  const article = await page(`/blog/${kept[0]}`);
  check(`/blog/${kept[0]}: title senza marchio, dati strutturati BlogPosting e nessun link interno a un indirizzo reindirizzato`, !titleOf(article).includes('| Agria System') && ldTypes(article).includes('BlogPosting') && ![...main(article).matchAll(/href="(\/[^"#?]*)"/g)].some((m) => resolvePath(m[1])));
}

// Sitemap, robots e llms.txt
const paths = (await readSitemap(BASE, async (url) => (await get(new URL(url).pathname)).html)).map((url) => url.pathname);
{
  const missing = PAGES.map(([path]) => path).filter((path) => !paths.includes(path));
  const extra = paths.filter((path) => resolvePath(path) || ['/promo', '/design-system', '/crediti-immagini'].includes(path));
  check(`Sitemap: tutte le ${PAGES.length} pagine dei file dati, nessun indirizzo reindirizzato o noindex`, missing.length === 0 && extra.length === 0, [...missing, ...extra].join(' '));
  const robots = (await get('/robots.txt')).html;
  check('robots.txt: sitemap dichiarata, /api/ escluso', robots.includes(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`) && /Disallow: \/api\//.test(robots));
  const file = await fetch(new URL('/llms.txt', `${BASE}/`), { redirect: 'manual', signal: AbortSignal.timeout(TIMEOUT_MS) });
  const body = await file.text();
  check('/llms.txt: testo dei file dati, come text/plain', file.status === 200 && (file.headers.get('content-type') || '').startsWith('text/plain') && body.trim() === llms.llmsText.trim(), `risponde ${file.status}`);
  const full = await get('/llms-full.txt');
  check('/llms-full.txt: risposte di tutte le pagine', full.status === 200 && services.allServices.every((s) => full.html.includes(s.answer.q)) && guides.guides.every((g) => full.html.includes(g.answer.q)), `risponde ${full.status}`);
  const linked = [...body.matchAll(/\]\((https:\/\/agriasystem\.com[^)]*)\)/g)].map((m) => new URL(m[1]).pathname).filter((path) => path !== '/llms-full.txt' && !paths.includes(path));
  check('/llms.txt: ogni pagina citata è nella sitemap', linked.length === 0, linked.join(' '));
}

// Redirect: una sola risposta 301 verso una pagina che risponde 200
{
  const wrong = [];
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const res = await get(from);
    const location = res.location ? new URL(res.location, `${BASE}/`).pathname : null;
    if (res.status !== 301 || location !== to) {
      wrong.push(`${from}: ${res.status} → ${res.location} (atteso 301 → ${to})`);
      continue;
    }
    if (resolvePath(to)) wrong.push(`${from} → ${to}: la destinazione ha una regola (catena)`);
    const end = pages.has(to) ? { status: 200 } : await get(to);
    if (end.status !== 200) wrong.push(`${from} → ${to}: la destinazione risponde ${end.status}`);
  }
  check(`Redirect: ${Object.keys(REDIRECTS).length} regole, ognuna con un solo 301 verso una pagina che risponde 200`, wrong.length === 0, wrong.join('\n    '));
  const soluzioni = await get('/soluzioni');
  check('/soluzioni: redirect permanente a /servizi', [301, 308].includes(soluzioni.status) && new URL(soluzioni.location || '/', `${BASE}/`).pathname === '/servizi', `${soluzioni.status} → ${soluzioni.location}`);
}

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
  !paths.includes('/promo') && ![...pages.values()].some((html) => /href="[^"]*\/promo["?]/.test(html))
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
check('/promo: nessuna statistica (né Vercel Web Analytics né altro) e nessun cookie impostato', !scriptsOf(promoHtml).some((src) => analyticsChunks.includes(src)) && !/googletagmanager|google-analytics|hubspot/i.test(promoHtml) && !promoPage.headers.get('set-cookie'));
const sheets = new Map(); // foglio di stile (o stile in linea) -> { css, pages }
const poppinsLinks = [];
for (const path of paths) {
  const html = pages.get(path) ?? (await page(path));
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
