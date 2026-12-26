import { useEffect } from 'react';

// Barra in alto che si ritira mentre si scende e torna appena si risale.
// Cambia solo l'attributo data-away: lo spostamento è una trasformazione CSS
// (.v2-head in globals.css), quindi la pagina non si muove (niente CLS).
// La barra resta sempre visibile:
// - nei primi 140 px della pagina;
// - con un menu aperto (keep);
// - quando il focus della tastiera è su una sua voce: arrivandoci con Tab torna.
const FROM = 140; // px dall'inizio della pagina prima di poterla ritirare
const DOWN = 12; // px di discesa continua per ritirarla
const UP = 6; // px di risalita per riaverla

const focused = (node) => Boolean(node.querySelector(':focus-visible'));

export function useAway(ref, keep, page) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const show = () => node.removeAttribute('data-away');
    show();
    if (keep) return undefined;

    const top = () => Math.min(Math.max(window.scrollY, 0), document.documentElement.scrollHeight - window.innerHeight);
    let turn = top(); // punto in cui è cambiata la direzione
    let last = turn;
    let locked = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      // finestra o menu aperti: la pagina è bloccata e la sua posizione non conta
      if (document.body.style.overflow === 'hidden') {
        locked = true;
        return;
      }
      const y = top();
      if (locked) {
        locked = false;
        turn = y;
        last = y;
        return;
      }
      if (y === last) return;
      const away = node.hasAttribute('data-away');
      if (y > last !== last > turn) turn = last;
      last = y;
      if (y <= FROM) show();
      else if (!away && y - turn > DOWN && !focused(node)) node.setAttribute('data-away', '');
      else if (away && turn - y > UP) show();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    node.addEventListener('focusin', show);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      node.removeEventListener('focusin', show);
    };
  }, [ref, keep, page]);
}
