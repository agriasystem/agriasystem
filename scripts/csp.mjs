// Dopo la build: scrive in ogni pagina statica una Content-Security-Policy con le
// impronte SHA-256 dei suoi script in linea (lib/csp.js spiega perché). Va lanciato
// da `npm run build`, dopo `next build`: lavora sui file che poi vanno online.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';

const { pagePolicy } = createRequire(import.meta.url)('../lib/csp.js');
const root = new URL('../.next/server/app/', import.meta.url).pathname;
const CHARSET = '<meta charSet="utf-8"/>';
const META = '<meta http-equiv="Content-Security-Policy"';
// pagine che Next riscrive dopo la pubblicazione: le impronte non varrebbero più
const { routes } = JSON.parse(readFileSync(new URL('../.next/prerender-manifest.json', import.meta.url), 'utf8'));
const renewed = new Set(Object.entries(routes).filter(([, route]) => route.initialRevalidateSeconds).map(([path]) => (path === '/' ? 'index.html' : `${path.slice(1)}.html`)));

const walk = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : name.endsWith('.html') ? [join(dir, name)] : []));

// script eseguibili senza src (i dati strutturati JSON-LD non sono codice)
export const inlineHashes = (html) => [
  ...new Set(
    [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)]
      .filter(([, attributes]) => !/\bsrc=/.test(attributes) && !/type="application\/(ld\+)?json"/.test(attributes))
      .map(([, , code]) => createHash('sha256').update(code, 'utf8').digest('base64'))
  ),
];

let pages = 0;
let scripts = 0;
walk(root).forEach((file) => {
  const name = relative(root, file);
  const html = readFileSync(file, 'utf8');
  if (renewed.has(name) || html.includes(META)) return;
  if (!html.includes(CHARSET)) throw new Error(`CSP: ${name} non ha il meta charset, la policy non può essere inserita`);
  const hashes = inlineHashes(html);
  writeFileSync(file, html.replace(CHARSET, `${CHARSET}${META} content="${pagePolicy(hashes)}"/>`));
  pages += 1;
  scripts += hashes.length;
});
if (!pages) throw new Error('CSP: nessuna pagina statica trovata');
console.log(`CSP: ${pages} pagine con le impronte di ${scripts} script in linea; solo intestazione per ${[...renewed].join(', ') || 'nessuna'}`);
