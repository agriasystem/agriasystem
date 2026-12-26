'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import Icon from '../Icon';
import { concierge as copy } from '@/content/v2/concierge';

const Panel = dynamic(() => import('./Panel'), { ssr: false });

// Concierge in basso a destra: da md in su pulsante con etichetta, sul telefono
// solo l'icona. Il pannello e le risposte si scaricano al primo tocco.
// - Sul telefono sta sopra la barra dei contatti e si alza quando lei compare
//   (globals.css, .v2-concierge): solo transform, la pagina non si muove.
// - Si ritira quando in quella zona dello schermo passano il modulo o la riga
//   finale del footer ([data-concierge-off]): non copre mai campi e dati legali.
// - Livelli: barra 40, pulsante 45, header e menu 50, pannello 65, finestra del
//   modulo 70. Aprendo il modulo il concierge si chiude.
// Senza JavaScript non compare: restano barra, header e pagina Contatti.
export default function Concierge() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);
  const [off, setOff] = useState(false);
  const buttonRef = useRef(null);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    setOff(false);
    const nodes = document.querySelectorAll('[data-concierge-off]');
    if (!nodes.length || !('IntersectionObserver' in window)) return undefined;
    const inside = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => (entry.isIntersecting ? inside.add(entry.target) : inside.delete(entry.target)));
        setOff(inside.size > 0);
      },
      // la fascia bassa dello schermo, dove sta il pulsante
      { rootMargin: '-78% 0px 0px 0px' }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  const close = useCallback((refocus = true) => {
    setOpen(false);
    if (refocus) requestAnimationFrame(() => buttonRef.current?.focus({ preventScroll: true }));
  }, []);

  // chi apre il modulo da un bottone della pagina passa al modulo
  useEffect(() => {
    if (!open) return undefined;
    const onClick = (event) => event.target.closest?.('a[data-form]') && close(false);
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [open, close]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        data-ready={ready ? '' : undefined}
        data-off={off || open ? '' : undefined}
        onPointerEnter={() => import('./Panel')}
        onClick={() => {
          if (!loaded) track('concierge_aperto', { pagina: pathname });
          setLoaded(true);
          setOpen(true);
        }}
        className="v2-concierge fixed z-[45] inline-flex h-[52px] w-[52px] items-center justify-center gap-2.5 rounded-full border border-white/15 bg-agria-ink text-agria-white shadow-v2-pop focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-dark focus-visible:ring-offset-2 md:w-auto md:pl-4 md:pr-5"
      >
        <Icon name="chat" size={24} className="text-agria-green-bright" />
        <span className="sr-only text-[0.9375rem] font-medium md:not-sr-only">{copy.trigger}</span>
      </button>
      {loaded && <Panel open={open} pathname={pathname} onClose={close} />}
    </>
  );
}
