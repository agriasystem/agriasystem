'use client';

import Link from 'next/link';
import { useState } from 'react';
import Icon from '../Icon';

// Esploratore dei servizi: elenco a sinistra (una voce aperta alla volta),
// scena a destra da lg. I testi di tutte le voci sono sempre nel documento.
// scenes: componenti server già pronti, uno per voce, nello stesso ordine.
export default function ServiceExplorer({ items, scenes, more }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
      <ul className="border-t border-agria-border">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <li key={item.href} className="border-b border-agria-border">
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`servizio-${i}`}
                  onClick={() => setOpen(i)}
                  className={`v2-focus flex min-h-[64px] w-full items-center gap-4 rounded-sm py-3 text-left text-v2-h3 transition-colors ${isOpen ? 'text-agria-graphite' : 'text-agria-grey hover:text-agria-graphite'}`}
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
                            <Link href={link.href} className="v2-focus inline-flex min-h-[40px] items-center rounded-v2-btn border border-agria-border px-3.5 text-[0.9375rem] font-medium text-agria-graphite transition-colors hover:border-agria-green-dark hover:text-agria-green-dark">
                              {link.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                    <Link href={item.href} className="v2-link mt-5">
                      {more}
                      <span className="sr-only">: {item.title}</span>{' '}
                      <span aria-hidden="true" className="v2-arrow">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="hidden lg:block">
        <div className="sticky top-28">
          {scenes.map((scene, i) => (
            <div key={items[i].href} hidden={open !== i}>
              {scene}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
