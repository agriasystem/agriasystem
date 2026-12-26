// =====================================================================
//  Campi obbligatori dei file dati v2 (Prompt 38, punto 5.1). Lanciato da
//  `npm run verify:copy` (scripts/verify-copy.mjs) quando gira su tutto il
//  contenuto. Controlla che ogni servizio, settore, soluzione e progetto abbia
//  i campi che i modelli di pagina usano, che title e description non siano
//  doppi o troppo lunghi, e che ogni percorso citato esista.
//  I dati ancora da ricevere ("[DATO DA INSERIRE: ...]") sono elencati come
//  avvisi: i modelli non li mostrano.
// =====================================================================

import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const load = (name) => import(pathToFileURL(join(ROOT, 'content', 'v2', `${name}.js`)).href);

const REQUIRED = {
  service: ['slug', 'key', 'label', 'title', 'icon', 'result', 'goal', 'updated', 'meta.title', 'meta.description', 'hero.h1', 'hero.sub', 'answer.q', 'answer.a', 'economics.title', 'economics.text', 'audience', 'flow.title', 'flow.steps', 'benefits.title', 'benefits.items', 'care.label', 'care.text', 'faq'],
  care: ['slug', 'key', 'label', 'title', 'icon', 'result', 'goal', 'updated', 'meta.title', 'meta.description', 'hero.h1', 'hero.sub', 'answer.q', 'answer.a', 'economics.title', 'economics.text', 'plans.title', 'plans.items', 'all.items', 'how.steps', 'faq'],
  sector: ['slug', 'key', 'name', 'label', 'icon', 'menuLine', 'cardLine', 'clients', 'formSector', 'updated', 'meta.title', 'meta.description', 'hero.h1', 'hero.sub', 'answer.q', 'answer.a', 'economics.title', 'economics.text', 'problems', 'flow.title', 'flow.steps', 'benefits.title', 'benefits.items', 'schema.serviceType', 'schema.audience', 'services.title', 'services.items', 'faq.title', 'faq.items', 'photo'],
  solution: ['slug', 'key', 'title', 'crumb', 'line', 'icon', 'updated', 'meta.title', 'meta.description', 'hero.h1', 'hero.sub', 'answer.q', 'answer.a', 'economics.title', 'economics.text', 'steps', 'benefits', 'serviceType', 'sectors.text', 'sectors.links', 'example.text', 'faq'],
  subService: ['slug', 'parent', 'key', 'title', 'line', 'icon', 'updated', 'goal', 'serviceType', 'meta.title', 'meta.description', 'hero.h1', 'hero.sub', 'scene.type', 'scene.tone', 'answer.q', 'answer.a', 'economics.title', 'economics.text', 'includes.title', 'includes.items', 'steps', 'uses', 'advice.title', 'advice.text', 'faq'],
  project: ['slug', 'key', 'name', 'place', 'sector', 'label', 'url', 'domain', 'business.type', 'business.name', 'tags', 'menuLine', 'card.title', 'card.text', 'card.image.src', 'card.image.alt', 'meta.title', 'meta.description', 'intro', 'cover.src', 'cover.alt', 'manifesto', 'done', 'facts', 'updated', 'tour.points'],
};

