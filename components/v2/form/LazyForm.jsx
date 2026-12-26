'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const ContactForm = dynamic(() => import('./ContactForm'), { ssr: false });

// Modulo nella scheda della CTA finale: il codice si scarica solo quando la
// scheda sta per entrare in vista. Lo spazio è riservato (nessuno spostamento);
// senza JavaScript resta il collegamento a /contatti passato come children.
export default function LazyForm({ cta, sector, goal, children }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    // i valori della pagina (sezione [data-form-defaults]) valgono anche qui
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShow(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const defaults = typeof document !== 'undefined' ? document.querySelector('[data-form-defaults]')?.dataset : null;
  return (
    <div ref={ref} className="flex h-full min-h-[600px] flex-col sm:min-h-[520px] [&>*]:flex-1">
      {show ? <ContactForm variant="card" cta={cta} sector={sector || defaults?.sector} goal={goal || defaults?.goal} /> : children}
    </div>
  );
}
