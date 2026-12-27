// =====================================================================
//  Immagini social (1200×630), una per pagina: marchio, etichetta e titolo
//  della pagina. Le disegna app/og/[...slug]/route.jsx alla build, quindi
//  seguono i testi da sole. Gli articoli del blog usano la loro foto o, se
//  hanno la copertina disegnata, un'immagine con il titolo; le pagine legali l'immagine predefinita (OG_IMAGE in lib/seo.js).
// =====================================================================

import * as home from '@/content/v2/home';
import * as about from '@/content/v2/about';
import { page as contact } from '@/content/v2/contact';
import { index as sectorsIndex, sectorPath, sectors } from '@/content/v2/sectors';
import { allServices, index as servicesIndex, servicePath } from '@/content/v2/services';
import { subServicePath, subServices } from '@/content/v2/subservices';
import { solutionPath, solutions } from '@/content/v2/solutions';
import { index as projectsIndex, projectPath, projects } from '@/content/v2/projects';
import { guidePath, guides } from '@/content/v2/guides';
import { KEPT_POSTS } from '@/content/blog/kept';
import { getPost } from '@/lib/data';

const join = (title) => (Array.isArray(title) ? title.join(' ') : title);

/** @type {[string, string, string][]} percorso, etichetta, titolo */
const PAGES = [
  ['/', 'Siti, software e AI', home.hero.h1],
  ['/settori', 'Settori', join(sectorsIndex.hero.title)],
  ...sectors.map((item) => [sectorPath(item.slug), item.name, item.hero.h1]),
  ['/servizi', 'Servizi', join(servicesIndex.hero.title)],
  ...allServices.map((item) => [servicePath(item.slug), item.title, item.hero.h1]),
  ...subServices.map((item) => [subServicePath(item), item.title, item.hero.h1]),
  ...solutions.map((item) => [solutionPath(item.slug), 'Soluzioni', item.hero.h1]),
  ...guides.map((item) => [guidePath(item.slug), item.crumb, item.hero.h1]),
  ['/progetti', 'Progetti', join(projectsIndex.title)],
  ...projects.map((item) => [projectPath(item.slug), item.name, item.card.title]),
  ['/su-di-noi', 'Su di noi', about.hero.h1],
  ['/contatti', 'Consulenza gratuita', join(contact.title)],
  ['/blog', 'Blog', 'Guide per strutture ricettive, ristoranti, cantine e frantoi'],
  ...KEPT_POSTS.map(getPost).filter((post) => post && !post.featuredImage).map((post) => [`/blog/${post.slug}`, post.category, post.title]),
];

const file = (path) => `${path === '/' ? '/home' : path}.png`;
export const ogPages = PAGES.map(([path, label, title]) => ({ path, label, title, slug: file(path).slice(1).split('/') }));
const paths = new Set(PAGES.map(([path]) => path));

// Indirizzo dell'immagine di una pagina, o null se usa quella predefinita
export const ogImagePath = (path) => (paths.has(path) ? `/og${file(path)}` : null);
