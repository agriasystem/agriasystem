import Filari from '../Filari';
import Icon from '../Icon';
import { cx } from '../ui';

// Copertina disegnata di un articolo senza fotografia: una cifra o una parola
// chiave sul fondo a filari del sito. cover: { tone, icon, figure, caption }
// nel file dell'articolo. Toni: bosco, grano, vino, olio, terra, notte.
// Ripete informazioni del titolo e del testo: per questo è decorativa.
export default function PostCover({ cover, large = false, small = false, className = '' }) {
  return (
    <div aria-hidden="true" className={cx('v2-scene flex flex-col justify-between', `v2-tone-${cover.tone}`, large ? 'gap-10 p-6 sm:p-9' : small ? 'p-3 sm:p-5' : 'p-5', className)}>
      <Filari />
      <span className={cx('relative inline-flex shrink-0 items-center justify-center rounded-v2-tile bg-agria-white/15 text-agria-white', large ? 'h-12 w-12' : small ? 'h-8 w-8 sm:h-10 sm:w-10' : 'h-10 w-10')}>
        <Icon name={cover.icon} size={large ? 24 : 20} />
      </span>
      <span className="relative block">
        <span className={cx('block font-medium leading-none tracking-[-0.03em] text-agria-white', large ? 'text-[clamp(3.25rem,7vw,5.75rem)]' : small ? 'text-[1.875rem] sm:text-[2.75rem]' : 'text-[2.75rem]')}>{cover.figure}</span>
        <span className={cx('mt-2 leading-snug text-agria-white', large ? 'block max-w-[22rem] text-lg' : small ? 'hidden max-w-[16rem] text-[0.9375rem] sm:block' : 'block max-w-[16rem] text-[0.9375rem]')}>{cover.caption}</span>
      </span>
    </div>
  );
}
