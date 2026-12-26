// Lettura della sitemap per gli script di controllo: accetta sia un file unico
// sia un indice, di cui apre ogni file sullo stesso sito che si sta provando
// (gli indirizzi scritti nell'indice sono sempre quelli di produzione).
const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1].trim()));

export async function readSitemap(base, load = async (url) => (await fetch(url)).text()) {
  const root = base.replace(/\/$/, '');
  const xml = await load(`${root}/sitemap.xml`);
  if (!/<sitemapindex\b/.test(xml)) return locs(xml);
  const files = await Promise.all(locs(xml).map((file) => load(`${root}${file.pathname}`)));
  return files.flatMap(locs);
}
