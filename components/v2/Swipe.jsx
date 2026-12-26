'use client';

import { Children, useEffect, useRef, useState } from 'react';
import Icon from './Icon';

// Schede in fila sul telefono, in griglia da sm in su. Sul telefono si scorrono
// con il dito e la scheda successiva spunta a destra; sotto, l'avanzamento e due
// frecce da 44 px. Tutte le schede sono sempre nel documento, anche senza
// JavaScript. Le voci arrivano come figli (componenti server).
// grid: classi della griglia da sm in su. label: nome della fila per chi usa un
// lettore di schermo. item: larghezza di una scheda sul telefono.
export default function Swipe({ children, label, grid = 'sm:grid-cols-2', item = 'w-[84%]', className = '' }) {
  const items = Children.toArray(children);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false, on: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = track.scrollWidth - track.clientWidth;
      const on = room > 8;
      const p = on ? Math.min(1, Math.max(0, track.scrollLeft / room)) : 0;
      // il cursore è largo 1/n: si sposta solo con transform
      if (barRef.current) barRef.current.style.transform = `translateX(${p * (items.length - 1) * 100}%)`;
      setEdge((prev) => {
        const next = { start: p < 0.01, end: p > 0.99, on };
        return prev.start === next.start && prev.end === next.end && prev.on === next.on ? prev : next;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [items.length]);

  const move = (dir) => {
    const track = trackRef.current;
    const step = track.children[1] ? track.children[1].offsetLeft - track.children[0].offsetLeft : track.clientWidth;
    track.scrollBy({ left: dir * step, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const arrow = 'v2-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-agria-border bg-agria-white text-agria-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark disabled:opacity-35';

  return (
    <div className={className}>
      <ul
        ref={trackRef}
        aria-label={label}
        tabIndex={edge.on ? 0 : undefined}
        className={`v2-swipe v2-noscroll -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-agria-green-dark sm:mx-0 sm:grid sm:snap-none sm:overflow-visible sm:px-0 sm:pb-0 ${grid}`}
      >
        {items.map((child, i) => (
          <li key={child.key ?? i} className={`flex shrink-0 snap-start flex-col ${item} sm:w-auto [&>*]:flex-1`}>
            {child}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-4 sm:hidden">
        <div aria-hidden="true" className="h-[3px] flex-1 overflow-hidden rounded-full bg-agria-border">
          <div ref={barRef} className="h-full rounded-full bg-agria-green-dark" style={{ width: `${100 / items.length}%` }} />
        </div>
        <div className="flex gap-2">
          <button type="button" aria-label="Scheda precedente" disabled={edge.start} onClick={() => move(-1)} className={arrow}>
            <Icon name="chevron" size={18} className="rotate-90" />
          </button>
          <button type="button" aria-label="Scheda successiva" disabled={edge.end} onClick={() => move(1)} className={arrow}>
            <Icon name="chevron" size={18} className="-rotate-90" />
          </button>
        </div>
      </div>
    </div>
  );
}
