import { createElement } from 'react';

// Le parole composte brevi (e-commerce, post-vendita, check-in) non vanno a
// capo sul trattino. Vale per i testi che si leggono, non per gli indirizzi.
const COMPOUND = /(\p{L}{1,6}-\p{L}{2,12})/gu;

export function whole(text) {
  if (typeof text !== 'string' || !text.includes('-')) return text;
  const parts = text.split(COMPOUND);
  if (parts.length === 1) return text;
  return parts.map((part, i) => (i % 2 ? createElement('span', { key: i, className: 'whitespace-nowrap' }, part) : part));
}
