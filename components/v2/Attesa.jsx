'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Segno from './Segno';

// Il segno di Agria durante un cambio pagina lento. Le pagine sono statiche e
// Next le prepara in anticipo, quindi di solito il cambio è immediato e non si
// vede niente: il segno compare solo se dopo RITARDO la pagina non è arrivata.
const RITARDO = 380;
const MASSIMO = 10000;

export default function Attesa() {
  const pathname = usePathname();
  const [visibile, setVisibile] = useState(false);
  const timer = useRef(null);
  const fine = useRef(null);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented && !event.target.closest?.('a[href^="/"]')) return;
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a');
      if (!link || link.target === '_blank' || 'form' in link.dataset || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      clearTimeout(timer.current);
      clearTimeout(fine.current);
      timer.current = setTimeout(() => setVisibile(true), RITARDO);
      fine.current = setTimeout(() => setVisibile(false), MASSIMO);
    };
    // tornando indietro con una pagina conservata dal browser: niente segno
    const onShow = () => {
      clearTimeout(timer.current);
      setVisibile(false);
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('pageshow', onShow);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('pageshow', onShow);
    };
  }, []);

  // la pagina è arrivata
  useEffect(() => {
    clearTimeout(timer.current);
    clearTimeout(fine.current);
    setVisibile(false);
  }, [pathname]);

  return (
    <div className="v2-attesa" data-on={visibile ? '' : undefined} role="status">
      {visibile && (
        <>
          <Segno size={52} />
          <span className="sr-only">Caricamento della pagina</span>
        </>
      )}
    </div>
  );
}
