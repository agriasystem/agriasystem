'use client';

import { useEffect, useRef, useState } from 'react';
import SocialIcon from '../SocialIcon';
import { labels, social } from '@/content/v2/site';

// Gli ultimi contenuti usciti: uno per social, tutti diversi. La pagina resta
// statica: l'elenco arriva dopo, da /api/social. Compare solo se la sezione è
// ancora sotto lo schermo, così la pagina non si sposta sotto gli occhi di chi legge.
const date = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', timeZone: 'Europe/Rome' });
const on = (iso) => {
  const day = date.format(new Date(iso));
  return /^(8|11) /.test(day) ? `dell'${day}` : `del ${day}`;
};

export default function HomeSocial({ copy }) {
  const anchor = useRef(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    const abort = new AbortController();
    fetch('/api/social', { signal: abort.signal })
      .then((res) => (res.ok ? res.json() : { items: [] }))
      .then((data) => {
        const top = anchor.current?.getBoundingClientRect().top ?? 0;
        if (top > window.innerHeight) setItems(data.items);
      })
      .catch(() => {});
    return () => abort.abort();
  }, []);

  if (!items.length) return <div ref={anchor} />;
  return (
    <section aria-labelledby="home-social" className="bg-agria-white pb-[clamp(3rem,6vw,5rem)]">
      <div className="v2-wrap">
        <h2 id="home-social" className="text-v2-h3 text-agria-graphite">
          {copy.title}
        </h2>
        <ul className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-3">
          {items.map((item) => {
            const profile = social.find((entry) => entry.key === item.network);
            return (
              <li key={item.network}>
                <a
                  href={item.href || profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="home-social"
                  className="v2-focus v2-press v2-hover group flex h-full gap-4 rounded-v2-card sm:max-lg:flex-col sm:max-lg:gap-2 border border-agria-border bg-agria-white p-3 hover:border-agria-green-dark"
                >
                  {/* miniatura già piccola e servita dal sito */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt="" width={104} height={130} loading="lazy" decoding="async" className="h-[130px] w-[104px] shrink-0 rounded-v2-tile bg-agria-offwhite object-cover sm:max-lg:h-auto sm:max-lg:w-full" />
                  <span className="flex min-w-0 flex-1 flex-col py-1">
                    <span className="flex items-center gap-2 text-sm text-agria-graphite">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-agria-ink text-agria-white transition-colors duration-200 group-hover:bg-agria-green-bright group-hover:text-agria-ink">
                        <SocialIcon name={item.network} size={16} />
                      </span>
                      <span className="font-medium">{profile.label}</span>
                    </span>
                    <span className="mt-3 text-base font-medium leading-snug text-agria-graphite">{item.title}</span>
                    <span className="mt-auto pt-2 text-sm text-agria-grey">
                      {copy.kinds[item.kind]} {on(item.at)}
                    </span>
                    <span className="sr-only">{labels.newTab}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
