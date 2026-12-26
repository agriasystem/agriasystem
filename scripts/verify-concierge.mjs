// Prova il concierge su domande scritte come le scriverebbe un cliente: per
// ognuna la risposta attesa (parte della domanda in archivio) oppure 'persona'
// quando la risposta non c'è e va passata a una persona. Una risposta sbagliata è
// un errore; proporre domande vicine è accettato.
//   node scripts/verify-concierge.mjs [indirizzo]   (predefinito http://localhost:3000)
import { readFileSync } from 'node:fs';

const code = readFileSync(new URL('../lib/concierge/match.js', import.meta.url), 'utf8');
const { prepare, find } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
const base = process.argv[2] || 'http://localhost:3000';
const { entries, suggested } = await (await fetch(`${base}/concierge/risposte.json`)).json();
const index = prepare(entries);
const cases = JSON.parse(readFileSync(new URL('./verify-concierge.json', import.meta.url), 'utf8'));

let wrong = 0;
const tally = { esatte: 0, vicine: 0, persona: 0 };
cases.forEach(([question, expected, page]) => {
  const found = find(index, question, page || '');
  const any = [].concat(expected);
  const good = (entry) => any.some((part) => part !== 'persona' && entry.q.toLowerCase().includes(part.toLowerCase()));
  let ok;
  if (found.type === 'answer') ok = good(found.entry);
  else if (found.type === 'maybe') ok = any.includes('persona') || found.near.some(good);
  else ok = any.includes('persona'); // person e none: a una persona
  if (found.type === 'answer') tally.esatte += 1;
  else if (found.type === 'maybe') tally.vicine += 1;
  else tally.persona += 1;
  if (!ok) wrong += 1;
  if (!ok || process.env.VERBOSE) console.log(`${ok ? 'OK ' : 'NO '} ${question}\n     → ${found.type} ${(found.value || 1).toFixed(2)} ${found.type === 'answer' ? found.entry.q : found.near.map((e) => e.q).join(' / ')}`);
});
console.log(`Archivio: ${entries.length} risposte · pagine con domande proposte: ${Object.keys(suggested).length}`);
console.log(`Prove: ${cases.length} · risposta diretta ${tally.esatte} · domande vicine ${tally.vicine} · a una persona ${tally.persona} · errori ${wrong}`);
process.exit(wrong ? 1 : 0);
