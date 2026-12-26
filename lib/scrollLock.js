// Blocca lo scorrimento della pagina sotto un menu o una finestra. Su iPhone
// overflow: hidden sul body non basta: la pagina si fissa nel punto in cui è e
// alla chiusura torna lì. Se nel frattempo si è cambiata pagina non si tocca.
export function lockScroll() {
  const { body } = document;
  const touch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const before = { overflow: body.style.overflow, position: body.style.position, top: body.style.top, left: body.style.left, right: body.style.right };
  const y = window.scrollY;
  const path = window.location.pathname;
  body.style.overflow = 'hidden';
  if (touch) Object.assign(body.style, { position: 'fixed', top: `-${y}px`, left: '0', right: '0' });
  return () => {
    Object.assign(body.style, before);
    if (touch && window.location.pathname === path) window.scrollTo({ top: y, behavior: 'instant' });
  };
}

// Tab e Maiusc+Tab restano dentro l'elemento
export function trapTab(event, root) {
  if (event.key !== 'Tab' || !root) return;
  const items = [...root.querySelectorAll('a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea, [tabindex="0"]')].filter((node) => node.offsetParent !== null && getComputedStyle(node).visibility !== 'hidden');
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && (document.activeElement === first || !root.contains(document.activeElement))) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && (document.activeElement === last || !root.contains(document.activeElement))) {
    event.preventDefault();
    first.focus();
  }
}
