// Trama di fondo delle scene: curve di livello come i filari di una vigna.
// drift: apertura della home. Le stesse curve si dividono in tre strati che
// ondeggiano ognuno con il suo passo, e un quarto strato più chiaro si accende e
// si spegne: le linee si avvicinano e si allontanano come un campo con il vento.
// Si muovono solo transform e opacity di interi SVG, quindi nessun ridisegno.
const LINES = Array.from({ length: 17 }, (_, i) => i * 36 - 90);
const curve = (y) => `M-40 ${y + 60} C 120 ${y - 40}, 250 ${y + 120}, 400 ${y + 30} S 600 ${y - 50}, 660 ${y + 10}`;

function Lines({ lines, opacity, width = 1.25, className = '', style }) {
  return (
    <svg className={`v2-filari ${className}`} style={style} viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <g fill="none" stroke="#fff" strokeOpacity={opacity} strokeWidth={width}>
        {lines.map((y) => (
          <path key={y} vectorEffect="non-scaling-stroke" d={curve(y)} />
        ))}
      </g>
    </svg>
  );
}

export default function Filari({ drift = false }) {
  if (!drift) return <Lines lines={LINES} opacity=".17" />;
  return (
    <>
      {[0, 1, 2].map((layer) => (
        <Lines key={layer} lines={LINES.filter((_, i) => i % 3 === layer)} opacity=".19" className="v2-onda" style={{ '--o': layer }} />
      ))}
      <Lines lines={LINES.filter((_, i) => i % 4 === 1)} opacity=".5" width={1.4} className="v2-onda v2-onda-luce" style={{ '--o': 1 }} />
    </>
  );
}