export async function verifyFields() {
  const errors = [];
  const warnings = [];
  const [services, sectors, solutions, projects, home, about, contact, site, subs, art, guides] = await Promise.all(
    ['services', 'sectors', 'solutions', 'projects', 'home', 'about', 'contact', 'site', 'subservices', 'illustrations', 'guides'].map(load)
  );
  const { SECTORS, SERVICES } = await import(pathToFileURL(join(ROOT, 'lib', 'contact', 'fields.js')).href);

  const get = (object, path) => path.split('.').reduce((value, key) => (value == null ? value : value[key]), object);
  const empty = (value) => value == null || value === '' || (Array.isArray(value) && value.length === 0);
  const need = (kind, item) => {
    for (const path of REQUIRED[kind]) if (empty(get(item, path))) errors.push(`${kind} "${item.slug || item.key}": manca ${path}`);
  };

  services.services.forEach((item) => need('service', item));
  need('care', services.care);
  sectors.sectors.forEach((item) => need('sector', item));
  solutions.solutions.forEach((item) => need('solution', item));
  projects.projects.forEach((item) => need('project', item));
  subs.subServices.forEach((item) => need('subService', item));

  // riferimenti tra i file
  const serviceSlugs = new Set(services.allServices.map((s) => s.slug));
  const sectorSlugs = new Set(sectors.sectors.map((s) => s.slug));
  const solutionSlugs = new Set(solutions.solutions.map((s) => s.slug));
  const projectKeys = new Set(projects.projects.map((p) => p.key));
  const sectorValues = new Set(SECTORS.map((s) => s.value));
  const goalValues = new Set(SERVICES.map((s) => s.value));
  for (const s of services.allServices) {
    if (!goalValues.has(s.goal)) errors.push(`service "${s.slug}": goal "${s.goal}" non è un valore del modulo`);
    if (s.project && !projectKeys.has(s.project)) errors.push(`service "${s.slug}": progetto "${s.project}" inesistente`);
  }
  for (const s of subs.subServices) {
    if (!serviceSlugs.has(s.parent)) errors.push(`subService "${s.slug}": servizio "${s.parent}" inesistente`);
    if (!goalValues.has(s.goal)) errors.push(`subService "${s.slug}": goal "${s.goal}" non è un valore del modulo`);
    if (s.steps.length !== 4) errors.push(`subService "${s.slug}": servono quattro passi`);
  }
  for (const s of sectors.sectors) {
    if (!sectorValues.has(s.formSector)) errors.push(`sector "${s.slug}": formSector "${s.formSector}" non è un valore del modulo`);
    if (s.project && !projectKeys.has(s.project)) errors.push(`sector "${s.slug}": progetto "${s.project}" inesistente`);
    for (const item of s.services.items) if (!serviceSlugs.has(item.service)) errors.push(`sector "${s.slug}": servizio "${item.service}" inesistente`);
    for (const slug of s.services.solutions || []) if (!solutionSlugs.has(slug)) errors.push(`sector "${s.slug}": soluzione "${slug}" inesistente`);
  }
  for (const s of solutions.solutions) {
    for (const step of s.steps) if (step.service && !serviceSlugs.has(step.service)) errors.push(`solution "${s.slug}": servizio "${step.service}" inesistente`);
    for (const slug of s.sectors.links) if (!sectorSlugs.has(slug)) errors.push(`solution "${s.slug}": settore "${slug}" inesistente`);
    if (s.form?.sector && !sectorValues.has(s.form.sector)) errors.push(`solution "${s.slug}": form.sector non è un valore del modulo`);
    if (s.form?.goal && !goalValues.has(s.form.goal)) errors.push(`solution "${s.slug}": form.goal non è un valore del modulo`);
  }
  for (const p of projects.projects) if (!sectorSlugs.has(p.sector)) errors.push(`project "${p.slug}": settore "${p.sector}" inesistente`);

  // guide: ogni riga del confronto ha una cella per colonna
  for (const g of guides.guides) {
    for (const row of g.table.rows) if (row.cells.length !== g.table.columns.length || row.cells.some(empty)) errors.push(`guides.js: «${row.name}» non ha tutte le celle`);
    if (g.steps.steps.length !== 4) errors.push(`guides.js: «${g.slug}» deve avere quattro passi`);
  }

  // ogni pagina servizio ha i suoi esempi illustrati
  for (const s of [...services.allServices, ...subs.subServices]) {
    const scenes = art.illustrations[s.slug];
    const wanted = [scenes?.problem, scenes?.feature?.scene, s.parent ? s.scene : scenes?.hero];
    if (wanted.some((scene) => !scene?.type || !scene?.tone) || !scenes.feature.title || !scenes.feature.text) errors.push(`illustrations.js: esempi incompleti per "${s.slug}"`);
  }

  // ogni pagina ha il suo messaggio WhatsApp
  const paths = [
    '/', '/settori', '/servizi', '/progetti', '/su-di-noi', '/contatti', '/blog',
    ...services.allServices.map((s) => services.servicePath(s.slug)),
    ...subs.subServices.map(subs.subServicePath),
    ...sectors.sectors.map((s) => sectors.sectorPath(s.slug)),
    ...solutions.solutions.map((s) => solutions.solutionPath(s.slug)),
    ...projects.projects.map((p) => projects.projectPath(p.slug)),
    ...guides.guides.map((g) => guides.guidePath(g.slug)),
  ];
  for (const path of paths) if (!site.contact.whatsappPages[path]) errors.push(`site.js: manca il messaggio WhatsApp per ${path}`);
  for (const path of Object.keys(site.contact.whatsappPages)) if (!paths.includes(path)) errors.push(`site.js: messaggio WhatsApp per una pagina che non esiste (${path})`);

  // collegamenti interni dei sotto-servizi e delle voci del menu
  const known = new Set(paths);
  const inner = [home.connect.link?.href, home.villa.link?.href, ...guides.guides.flatMap((g) => g.table.rows.map((row) => row.href?.href)), ...subs.subServices.flatMap((s) => [s.advice.link?.href, s.proof?.link?.href]), ...Object.values(subs.menuExtras).flat().map((e) => e.href)].filter(Boolean);
  for (const href of inner) if (!known.has(href)) errors.push(`collegamento a una pagina che non esiste (${href})`);

  // title e description: presenti, non doppi, lunghezza
  const metas = [
    ['/', home.meta], ['/su-di-noi', about.meta], ['/contatti', contact.meta],
    ['/settori', sectors.index.meta], ['/servizi', services.index.meta], ['/progetti', projects.index.meta],
    ...services.allServices.map((s) => [services.servicePath(s.slug), s.meta]),
    ...subs.subServices.map((s) => [subs.subServicePath(s), s.meta]),
    ...sectors.sectors.map((s) => [sectors.sectorPath(s.slug), s.meta]),
    ...solutions.solutions.map((s) => [solutions.solutionPath(s.slug), s.meta]),
    ...projects.projects.map((p) => [projects.projectPath(p.slug), p.meta]),
    ...guides.guides.map((g) => [guides.guidePath(g.slug), g.meta]),
  ];
  const seen = { title: new Map(), description: new Map() };
  for (const [path, meta] of metas) {
    for (const field of ['title', 'description']) {
      const value = meta?.[field];
      if (!value) {
        errors.push(`${path}: manca meta.${field}`);
        continue;
      }
      if (seen[field].has(value)) errors.push(`${path}: meta.${field} uguale a ${seen[field].get(value)}`);
      seen[field].set(value, path);
    }
    const bare = (meta?.title || '').replace(/ \| Agria System$/, '');
    if (bare.length > (path === '/' ? 64 : 48)) warnings.push(`${path}: title di ${bare.length} caratteri prima del marchio (oltre ${path === '/' ? 64 : 48})`);
    if (meta?.description && (meta.description.length > 160 || meta.description.length < 120)) warnings.push(`${path}: description di ${meta.description.length} caratteri (fuori da 120-160)`);
  }

  // risposte dirette: 40-60 parole
  const answers = [...services.allServices, ...subs.subServices, ...sectors.sectors, ...solutions.solutions, ...guides.guides].map((item) => [item.slug, item.answer?.a || '']);
  for (const [slug, text] of answers) {
    const words = text.split(/\s+/).filter(Boolean).length;
    if (words < 40 || words > 60) warnings.push(`${slug}: risposta diretta di ${words} parole (fuori da 40-60)`);
  }

  // dati ancora da ricevere
  const dir = join(ROOT, 'content', 'v2');
  for (const file of readdirSync(dir)) {
    readFileSync(join(dir, file), 'utf8')
      .split('\n')
      .forEach((line, i) => {
        for (const m of line.matchAll(/\[DATO DA INSERIRE: ([^\]]+)\]/g)) warnings.push(`content/v2/${file}:${i + 1}  dato da inserire: ${m[1]}`);
      });
  }
  return { errors, warnings };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { errors, warnings } = await verifyFields();
  for (const w of warnings) console.log(`avviso  ${w}`);
  for (const e of errors) console.log(`ERRORE  ${e}`);
  console.log(`Campi obbligatori: ${errors.length} errori · ${warnings.length} avvisi`);
  if (errors.length) process.exitCode = 1;
}
