import Segno from './Segno';

// Apertura del sito: il segno si compone su fondo scuro, poi il pannello scorre
// via lungo la sua diagonale. Dura poco più di un secondo e si vede solo alla
// prima pagina della visita. La pagina sotto è già disegnata e si può toccare
// (pointer-events: none), quindi non ritarda né il contenuto né i motori.
//
// INTRO va nell'head, prima del disegno: decide se mostrarla. Parte solo quando si
// entra nel sito da fuori: dentro il sito le pagine cambiano senza ricaricare, e
// ricaricando, tornando indietro o aprendo un collegamento interno in una nuova
// scheda non si ripete. Non serve salvare niente nel browser (lo dichiara la cookie
// policy). Non parte nemmeno con meno movimento, con un'ancora nell'indirizzo o in
// una scheda aperta in secondo piano. Toglie da sé l'attributo quando ha finito.
export const INTRO = `(function(){try{var h=document.documentElement,n=performance.getEntriesByType('navigation')[0],r=document.referrer;if((n&&n.type!=='navigate')||(r&&new URL(r).host===location.host)||location.hash||document.visibilityState==='hidden'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;h.setAttribute('data-intro','');setTimeout(function(){h.removeAttribute('data-intro')},1700)}catch(e){}})()`;

export default function Intro() {
  return (
    <div className="v2-intro" aria-hidden="true">
      <span className="v2-intro-panel" />
      <span className="v2-intro-edge" />
      <span className="v2-intro-mark">
        <Segno size={92} />
      </span>
    </div>
  );
}
