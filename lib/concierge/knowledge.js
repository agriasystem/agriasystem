// Archivio del concierge: raccoglie le domande e risposte approvate dai file dati
// delle pagine, più quelle di content/v2/concierge.js. Si legge solo lato server,
// durante la build (app/concierge/risposte.json). Chi cambia una risposta in una
// pagina la cambia anche qui, senza toccare altro.
import * as home from '@/content/v2/home';
import * as about from '@/content/v2/about';
import { page as contactPage } from '@/content/v2/contact';
import { allServices, servicePath } from '@/content/v2/services';
import { subServices, subServicePath } from '@/content/v2/subservices';
import { sectors, sectorPath } from '@/content/v2/sectors';
import { guidePath, guides } from '@/content/v2/guides';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { aliases, answers, suggested } from '@/content/v2/concierge';

const list = (faq) => (Array.isArray(faq) ? faq : faq?.items || []);

// q domanda, a risposta, p pagina da cui viene, l nome della pagina (e argomento),
// k altri modi di chiederlo
export function knowledge() {
  const entries = answers.map(({ q, a, href, ask }) => ({ q, a, ...(href ? { p: href } : {}), k: ask }));
  const add = (items, path, label) => items.filter(Boolean).forEach(({ q, a }) => entries.push({ q, a, p: path, ...(label ? { l: label } : {}) }));

  add(list(home.faq), '/');
  add(list(about.faq), '/su-di-noi', 'Su di noi');
  add(list(contactPage.faq), '/contatti', 'Contatti');
  allServices.forEach((s) => add([s.answer, ...list(s.faq)], servicePath(s.slug), s.title));
  subServices.forEach((s) => add([s.answer, ...list(s.faq)], subServicePath(s), s.title));
  sectors.forEach((s) => add([s.answer, ...list(s.faq)], sectorPath(s.slug), s.name));
  solutions.forEach((s) => add([s.answer, ...list(s.faq)], solutionPath(s.slug), s.title));
  guides.forEach((g) => add([g.answer, ...list(g.faq)], guidePath(g.slug), g.crumb));

  // stessa domanda in due pagine: resta la prima
  const seen = new Set();
  const unique = entries.filter(({ q }) => !seen.has(q) && seen.add(q));
  Object.entries(aliases).forEach(([q, asks]) => {
    const entry = unique.find((item) => item.q === q);
    if (!entry) throw new Error(`Concierge: la domanda "${q}" non è in archivio`);
    entry.k = asks;
  });
  return unique;
}

// Ogni domanda proposta deve esistere in archivio: altrimenti la build si ferma.
export function suggestions(entries) {
  Object.entries(suggested).forEach(([path, questions]) =>
    questions.forEach((q) => {
      if (!entries.some((entry) => entry.q === q)) throw new Error(`Concierge, ${path}: la domanda proposta "${q}" non è in archivio`);
    })
  );
  return suggested;
}
