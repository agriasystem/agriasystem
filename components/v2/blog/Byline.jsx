import Image from 'next/image';
import Link from 'next/link';
import { founders } from '@/content/v2/about';

// Chi firma gli articoli: sempre Matteo Garuzzo (decisione del 27/12/2026).
// Nome, ruolo e foto arrivano da content/v2/about.js.
export const author = founders.people.find((person) => person.id === 'matteo-garuzzo');

export default function Byline({ children, className = '' }) {
  return (
    <div className={`flex items-center gap-3.5 ${className}`}>
      <Image src={author.photo.src} alt="" width={96} height={96} sizes="48px" className="v2-bw h-12 w-12 shrink-0 rounded-full object-cover object-top" />
      <div className="min-w-0 text-left text-[0.9375rem] leading-snug">
        <p className="text-agria-graphite">
          <Link href={`/su-di-noi#${author.id}`} rel="author" className="v2-focus v2-hit rounded-sm font-medium underline-offset-4 hover:underline">
            {author.name}
          </Link>
          <span className="text-agria-grey">, {author.role}</span>
        </p>
        <p className="mt-0.5 flex flex-wrap gap-x-3 text-agria-grey">{children}</p>
      </div>
    </div>
  );
}
