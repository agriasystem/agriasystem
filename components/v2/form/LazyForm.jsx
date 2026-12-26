'use client';

import { useEffect, useRef, useState } from 'react';

// Modulo nella scheda della CTA finale: il codice si scarica solo quando la
// scheda sta per entrare in vista; finché non è pronto resta il collegamento a
// /contatti passato come children (lo stesso senza JavaScript).
// Lo spazio riservato è quello della prima domanda, che dipende da ciò che la
// pagina sa già (settore, obiettivo): così non si sposta niente. Misure prese a
// 360, 375, 390, 430, 640, 768, 1024 e 1280 px.
const ROOM = {
  settore: 'min-h-[715px] min-[375px]:min-h-[670px] min-[420px]:min-h-[612px] sm:min-h-[566px] md:min-h-[520px]',
  obiettivo: 'min-h-[1003px] min-[390px]:min-h-[952px] min-[430px]:min-h-[822px] sm:min-h-[722px] md:min-h-[554px] lg:min-h-[722px] xl:min-h-[554px]',
  tempi: 'min-h-[680px] min-[390px]:min-h-[650px] sm:min-h-[631px] md:min-h-[607px] lg:min-h-[631px] xl:min-h-[607px]',
};

export default function LazyForm({ cta, sector, goal, children }) {
  const ref = useRef(null);
  const [form, setForm] = useState(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    let alive = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import('./ContactForm').then((module) => alive && setForm(() => module.default)).catch(() => {});
      },
      { rootMargin: '700px 0px' }
    );
    observer.observe(node);
    return () => {
      alive = false;
      observer.disconnect();
    };
  }, []);
  const Form = form;
  const room = ROOM[!sector ? 'settore' : goal ? 'tempi' : 'obiettivo'];
  return (
    <div ref={ref} data-concierge-off="" className={`flex h-full flex-col [&>*]:flex-1 ${Form ? 'min-h-[600px] sm:min-h-[520px]' : room}`}>
      {Form ? <Form variant="card" cta={cta} sector={sector} goal={goal} /> : children}
    </div>
  );
}
