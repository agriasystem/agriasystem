import Icon from '../Icon';
import { Bubble, Window } from '../Scene';
import PauseButton from './PauseButton';

// Scena dell'apertura: conversazione → richiesta nel gestionale → conferma di
// una persona → pagamento. Solo HTML e CSS, nessun video: i passi compaiono con
// un ciclo di 14 secondi (globals.css, v2-loop). Dati di esempio: content/v2/home.js.
export default function HeroScene({ scene }) {
  const { chat, question, reply, record, confirm, payment } = scene;
  return (
    <figure className="relative mx-auto w-full max-w-[540px] lg:mr-0">
      <div role="img" aria-label={scene.alt}>
        <div aria-hidden="true">
          <Window title={chat.title} className="relative z-10 mr-6 sm:mr-14">
            <div className="space-y-2.5 p-4 pb-6">
              <p className="v2-loop v2-loop-1 text-center font-agria-mono text-[11px] text-agria-grey">{chat.time}</p>
              <Bubble me className="v2-loop v2-loop-1">
                {question}
              </Bubble>
              <Bubble className="v2-loop v2-loop-2">{reply}</Bubble>
            </div>
          </Window>
          <div className="v2-loop v2-loop-3 relative z-20 -mt-4 ml-6 rounded-v2-card bg-agria-white p-4 text-agria-graphite shadow-v2-pop sm:ml-20 sm:p-5">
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
          </div>
          <div className="relative z-30 mt-3 grid grid-cols-2 gap-3 sm:mr-6">
            <div className="v2-loop v2-loop-4 rounded-v2-card bg-agria-green-bright p-3.5 text-agria-ink shadow-v2-pop sm:p-4">
              <Icon name="click" size={20} />
              <p className="mt-2 text-[0.9375rem] font-medium leading-snug">{confirm.title}</p>
              <p className="text-sm leading-snug text-agria-ink/75">{confirm.text}</p>
            </div>
            <div className="v2-loop v2-loop-5 rounded-v2-card bg-agria-ink p-3.5 text-agria-white shadow-v2-pop sm:p-4">
              <span className="text-agria-green-bright">
                <Icon name="card" size={20} />
              </span>
              <p className="mt-2 text-[0.9375rem] font-medium leading-snug">{payment.title}</p>
              <p className="text-sm leading-snug text-agria-white/70">{payment.text}</p>
            </div>
          </div>
        </div>
      </div>
      <figcaption className="mt-5 flex items-center justify-between font-agria-mono text-[11px] uppercase tracking-[0.06em] text-agria-white/80">
        {scene.caption}
        <PauseButton pause={scene.pause} play={scene.play} />
      </figcaption>
    </figure>
  );
}
