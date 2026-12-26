import { KEPT_POSTS } from '@/content/blog/kept';
import { legalPages } from '@/content/agria/legale';
import { getPost } from '@/lib/data';
import { SITE_URL } from '@/lib/seo';
import * as home from '@/content/v2/home';
import * as about from '@/content/v2/about';
import * as contactPage from '@/content/v2/contact';
import { guides, guidePath } from '@/content/v2/guides';
import { sectors, sectorPath, index as sectorsIndex } from '@/content/v2/sectors';
import { allServices, servicePath, index as servicesIndex } from '@/content/v2/services';
import { subServices, subServicePath } from '@/content/v2/subservices';
import { solutions, solutionPath } from '@/content/v2/solutions';
import { projects, projectPath, index as projectsIndex } from '@/content/v2/projects';

// =====================================================================
//  Sitemap: /sitemap.xml è l'indice, con un file per tipo di pagina. Search
//  Console e Bing mostrano così la copertura di ogni gruppo separatamente.
//  Solo indirizzi indicizzabili (esclusi redirect, 410 e pagine noindex:
//  /crediti-immagini, /promo, /design-system). Ogni pagina ha la data
//  dell'ultimo cambiamento reale del suo contenuto: il campo `updated` del suo
//  file dati in content/v2, da aggiornare A MANO quando cambia il testo, non a
//  ogni deploy. Niente priority e changefreq: Google li ignora.
//  Serviti da app/sitemap.xml/route.js e app/sitemap-<gruppo>.xml/route.js.
// =====================================================================
const posts = KEPT_POSTS.map((slug) => getPost(slug)).filter(Boolean);
const postDate = (post) => post.updated || post.date;
const latest = (dates) => [...dates].sort().at(-1);

/** @type {Record<string, [string, string][]>} gruppo → [percorso, data] */
export const SITEMAPS = {
  pages: [
    ['/', home.updated],
    ...guides.map((guide) => [guidePath(guide.slug), guide.updated]),
    ['/su-di-noi', about.updated],
    ['/contatti', contactPage.updated],
    ...Object.values(legalPages).map((page) => [page.meta.path, page.updated]),
  ],
  services: [
    ['/servizi', servicesIndex.updated],
    ...allServices.map((service) => [servicePath(service.slug), service.updated]),
    ...subServices.map((item) => [subServicePath(item), item.updated]),
    ...solutions.map((solution) => [solutionPath(solution.slug), solution.updated]),
  ],
  sectors: [['/settori', sectorsIndex.updated], ...sectors.map((sector) => [sectorPath(sector.slug), sector.updated])],
  cases: [['/progetti', projectsIndex.updated], ...projects.map((project) => [projectPath(project.slug), project.updated])],
  blog: [['/blog', latest(posts.map(postDate))], ...posts.map((post) => [`/blog/${post.slug}`, postDate(post)])],
};

const iso = (date) => new Date(date).toISOString().slice(0, 10);
const HEAD = '<?xml version="1.0" encoding="UTF-8"?>\n';
const NS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"';
const respond = (xml) => new Response(HEAD + xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=0, must-revalidate' } });

export function sitemapIndex() {
  const items = Object.entries(SITEMAPS).map(([group, pages]) => `  <sitemap>\n    <loc>${SITE_URL}/sitemap-${group}.xml</loc>\n    <lastmod>${iso(latest(pages.map(([, date]) => date)))}</lastmod>\n  </sitemap>`);
  return respond(`<sitemapindex ${NS}>\n${items.join('\n')}\n</sitemapindex>\n`);
}

export function sitemapGroup(group) {
  const items = SITEMAPS[group].map(([path, date]) => `  <url>\n    <loc>${SITE_URL}${path === '/' ? '' : path}</loc>\n    <lastmod>${iso(date)}</lastmod>\n  </url>`);
  return respond(`<urlset ${NS}>\n${items.join('\n')}\n</urlset>\n`);
}
