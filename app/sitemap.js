import { KEPT_POSTS } from '@/content/blog/kept';
import { legalPages } from '@/content/agria/legale';
import { getPost } from '@/lib/data';
import { SITE_URL } from '@/lib/seo';
import * as home from '@/content/v2/home';
import * as about from '@/content/v2/about';
import * as contactPage from '@/content/v2/contact';
import { sectors, sectorPath, index as sectorsIndex } from '@/content/v2/sectors';
import { allServices, servicePath, index as servicesIndex } from '@/content/v2/services';
import { subServices, subServicePath } from '@/content/v2/subservices';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { projects, projectPath, index as projectsIndex } from '@/content/v2/projects';

// Sitemap: solo indirizzi indicizzabili (esclusi redirect, 410 e pagine noindex:
// /crediti-immagini, /promo, /design-system). Ogni pagina ha la data
// dell'ultimo cambiamento reale del suo contenuto: il campo `updated` del suo
// file dati in content/v2, da aggiornare A MANO quando cambia il testo, non a
// ogni deploy. Articoli e pagine legali prendono la data dal loro contenuto.
// L'indice del blog cambia quando esce o si aggiorna un articolo.
const postDates = KEPT_POSTS.map((slug) => getPost(slug))
  .filter(Boolean)
  .map((post) => post.updated || post.date)
  .sort();

const PAGES = [
  ['/', 1.0, home.updated],
  ['/settori', 0.8, sectorsIndex.updated],
  ...sectors.map((sector) => [sectorPath(sector.slug), 0.9, sector.updated]),
  ['/servizi', 0.9, servicesIndex.updated],
  ...allServices.map((service) => [servicePath(service.slug), 0.9, service.updated]),
  ...subServices.map((item) => [subServicePath(item), 0.8, item.updated]),
  ...solutions.map((solution) => [solutionPath(solution.slug), 0.8, solution.updated]),
  ['/progetti', 0.8, projectsIndex.updated],
  ...projects.map((project) => [projectPath(project.slug), 0.8, project.updated]),
  ['/su-di-noi', 0.7, about.updated],
  ['/contatti', 0.7, contactPage.updated],
  ['/blog', 0.6, postDates[postDates.length - 1]],
];

export default function sitemap() {
  const pages = PAGES.map(([path, priority, updated]) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified: new Date(updated),
    priority,
  }));
  const posts = KEPT_POSTS.map((slug) => getPost(slug))
    .filter(Boolean)
    .map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated || post.date),
      priority: 0.6,
    }));
  // privacy, cookie, termini, note legali: ognuna con la data del suo ultimo cambiamento
  const legal = Object.values(legalPages).map((page) => ({
    url: `${SITE_URL}${page.meta.path}`,
    lastModified: new Date(page.updated),
    priority: 0.2,
  }));
  return [...pages, ...posts, ...legal];
}
