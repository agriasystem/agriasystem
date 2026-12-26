'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { a11y } from '@/content/v2/navigation';
import { labels, whatsappHref } from '@/content/v2/site';

// Barra fissa in basso sotto md: modulo e WhatsApp. Compare quando il bottone
// dell'apertura è uscito dallo schermo e si ritira davanti al modulo finale: lo
// stesso bottone non si vede mai due volte. Senza JavaScript è sempre visibile.
// Il layout riserva la sua altezza in fondo alla pagina (--contact-bar). In
// /contatti non compare: lì c'è il modulo, con i suoi bottoni.
export default function MobileBar() {
  const pathname = usePathname();
  const hidden = pathname === '/contatti';
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(false);
    if (hidden) return undefined;
    // il bottone dell'apertura; nelle pagine che non lo hanno, il titolo
    const top = document.querySelector('main section [data-cta$="-hero"], main h1');
    const form = document.getElementById('parliamone');
    if (!top || !('IntersectionObserver' in window)) {
      setShow(true);
      return undefined;
    }
    const state = { passed: false, form: false };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.target === top) state.passed = !entry.isIntersecting && entry.boundingClientRect.top < window.innerHeight / 2;
        else state.form = entry.isIntersecting;
      });
      setShow(state.passed && !state.form);
    }, { rootMargin: '-72px 0px -20% 0px' });
    observer.observe(top);
    if (form) observer.observe(form);
    return () => observer.disconnect();
  }, [pathname, hidden]);

  if (hidden) return <style>{'body{--contact-bar:0px!important}'}</style>;
  return (
    <nav aria-label={a11y.contactBar} data-show={show ? '' : undefined} className="v2-bar fixed inset-x-0 bottom-0 z-40 border-t border-agria-border bg-agria-white px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 md:hidden">
      <div className="mx-auto flex max-w-md gap-2">
        <a href="/contatti" data-form="" data-cta="barra-mobile" className="v2-btn v2-btn-primary min-w-0 flex-[2.3] !px-2 text-[0.9375rem]">
          {labels.formShort}
        </a>
        <a href={whatsappHref(pathname)} target="_blank" rel="noopener noreferrer" data-kind="whatsapp" data-cta="barra-mobile" className="v2-btn v2-btn-secondary flex-1 !px-2 text-[0.9375rem]">
          {labels.whatsappShort}
          <span className="sr-only"> {labels.newTab}</span>
        </a>
      </div>
    </nav>
  );
}
