import { llmsText } from '@/content/v2/llms';
import { page as contactPage } from '@/content/v2/contact';
import * as about from '@/content/v2/about';
import { allServices, servicePath } from '@/content/v2/services';
import { subServicePath, subServicesOf } from '@/content/v2/subservices';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { sectors, sectorPath } from '@/content/v2/sectors';
import { guides, guidePath } from '@/content/v2/guides';
import { projects, projectPath } from '@/content/v2/projects';
import { SITE_URL } from '@/lib/seo';

// =====================================================================
//  /llms-full.txt: lo stesso contenuto di /llms.txt seguito dalle risposte di
//  tutte le pagine, in un solo documento Markdown. Si compone dai file dati di
//  content/v2: chi cambia una risposta in una pagina la cambia anche qui.
//  Solo testi già visibili sul sito, nessun contenuto riservato alle macchine.
// =====================================================================
const list = (faq) => (Array.isArray(faq) ? faq : faq?.items || []).filter((item) => !/\[DATO DA INSERIRE/.test(item.a));
const bullets = (items = []) => items.map((item) => `- ${item}`).join('\n');
const qa = (items) => items.map((item) => `**${item.q}**\n${item.a}`).join('\n\n');
const steps = (items = []) => items.map((item, i) => `${i + 1}. ${item.title}: ${item.text}`).join('\n');
const text = (value) => [].concat(value).join(' ');

const page = ({ level = 3, title, path, parts }) => [`${'#'.repeat(level)} ${title}`, `Pagina: ${SITE_URL}${path}`, ...parts.filter(Boolean)].join('\n\n');

const service = (item, path, level) =>
  page({
    level,
    title: item.title,
    path,
    parts: [
      `**${item.answer.q}**\n${item.answer.a}`,
      item.includes?.items && `Che cosa può comprendere:\n${bullets(item.includes.items)}`,
      item.levels?.items && `Livelli:\n${bullets(item.levels.items.filter((l) => l.text).map((l) => `${l.title}. ${l.text}`))}`,
      item.steps && `Come si svolge:\n${steps(item.steps)}`,
      item.benefits && `Vantaggi:\n${bullets(Array.isArray(item.benefits) ? item.benefits : item.benefits.items)}`,
      item.advice && `${item.advice.title}: ${item.advice.text}`,
      qa(list(item.faq)),
    ],
  });

export const llmsFullText = [
  llmsText.trim(),
  '# Le pagine per esteso',
  '## Servizi, pagina per pagina',
  ...allServices.flatMap((item) => [service(item, servicePath(item.slug), 3), ...subServicesOf(item.slug).map((sub) => service(sub, subServicePath(sub), 4))]),
  '## Soluzioni, pagina per pagina',
  ...solutions.map((item) => service(item, solutionPath(item.slug), 3)),
  '## Settori, pagina per pagina',
  ...sectors.map((item) =>
    page({ title: item.name, path: sectorPath(item.slug), parts: [`Clienti: ${item.clients}`, `**${item.answer.q}**\n${item.answer.a}`, `${text(item.economics.title)}. ${item.economics.text}`, qa(list(item.faq))] })
  ),
  '## Prima di decidere, pagina per pagina',
  ...guides.map((guide) =>
    page({
      title: guide.crumb,
      path: guidePath(guide.slug),
      parts: [`**${guide.answer.q}**\n${guide.answer.a}`, ...guide.table.rows.map((row) => `**${row.name}**\n${guide.table.columns.map((column, i) => `- ${column}: ${row.cells[i]}`).join('\n')}`), steps(guide.steps.steps), qa(guide.faq)],
    })
  ),
  '## Progetti, pagina per pagina',
  ...projects.map((project) => page({ title: `${project.name}, ${project.place}`, path: projectPath(project.slug), parts: [project.intro, ...(project.caso || []).map((step) => `**${step.title}**\n${step.text}`), `Sito: ${project.url}`] })),
  '## Domande sull\'azienda e sul primo contatto',
  qa([...list(about.faq), ...list(contactPage.faq)]),
].join('\n\n') + '\n';
