import { faFacebookF } from '@fortawesome/free-brands-svg-icons/faFacebookF';
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram';
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn';

// Loghi dei profili social: i tracciati ufficiali di Font Awesome Brands, in linea
// e nel colore del testo. Decorativi: il nome del social è sempre scritto accanto o
// letto dagli screen reader.
const ICONS = { linkedin: faLinkedinIn, instagram: faInstagram, facebook: faFacebookF };

export default function SocialIcon({ name, size = 20, className = '' }) {
  const [w, h, , , d] = ICONS[name].icon;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${w} ${h}`} fill="currentColor" aria-hidden="true" focusable="false" className={className}>
      <path d={d} />
    </svg>
  );
}
