'use client';

import { usePathname } from 'next/navigation';
import { a11y } from '@/content/v2/navigation';
import { labels, whatsappHref } from '@/content/v2/site';

// Barra fissa in basso sotto md: modulo e WhatsApp. Il layout riserva la sua
// altezza in fondo alla pagina (--contact-bar), così non copre contenuti. In
// /contatti non compare: lì c'è il modulo, con i suoi bottoni.
export default function MobileBar() {
  const pathname = usePathname();
  if (pathname === '/contatti') return <style>{'body{--contact-bar:0px!important}'}</style>;
  return (
    <nav aria-label={a11y.contactBar} className="fixed inset-x-0 bottom-0 z-40 border-t border-agria-border bg-agria-white/95 px-3 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden">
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
