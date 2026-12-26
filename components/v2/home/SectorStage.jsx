'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '../Icon';
import { cx } from '../ui';

// Settori: un solo palco con la fotografia del settore a tutta grandezza. A
// sinistra i quattro nomi, grandi, senza altro testo; a destra il percorso del
// cliente e il risultato del settore scelto. Diverso dall'esploratore dei
// servizi, che è un elenco a tendina su fondo bianco. Tutti i testi sono sempre
// nel documento. images: fotografie già pronte (componenti server), una per voce.
export default function SectorStage({ items, images, label, link }) {
  const [active, setActive] = useState(0);
  // le fotografie dopo la prima si chiedono solo quando servono
  const [seen, setSeen] = useState([0]);
  const choose = (i) => {
    setActive(i);
    setSeen((list) => (list.includes(i) ? list : [...list, i]));
  };
  const onKey = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + items.length) % items.length;
    choose(next);
    event.currentTarget.children[next]?.focus();
  };
  return (
    <div data-reveal className="v2-ritaglio relative isolate rounded-v2-panel bg-agria-ink text-agria-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {images.map((image, i) => (
          <div key={items[i].slug} data-on={i === active ? '' : undefined} className="v2-palco absolute inset-0">
            {seen.includes(i) && image}
          </div>
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,12,10,.55),rgba(8,12,10,.82))] lg:bg-[linear-gradient(to_right,rgba(8,12,10,.86)_0%,rgba(8,12,10,.6)_45%,rgba(8,12,10,.18)_100%)]" />
      </div>
      <div className="grid gap-6 p-4 pt-5 sm:p-8 lg:min-h-[600px] lg:grid-cols-[1fr_minmax(0,460px)] lg:items-center lg:gap-14 lg:p-12">
        <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey} className="grid grid-cols-2 gap-2 lg:flex lg:flex-col lg:gap-1 lg:self-center">
          {items.map((item, i) => {
            const on = i === active;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                id={`settore-${item.slug}`}
                aria-selected={on}
                aria-controls={`settore-${item.slug}-pannello`}
                tabIndex={on ? 0 : -1}
                onClick={() => choose(i)}
                className={cx(
                  'v2-focus-dark v2-press group flex min-h-[60px] items-center gap-3 rounded-v2-tile px-3.5 text-left text-base font-medium leading-tight transition-colors lg:min-h-0 lg:gap-5 lg:rounded-sm lg:px-0 lg:py-2.5 lg:text-[2.25rem] lg:tracking-[-0.022em] xl:text-[2.75rem]',
                  on ? 'bg-agria-green-bright text-agria-ink lg:bg-transparent lg:text-agria-white' : 'bg-white/15 text-agria-white lg:bg-transparent lg:text-agria-white/70 lg:hover:text-agria-white'
                )}
              >
                <span aria-hidden="true" className="shrink-0 lg:hidden">
                  <Icon name={item.icon} size={20} />
                </span>
                <span aria-hidden="true" className={cx('hidden h-[3px] shrink-0 rounded-full bg-agria-green-bright transition-transform duration-300 lg:block lg:w-10 lg:origin-left', on ? 'scale-x-100' : 'scale-x-0')} />
                <span className={cx('transition-transform duration-300 lg:block', on ? '' : 'lg:-translate-x-[3.75rem]')}>
                  {/* da telefono il nome lungo occuperebbe tre righe */}
                  {item.short ? (
                    <>
                      <span className="lg:hidden">{item.short}</span>
                      <span className="hidden lg:inline">{item.name}</span>
                    </>
                  ) : (
                    item.name
                  )}
                </span>
              </button>
            );
          })}
        </div>
        <div className="grid">
          {items.map((item, i) => {
            const on = i === active;
            return (
              <div
                key={item.slug}
                role="tabpanel"
                id={`settore-${item.slug}-pannello`}
                aria-labelledby={`settore-${item.slug}`}
                data-on={on ? '' : undefined}
                className="v2-scena col-start-1 row-start-1 flex flex-col"
              >
                <div className="flex flex-1 flex-col rounded-v2-card bg-agria-white p-5 text-agria-graphite shadow-v2-pop sm:p-7">
                  <h3 className="text-balance text-v2-h3">{item.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-agria-grey">{item.text}</p>
                  <ol className="relative mt-5 border-t border-agria-border pt-5">
                    {item.steps.map((step, k) => (
                      <li key={step.title} className="v2-scena-in relative flex gap-4 pb-5 last:pb-0" style={{ '--sd': `${120 + k * 200}ms` }}>
                        {k < item.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-1 left-[19px] top-11 w-px bg-agria-border" />}
                        <span aria-hidden="true" className={cx('inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-v2-tile', k === item.steps.length - 1 ? 'bg-agria-green-bright text-agria-ink' : 'bg-agria-offwhite text-agria-green-dark')}>
                          <Icon name={step.icon} size={21} />
                        </span>
                        <span className="self-center">
                          <span className="block text-base font-medium leading-snug">{step.title}</span>
                          <span className="block text-sm leading-snug text-agria-grey">{step.text}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <Link href={item.href} className="v2-link v2-hover mt-6 self-start">
                    {link}
                    <span className="sr-only"> per: {item.name}</span>
                    <span aria-hidden="true" className="v2-arrow">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
