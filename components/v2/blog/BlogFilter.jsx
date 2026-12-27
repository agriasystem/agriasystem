'use client';

import { useState } from 'react';
import { cx } from '../ui';

// Filtro per settore dell'indice del blog. Le schede arrivano già disegnate
// dal server e restano tutte nell'HTML: senza JavaScript si vedono tutte.
export default function BlogFilter({ label, options, items, empty }) {
  const [active, setActive] = useState('');
  const shown = items.filter((item) => !active || item.sectors.includes(active)).length;
  return (
    <>
      <div role="group" aria-label={label} className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
        {[{ value: '', name: 'Tutti' }, ...options].map((option) => {
          const on = active === option.value;
          return (
            <button
              key={option.value || 'tutti'}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(option.value)}
              className={cx('v2-focus v2-press min-h-[44px] shrink-0 whitespace-nowrap rounded-v2-btn border px-4 text-[0.9375rem] font-medium', on ? 'border-agria-ink bg-agria-ink text-agria-white' : 'border-agria-border bg-agria-white text-agria-graphite hover:border-agria-grey/50')}
            >
              {option.name}
            </button>
          );
        })}
      </div>
      <p aria-live="polite" className="sr-only">{shown} articoli</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.key} className={cx('grid', active && !item.sectors.includes(active) && 'hidden')}>
            {item.node}
          </div>
        ))}
      </div>
    </>
  );
}
