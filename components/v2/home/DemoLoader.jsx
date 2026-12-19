'use client';

import { useEffect, useRef, useState } from 'react';

// Carica la demo animata solo quando la sezione sta per entrare in vista.
// Prima (e senza JavaScript) resta la versione ferma passata come children:
// stessi passi, stesso spazio.
export default function DemoLoader({ demo, children }) {
  const ref = useRef(null);
  const [Demo, setDemo] = useState(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        import('./AssistantDemo').then((module) => setDemo(() => module.default));
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="min-w-0">{Demo ? <Demo demo={demo} /> : children}</div>;
}
