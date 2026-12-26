import { sitemapIndex } from '@/lib/sitemap';

// /sitemap.xml: indice dei file di lib/sitemap.js. Statico, generato alla build.
export const dynamic = 'force-static';
export const GET = () => sitemapIndex();
