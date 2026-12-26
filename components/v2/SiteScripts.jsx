'use client';

import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { track } from '@vercel/analytics';

const FormDialog = dynamic(() => import('./form/FormDialog'), { ssr: false });

// Un solo componente client per tutto il sito (Prompt 38):
// - comparsa mentre si scorre: gli elementi [data-reveal] ricevono data-in una
//   volta sola (IntersectionObserver); anche [data-view] (demo, schemi, tessere);
// - scene in movimento: [data-view] ha data-play solo finché è sullo schermo,
//   così fuori vista non si anima niente (globals.css);
// - dal telefono, senza mouse, le schede [data-lit] ricevono data-now quando
//   passano a metà schermo: è lo stato che al computer dà il puntatore;
// - i collegamenti [data-form] aprono la finestra con il modulo; il codice del
//   modulo si scarica al primo clic. Senza JavaScript portano a /contatti;
// - eventi di Vercel Web Analytics, senza dati personali e con al massimo le
//   proprietà cta e pagina: cta_click, whatsapp_click, telefono_click
//   (modulo_passo1 e modulo_inviato partono dal modulo, concierge_* dal concierge).
export default function SiteScripts() {
  const pathname = usePathname();
  const [request, setRequest] = useState(null);
  const [open, setOpen] = useState(false);
  const openerRef = useRef(null);
  const counter = useRef(0);

  // comparsa: si ripete a ogni cambio pagina per i nuovi elementi
  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]:not([data-in]), [data-view]:not([data-in])');
    if (!nodes.length) return undefined;
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.setAttribute('data-in', ''));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute('data-in', '');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const toggle = (name) => (entries) => entries.forEach((entry) => entry.target.toggleAttribute(name, entry.isIntersecting));
    const scenes = new IntersectionObserver(toggle('data-play'), { threshold: 0.3 });
    document.querySelectorAll('[data-view]').forEach((node) => scenes.observe(node));
    let cards = null;
    if (window.matchMedia('(hover: none)').matches) {
      cards = new IntersectionObserver(toggle('data-now'), { rootMargin: '-38% 0px -42% 0px' });
      document.querySelectorAll('[data-lit]').forEach((node) => cards.observe(node));
    }
    return () => {
      scenes.disconnect();
      cards?.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a');
      if (!link) return;
      const pagina = window.location.pathname;
      const cta = link.dataset.cta;
      const props = { ...(cta ? { cta } : {}), pagina };
      if (link.dataset.kind === 'whatsapp') {
        track('whatsapp_click', props);
        return;
      }
      if (link.protocol === 'tel:') {
        track('telefono_click', props);
        return;
      }
      if (!('form' in link.dataset)) return;
      track('cta_click', props);
      // nella pagina contatti il modulo è già lì: si scorre fino a quello
      const inPage = document.getElementById('modulo');
      if (inPage) {
        event.preventDefault();
        inPage.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
        inPage.querySelector('h2, h3')?.focus({ preventScroll: true });
        return;
      }
      event.preventDefault();
      const defaults = document.querySelector('[data-form-defaults]')?.dataset || {};
      openerRef.current = link;
      counter.current += 1;
      setRequest({ id: counter.current, cta: cta || '', sector: link.dataset.sector || defaults.sector || '', goal: link.dataset.goal || defaults.goal || '' });
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    openerRef.current?.focus?.();
  }, []);

  // cambio pagina (per esempio dal link al progetto dopo l'invio): si chiude
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return request ? <FormDialog open={open} request={request} onClose={close} /> : null;
}
