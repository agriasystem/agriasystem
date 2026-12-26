'use client';

import { useEffect, useState } from 'react';

// Indice dei capitoli di "Su di noi": resta a sinistra mentre si scorre e segna
// il capitolo in vista. items: [[id, etichetta]]. Senza JavaScript sono ancore.
export default function ChapterNav({ items, label }) {
  const [current, setCurrent] = useState(items[0][0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: '-25% 0px -65% 0px' }
    );
    items.forEach(([id]) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [items]);
  return (
    <nav aria-label={label} className="sticky top-32 hidden self-start lg:block">
      <ul className="border-l border-agria-border">
        {items.map(([id, text]) => {
          const on = current === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={on ? 'true' : undefined}
                className={`v2-focus -ml-px block border-l-2 py-2.5 pl-5 text-lg font-medium transition-colors ${on ? 'border-agria-green-dark text-agria-graphite' : 'border-transparent text-agria-grey/80 hover:text-agria-graphite'}`}
              >
                {text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
