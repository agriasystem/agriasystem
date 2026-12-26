// Trama di fondo delle scene: curve di livello come i filari di una vigna.
// drift: si muove lentamente (solo apertura della home).
const LINES = Array.from({ length: 17 }, (_, i) => i * 36 - 90);

export default function Filari({ drift = false }) {
  return (
    <svg className="v2-filari" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g className={drift ? 'v2-drift' : undefined} fill="none" stroke="#fff" strokeOpacity=".17" strokeWidth="1.25">
        {LINES.map((y) => (
          <path key={y} vectorEffect="non-scaling-stroke" d={`M-40 ${y + 60} C 120 ${y - 40}, 250 ${y + 120}, 400 ${y + 30} S 600 ${y - 50}, 660 ${y + 10}`} />
        ))}
      </g>
    </svg>
  );
}
