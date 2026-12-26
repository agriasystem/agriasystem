import Link from 'next/link';
import Icon from './Icon';
import { Arrow, stagger, whole } from './ui';

// Elenco di voci collegate (sotto-servizi e pagine vicine): icona, titolo, riga.
// items: [{ href, title, line, icon }]
export default function LinkGrid({ items, heading: Heading = 'h3', className = 'md:grid-cols-2 lg:grid-cols-3' }) {
  return (
    <ul className={`grid gap-3 ${className}`}>
      {items.map((item, i) => (
        <li key={item.href} data-reveal data-lit style={stagger(i)}>
          <Link href={item.href} className="v2-focus v2-hover v2-press flex h-full items-center gap-4 sm:items-start rounded-v2-card border border-agria-border bg-agria-white p-4 hover:border-agria-grey/50">
            <span aria-hidden="true" className="v2-lamp inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-v2-tile bg-agria-offwhite text-agria-green-dark">
              <Icon name={item.icon} size={22} />
            </span>
            <span className="min-w-0 flex-1">
              <Heading className="text-lg font-medium leading-snug text-agria-graphite">{whole(item.title)}</Heading>
              <span className="mt-1 block text-[0.9375rem] leading-snug text-agria-grey">{whole(item.line)}</span>
            </span>
            <span className="mt-0.5 text-agria-green-dark">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
