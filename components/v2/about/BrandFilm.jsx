import Icon from '../Icon';
import Filari from '../Filari';

// Apertura di "Su di noi": un breve film di marca disegnato in HTML e CSS (nessun
// file video, pochi KB). Quattro inquadrature in 17 secondi: i prodotti, i
// passaggi sparsi, i passaggi allineati, il marchio. Si ripete due volte e resta
// sul marchio. Con meno movimento, o senza animazioni, si vede solo l'ultima.
// Con film.video compilato (content/v2/about.js) mostra il video vero.
const MARK = {
  WebkitMaskImage: 'url(/images/brand/agria-logo-black-centered.svg)',
  maskImage: 'url(/images/brand/agria-logo-black-centered.svg)',
  WebkitMaskRepeat: 'no-repeat',
  maskRepeat: 'no-repeat',
  WebkitMaskSize: '120%',
  maskSize: '120%',
  WebkitMaskPosition: '56% 89%',
  maskPosition: '56% 89%',
};
const PRODUCTS = ['bed', 'fork', 'wine', 'olive'];
// posizione sparsa di ogni passaggio rispetto al suo posto in fila
const SCATTER = [
  ['-32%', '-122%', '-9deg'],
  ['-16%', '-40%', '7deg'],
  ['10%', '22%', '6deg'],
  ['34%', '-128%', '-7deg'],
  ['-14%', '-34%', '5deg'],
  ['36%', '-96%', '-10deg'],
];

export default function BrandFilm({ film }) {
  const frame = 'v2-film v2-scene v2-tone-notte aspect-[4/5] w-full rounded-v2-panel sm:aspect-[16/9] lg:aspect-[21/9]';
  if (film.video) {
    return <video className={`${frame} object-cover`} src={film.video.src} poster={film.video.poster} aria-label={film.alt} autoPlay muted loop playsInline />;
  }
  return (
    <div role="img" aria-label={film.alt} className={frame}>
      <Filari drift />
      <div aria-hidden="true" className="absolute inset-0 text-center text-agria-white">
        <div className="v2-shot v2-shot-1">
          <ul className="flex gap-4 sm:gap-7">
            {PRODUCTS.map((name, i) => (
              <li key={name} className="v2-film-pop inline-flex h-14 w-14 items-center justify-center rounded-v2-panel bg-agria-white/10 text-agria-green-bright sm:h-24 sm:w-24" style={{ '--i': i }}>
                <Icon name={name} size={44} strokeWidth={1.1} className="h-8 w-8 sm:h-12 sm:w-12" />
              </li>
            ))}
          </ul>
          <p>{film.shots[0]}</p>
        </div>
        <div className="v2-shot v2-shot-steps">
          <ul className="relative grid grid-cols-3 gap-2.5 sm:gap-3 lg:grid-cols-6">
            <li className="v2-film-line absolute left-[4%] right-[4%] top-1/2 hidden h-px bg-agria-green-bright lg:block" />
            {film.chips.map((chip, i) => (
              <li
                key={chip.label}
                className="v2-film-chip relative flex flex-col items-center gap-1.5 rounded-v2-card bg-agria-white px-3 py-3 text-[0.8125rem] font-medium text-agria-graphite shadow-v2-pop sm:min-w-[118px] sm:py-4 sm:text-[0.9375rem]"
                style={{ '--x': SCATTER[i][0], '--y': SCATTER[i][1], '--r': SCATTER[i][2] }}
              >
                <span className="text-agria-green-dark">
                  <Icon name={chip.icon} size={24} />
                </span>
                {chip.label}
              </li>
            ))}
          </ul>
          <p className="relative">
            <span className="v2-film-a">{film.shots[1]}</span>
            <span className="v2-film-b absolute inset-x-0 top-0">{film.shots[2]}</span>
          </p>
        </div>
        <div className="v2-shot v2-shot-end">
          <span className="flex items-center gap-4 text-[2rem] tracking-[-0.02em] sm:gap-6 sm:text-[4rem]">
            <span className="block h-12 w-12 bg-agria-green-bright sm:h-20 sm:w-20" style={MARK} />
            <span className="leading-none">
              <span className="font-medium">Agria</span> <span className="font-light text-white/75">System</span>
            </span>
          </span>
          <p>{film.claim}</p>
        </div>
      </div>
    </div>
  );
}
