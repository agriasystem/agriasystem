import Link from 'next/link';
import Icon from './Icon';
import { labels, whatsappHref } from '@/content/v2/site';
import { whole } from '@/lib/typography';

export { whole };

// Mattoni del design v2 (Prompt 38, punto 4.2). Componenti server: clic sui
// bottoni e comparsa allo scorrimento li gestisce components/v2/SiteScripts.jsx
// leggendo gli attributi data-*.

export const cx = (...list) => list.filter(Boolean).join(' ');

export const Arrow = () => (
  <span aria-hidden="true" className="v2-arrow">
    →
  </span>
);

// Ritardo di comparsa per gli elementi di una griglia (60–80 ms l'uno)
export const stagger = (i, step = 70) => ({ '--rd': `${i * step}ms` });

export function Wrap({ as: Tag = 'div', narrow = false, className = '', ...rest }) {
  return <Tag className={cx('v2-wrap', narrow && '!max-w-v2-text', className)} {...rest} />;
}

export function Section({ as: Tag = 'section', tone = 'white', className = '', ...rest }) {
  const bg = { white: 'bg-agria-white', panel: 'bg-agria-offwhite', line: 'bg-agria-border', ink: 'bg-agria-ink text-agria-white' }[tone];
  return <Tag className={cx('v2-sec', bg, className)} {...rest} />;
}

export function Label({ as: Tag = 'p', className = '', ...rest }) {
  return <Tag className={cx('v2-label', className)} {...rest} />;
}

export function Tag({ children, className = '' }) {
  return <span className={cx('v2-tag', className)}>{children}</span>;
}

export function Tags({ items, className = '' }) {
  return (
    <ul className={cx('flex flex-wrap gap-1.5', className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

// Cifra che sale da sotto la riga quando compare (globals.css, .v2-rise). Va
// dentro un elemento [data-reveal].
export const Rise = ({ children }) => (
  <span className="v2-rise">
    <span>{children}</span>
  </span>
);

// Numero di un passo: sul telefono un cerchio sul filo, da sm in su solo la cifra
export const StepNumber = ({ i }) => (
  <span className="v2-num absolute left-0 top-0 inline-flex h-9 w-9 items-center justify-center rounded-full border border-agria-border bg-agria-white font-agria-mono text-xs text-agria-graphite sm:static sm:h-auto sm:w-auto sm:self-start sm:border-0 sm:bg-transparent sm:text-agria-green-dark">
    {String(i + 1).padStart(2, '0')}
  </span>
);

// Titolo in due toni: la seconda frase in grigio. title: stringa oppure
// [prima, seconda].
export function Title({ as: Tag = 'h2', title, size = 'h2', className = '', dark = false, ...rest }) {
  const [main, muted] = Array.isArray(title) ? title : [title, null];
  const scale = { h1: 'text-v2-h1', page: 'text-v2-page', h2: 'text-v2-h2', h3: 'text-v2-h3' }[size];
  return (
    <Tag className={cx(scale, dark ? 'text-agria-white' : 'text-agria-graphite', className)} {...rest}>
      {whole(main)}
      {muted && (
        <>
          {' '}
          <span className={dark ? 'text-agria-white/60' : 'text-agria-grey'}>{whole(muted)}</span>
        </>
      )}
    </Tag>
  );
}

const BTN = { primary: 'v2-btn-primary', secondary: 'v2-btn-secondary', dark: 'v2-btn-dark' };

// Collegamento con l'aspetto di un bottone
export function ButtonLink({ href, variant = 'primary', size, arrow = true, className = '', children, external = false, ...rest }) {
  const cls = cx('v2-btn', size === 'lg' && 'v2-btn-lg', BTN[variant], className);
  const content = (
    <>
      {children}
      {arrow && <Arrow />}
    </>
  );
  if (external || /^https?:|^tel:|^mailto:/.test(href)) {
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {content}
        {external && <span className="sr-only"> {labels.newTab}</span>}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {content}
    </Link>
  );
}

// "Consulenza gratuita" (labels.form): apre la finestra con il modulo. Senza
// JavaScript è un collegamento a /contatti. cta: identificatore stabile.
export function FormButton({ cta, children = labels.form, variant = 'primary', size, className = '', sector, goal }) {
  return (
    <a
      href="/contatti"
      data-form=""
      data-cta={cta}
      {...(sector ? { 'data-sector': sector } : {})}
      {...(goal ? { 'data-goal': goal } : {})}
      className={cx('v2-btn', size === 'lg' && 'v2-btn-lg', BTN[variant], className)}
    >
      {children}
      <Arrow />
    </a>
  );
}

// WhatsApp con il messaggio della pagina (content/v2/site.js)
export function WhatsAppButton({ cta, path, children = labels.whatsapp, variant = 'secondary', size, arrow = false, className = '' }) {
  return (
    <a
      href={whatsappHref(path)}
      target="_blank"
      rel="noopener noreferrer"
      data-cta={cta}
      data-kind="whatsapp"
      className={cx('v2-btn', size === 'lg' && 'v2-btn-lg', BTN[variant], className)}
    >
      {children}
      {arrow && <Arrow />}
      <span className="sr-only"> {labels.newTab}</span>
    </a>
  );
}

export function TextLink({ href, children, external = false, className = '', ...rest }) {
  const content = (
    <>
      {children} <Arrow />
    </>
  );
  if (external)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cx('v2-link', className)} {...rest}>
        {content}
        <span className="sr-only"> {labels.newTab}</span>
      </a>
    );
  return (
    <Link href={href} className={cx('v2-link', className)} {...rest}>
      {content}
    </Link>
  );
}

// Piccolo bottone accento con la freccia (tessere dei servizi)
export function ArrowChip({ label }) {
  return (
    <span className="inline-flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-v2-btn bg-agria-green-bright px-2.5 text-sm font-medium text-agria-ink shadow-v2-btn">
      {label}
      <Arrow />
    </span>
  );
}

export function IconBox({ name, className = '' }) {
  return (
    <span className={cx('v2-lamp inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile bg-agria-white text-agria-green-dark', className)}>
      <Icon name={name} size={22} />
    </span>
  );
}

// Briciole di pane: items [{ name, path }], l'ultima è la pagina corrente
// Su una riga sola: l'ultima voce si accorcia con i puntini. Andando a capo, il
// cambio di carattere (Plex Mono) spostava il titolo sotto: CLS su mobile.
export function Breadcrumbs({ items, className = '', align = 'center' }) {
  return (
    <nav aria-label="Percorso" className={className}>
      <ol className={cx('-my-3 flex items-center gap-x-2 overflow-hidden whitespace-nowrap py-3 font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-grey', align === 'center' && 'justify-center')}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            // da telefono, con quattro livelli, restano la pagina e quella da cui dipende
            <li key={item.path + item.name} className={cx('items-center gap-2', items.length > 3 && i < items.length - 2 ? 'hidden sm:flex' : 'flex', last ? 'min-w-0' : 'shrink-0')}>
              {last ? (
                <span aria-current="page" className="truncate text-agria-graphite">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="v2-focus v2-hit rounded-sm hover:text-agria-graphite">
                  {item.name}
                </Link>
              )}
              {!last && <span aria-hidden="true">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

// Un dato ancora da ricevere ("[DATO DA INSERIRE: ...]") non si mostra: la voce
// resta nel file dati, la segnala `npm run verify:copy`.
export const ready = (value) => !JSON.stringify(value ?? '').includes('[DATO DA INSERIRE');
