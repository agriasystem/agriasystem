import Icon from '../Icon';
import { Bubble, Window } from '../Scene';
import { cx } from '../ui';

// Scena dell'apertura: conversazione → richiesta nel gestionale → conferma di
// una persona → pagamento. Solo HTML e CSS, nessun video: i passi entrano in
// ordine e restano, poi si accendono a turno finché la scena è sullo schermo
// (globals.css, v2-arrive e v2-nudge). Dati di esempio: content/v2/home.js.

// passo i della scena: fuori entra, dentro si solleva quando tocca a lui
function Beat({ i, className = '', inner = '', children }) {
  return (
    <div className={cx('v2-arrive', className)} style={{ '--sd': `${250 + i * 380}ms` }}>
      <div className={cx('v2-nudge', inner)} style={{ '--i': i }}>
        {children}
      </div>
    </div>
  );
}

function Small({ i, icon, title, text, className, muted, accent = '' }) {
  return (
    <Beat i={i} className="flex" inner={cx('flex-1 rounded-v2-card p-3.5 shadow-v2-pop sm:p-4', className)}>
      <span className={cx('v2-beat inline-flex', accent)} style={{ '--i': i }}>
        <Icon name={icon} size={20} />
      </span>
      <p className="mt-2 text-[0.9375rem] font-medium leading-snug">{title}</p>
      <p className={cx('text-sm leading-snug', muted)}>{text}</p>
    </Beat>
  );
}

export default function HeroScene({ scene }) {
  const { chat, question, reply, record, confirm, payment } = scene;
  return (
    <figure data-view style={{ '--n': 5 }} className="relative mx-auto w-full max-w-[540px] lg:mr-0">
      <div role="img" aria-label={scene.alt}>
        <div aria-hidden="true">
          <Window title={chat.title} className="relative z-10 mr-6 sm:mr-14">
            <div className="space-y-2.5 p-4 pb-7">
              <p className="text-center font-agria-mono text-xs text-agria-grey">{chat.time}</p>
              <Beat i={0}>
                <Bubble me>{question}</Bubble>
              </Beat>
              <Beat i={1}>
                <Bubble>{reply}</Bubble>
              </Beat>
            </div>
          </Window>
          <Beat i={2} className="relative z-20 -mt-4 ml-6 sm:ml-20" inner="rounded-v2-card bg-agria-white p-4 text-agria-graphite shadow-v2-pop sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="flex items-center gap-2.5 whitespace-nowrap text-[0.9375rem] font-medium">
                <span className="hidden h-8 w-8 items-center justify-center rounded-v2-tile bg-agria-offwhite text-agria-green-dark sm:inline-flex">
                  <Icon name="database" size={18} />
                </span>
                {record.title}
              </span>
              <span className="whitespace-nowrap rounded-v2-btn bg-[#F6E7BF] px-2.5 py-1 text-[0.8125rem] font-medium text-[#5E4308]">{record.status}</span>
            </div>
            <dl className="mt-3 divide-y divide-agria-border border-t border-agria-border text-[0.9375rem]">
              {record.rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-2">
                  <dt className="text-agria-grey">{label}</dt>
                  <dd className="text-right font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Beat>
          <div className="relative z-30 mt-3 grid grid-cols-2 gap-3 sm:mr-6">
            <Small i={3} icon="click" title={confirm.title} text={confirm.text} className="bg-agria-green-bright text-agria-ink" muted="text-agria-ink/75" />
            <Small i={4} icon="card" title={payment.title} text={payment.text} className="bg-agria-ink text-agria-white" muted="text-agria-white/70" accent="text-agria-green-bright" />
          </div>
        </div>
      </div>
      <figcaption className="mt-5 font-agria-mono text-xs uppercase tracking-[0.06em] text-agria-white/80">{scene.caption}</figcaption>
    </figure>
  );
}
