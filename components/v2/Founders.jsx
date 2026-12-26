import Image from 'next/image';
import Swipe from './Swipe';
import { stagger } from './ui';
import { founders } from '@/content/v2/about';
import { labels } from '@/content/v2/site';

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('');

// Le fotografie dei fondatori, uguali in "Su di noi" e in fondo alla home.
// ids: ancore per i dati strutturati, solo in "Su di noi". brief: senza la riga
// di testo. Testi e foto: content/v2/about.js.
export default function Founders({ ids = false, brief = false, className = '', grid = 'sm:grid-cols-2 sm:gap-x-4 sm:gap-y-10 xl:grid-cols-3', sizes = '(min-width: 1280px) 320px, (min-width: 640px) 46vw, 80vw' }) {
  return (
    <Swipe label={founders.title} item="w-[80%]" grid={grid} className={className}>
      {founders.people.map((person, i) => (
        <div key={person.id} id={ids ? person.id : undefined} data-reveal style={stagger(i)} className="scroll-mt-28">
          {person.photo ? (
            <div className="overflow-hidden rounded-v2-panel">
              <Image src={person.photo.src} alt={person.name} width={person.photo.width} height={person.photo.height} sizes={sizes} loading="lazy" className={`v2-bw v2-zoom aspect-[4/5] w-full object-cover ${person.photo.low ? 'object-bottom' : 'object-top'}`} />
            </div>
          ) : (
            <div aria-hidden="true" className="flex aspect-[4/5] w-full items-center justify-center rounded-v2-panel bg-agria-border text-[4rem] font-medium tracking-[-0.02em] text-agria-grey/60">
              {initials(person.name)}
            </div>
          )}
          <h3 className="mt-5 text-xl font-medium text-agria-graphite">{person.name}</h3>
          <p className="mt-1 text-[0.9375rem] font-medium leading-snug text-agria-green-dark">{person.role}</p>
          {!brief && <p className="mt-3 text-base leading-relaxed text-agria-grey">{person.text}</p>}
          {person.linkedin && (
            <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="v2-link mt-4">
              {founders.linkedin}
              <span className="sr-only"> di {person.name} {labels.newTab}</span>
            </a>
          )}
        </div>
      ))}
    </Swipe>
  );
}
