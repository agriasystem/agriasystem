// Dopo la build: scrive in ogni pagina statica una Content-Security-Policy con le
// impronte SHA-256 dei suoi script in linea (lib/csp.js spiega perché). Va lanciato
// da `npm run build`, dopo `next build`: lavora sui file che poi vanno online.
//  - next start li legge da .next/server/app;
//  - su Vercel il confezionamento avviene dentro next build e le pagine sono già in
//    .next/output/functions (<pagina>.prerender-fallback.html); 404 e 500 in
//    .next/output/static.
// Se una sola pagina statica resta senza policy, la build si ferma.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const { pagePolicy } = createRequire(import.meta.url)('../lib/csp.js');
const next = fileURLToPath(new URL('../.next/', import.meta.url)); // anche su Windows
const ROOTS = [join(next, 'server/app'), join(next, 'output/functions'), join(next, 'output/static')].filter(existsSync);
const PACKED = '.prerender-fallback.html';
const CHARSET = '<meta charSet="utf-8"/>';
const META = '<meta http-equiv="Content-Security-Policy"';

// pagine del sito, senza file di dati (sitemap, robots) e pagine interne di Next. Quelle
// che si riscrivono dopo la pubblicazione restano fuori: le impronte non varrebbero più
const { routes } = JSON.parse(readFileSync(join(next, 'prerender-manifest.json'), 'utf8'));
const pages = Object.entries(routes).filter(([, route]) => route.dataRoute);
const renewed = new Set(pages.filter(([, route]) => route.initialRevalidateSeconds).map(([path]) => path));
const expected = new Set(pages.map(([path]) => path).filter((path) => !renewed.has(path)));

const walk = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : name.endsWith('.html') ? [join(dir, name)] : []));
const routeOf = (root, file) => {
  const path = relative(root, file).split('\\').join('/').replace(file.endsWith(PACKED) ? PACKED : '.html', '');
  return { index: '/', 404: '/_not-found', 500: '/_global-error' }[path] || `/${path}`;
};

// script eseguibili senza src (i dati strutturati JSON-LD non sono codice)
export const inlineHashes = (html) => [
  ...new Set(
    [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attributes]) => !/\bsrc=/.test(attributes) && !/type="application\/(ld\+)?json"/.test(attributes))
      .map(([, , code]) => createHash('sha256').update(code, 'utf8').digest('base64'))
  ),
];

const done = new Set();
let scripts = 0;
ROOTS.forEach((root) =>
  walk(root).forEach((file) => {
    const path = routeOf(root, file);
    if (renewed.has(path)) return;
    const html = readFileSync(file, 'utf8');
    if (!html.includes(META)) {
      if (!html.includes(CHARSET)) throw new Error(`CSP: ${path} non ha il meta charset, la policy non può essere inserita`);
      const hashes = inlineHashes(html);
      const page = html.replace(CHARSET, `${CHARSET}${META} content="${pagePolicy(hashes)}"/>`);
      writeFileSync(file, page);
      scripts += hashes.length;
      // il pacchetto di Vercel riporta il peso della pagina: resta quello vero
      const config = file.replace(PACKED, '.prerender-config.json');
      if (file.endsWith(PACKED) && existsSync(config)) {
        const json = JSON.parse(readFileSync(config, 'utf8'));
        if (json.initialMetadata?.htmlSize) {
          json.initialMetadata.htmlSize = Buffer.byteLength(page);
          writeFileSync(config, JSON.stringify(json));
        }
      }
    }
    done.add(path);
  })
);
const missing = [...expected].filter((path) => !done.has(path));
if (!expected.size || missing.length) throw new Error(`CSP: pagine statiche senza policy: ${missing.join(', ') || 'nessuna pagina trovata'}`);
console.log(`CSP: ${done.size} pagine con le impronte di ${scripts} script in linea; solo intestazione per ${[...renewed].join(', ') || 'nessuna'}`);
