'use client';

import Link from 'next/link';
import { useLayoutEffect, useRef, useState } from 'react';
import Icon from '../Icon';

// Esploratore dei servizi: elenco di voci, una aperta alla volta, con la sua
// scena. Da lg la scena sta a destra; sul telefono sotto il testo della voce. È
// lo stesso elemento nei due casi, spostato con il CSS. I testi di tutte le voci
// sono sempre nel documento.
// scenes: componenti server già pronti, uno per voce, nello stesso ordine.
export default function ServiceExplorer({ items, scenes, more }) {
  const [open, setOpen] = useState(0);
  const tapped = useRef(null);

  // aprendo una voce quella sopra si chiude e la pagina si accorcia: si scorre
  // della stessa misura, così la voce toccata resta sotto il dito
  useLayoutEffect(() => {
    const last = tapped.current;
    tapped.current = null;
    if (!last) return;
    const moved = last.node.getBoundingClientRect().top - last.top;
    if (Math.abs(moved) > 1) window.scrollBy({ top: moved, behavior: 'instant' });
  }, [open]);

  return (
    <div className="relative lg:min-h-[560px]">
      <ul className="border-t border-agria-border lg:w-[calc((100%-3.5rem)*0.488)]">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.href} className="border-b border-agria-border">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`servizio-${i}`}
                  onClick={(event) => {
                    tapped.current = { node: event.currentTarget, top: event.currentTarget.getBoundingClientRect().top };
                    setOpen(i);
                  }}
                  className={`v2-focus v2-hover flex min-h-[64px] w-full items-center gap-4 rounded-sm py-3 text-left text-v2-h3 transition-colors ${isOpen ? 'text-agria-graphite' : 'text-agria-grey hover:text-agria-graphite'}`}
                >
                  <span aria-hidden="true" className={isOpen ? 'text-agria-green-dark' : ''}>
                    <Icon name={item.icon} size={24} />
                  </span>
                  <span className="flex-1">{item.title}</span>
                  <Icon name="chevron" size={18} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              <div id={`servizio-${i}`} className="v2-fold" data-open={isOpen ? '' : undefined}>
                <div>
                  <div className="pb-6 sm:pl-10">
                    <p className="max-w-[34rem] text-[1.0625rem] leading-relaxed text-agria-grey">{item.text}</p>
                    {item.links.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.links.map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} className="v2-focus v2-press inline-flex min-h-[44px] items-center rounded-v2-btn border border-agria-border px-3.5 text-[0.9375rem] font-medium text-agria-graphite hover:border-agria-green-dark hover:text-agria-green-dark">
                              {link.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href={item.href} className="v2-link mt-5">
                      {more}
                      <span className="sr-only">: {item.title}</span>
                      <span aria-hidden="true" className="v2-arrow">→</span>
                    </Link>
                  </div>
                </div>
              </div>
              <div hidden={!isOpen} className="v2-unfold pb-7 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[calc((100%-3.5rem)*0.512)] lg:pb-0">
                <div className="lg:sticky lg:top-28">{scenes[i]}</div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
