import Link from 'next/link';
import { a11y } from '@/content/v2/navigation';

// Il marchio esiste solo come raster con fondo trasparente: è usato come
// maschera CSS, così prende il colore del testo.
const MARK_STYLE = {
  WebkitMaskImage: 'url(/images/brand/agria-logo-black-centered.svg)',
  maskImage: 'url(/images/brand/agria-logo-black-centered.svg)',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskSize: '120%',
  maskSize: '120%',
  WebkitMaskPosition: '56% 89%',
  maskPosition: '56% 89%',
};

// dark: sulla navbar scura
export default function Logo({ className = '', dark = false, ...rest }) {
  return (
    <Link
      href="/"
      aria-label={a11y.home}
      className={`${dark ? 'v2-focus-dark text-agria-white' : 'v2-focus text-agria-ink'} inline-flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-md text-[19px] tracking-[-0.02em] ${className}`}
      {...rest}
    >
      <span aria-hidden="true" className="block h-[26px] w-[26px] bg-current" style={MARK_STYLE} />
      <span aria-hidden="true" className="leading-none">
        <span className="font-medium">Agria</span> <span className={`font-light ${dark ? 'text-white/65' : 'text-agria-grey'}`}>System</span>
      </span>
    </Link>
  );
}
