import Scene from './Scene';
import { HeroButtons, longTitle } from './sections';
import { Breadcrumbs, Label, Section, Title, Wrap, cx, stagger, whole } from './ui';

// Blocchi con un esempio illustrato, usati dalle pagine servizio e
// sotto-servizio. Scene: content/v2/illustrations.js.

// Apertura a due colonne: testo e bottoni a sinistra, scena a destra
export function SplitHero({ crumbs, label, h1, sub, scene, ...buttons }) {
  return (
    <section className="bg-agria-white pb-v2-sec pt-[6.75rem] md:pt-[8.5rem]">
      <Wrap>
        <Breadcrumbs items={crumbs} className="mb-8 lg:mb-10" align="start" />
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
          <div>
            {label && <Label className="mb-4">{label}</Label>}
            <Title as="h1" size="page" title={h1} className={cx('v2-enter text-balance', longTitle(h1))} />
            <p style={stagger(1, 90)} className="v2-enter mt-5 max-w-[36rem] text-pretty text-[1.125rem] leading-relaxed text-agria-grey sm:mt-6 sm:text-[1.25rem]">{whole(sub)}</p>
            <div style={stagger(2, 90)} className="v2-enter mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <HeroButtons {...buttons} />
            </div>
          </div>
          <Scene scene={scene} className="min-h-[380px] lg:min-h-[520px]" />
        </div>
      </Wrap>
    </section>
  );
}

// Problema economico: testo e, accanto, la situazione disegnata
export function Problem({ label, title, text, scene, children }) {
  return (
    <Section aria-labelledby="problema">
      <Wrap>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
          <div data-reveal>
            {label && <Label className="mb-3">{label}</Label>}
            <Title title={title} id="problema" className="text-balance" />
            <p className="mt-5 max-w-[36rem] text-pretty text-[1.0625rem] leading-relaxed text-agria-grey sm:text-lg">{whole(text)}</p>
          </div>
          <Scene scene={scene} compact className="min-h-[340px] lg:min-h-[420px]" />
        </div>
        {children && <div className="mt-8 md:mt-12">{children}</div>}
      </Wrap>
    </Section>
  );
}

// Riquadro a metà pagina: scena a sinistra e testo a destra, su pannello chiaro
export function Feature({ title, text, scene }) {
  return (
    <Section aria-labelledby="in-pratica">
      <Wrap>
        <div className="v2-panel grid grid-cols-1 items-center gap-7 p-2.5 pb-8 sm:p-4 sm:pb-10 lg:grid-cols-[1.12fr_1fr] lg:gap-14 lg:pb-4">
          <Scene scene={scene} compact className="min-h-[340px] !rounded-v2-card lg:min-h-[440px]" />
          <div data-reveal className="px-3 sm:px-6 lg:pl-0 lg:pr-12">
            <Title title={title} id="in-pratica" className="text-balance" />
            <p className="mt-5 text-pretty text-[1.0625rem] leading-relaxed text-agria-grey sm:text-lg">{whole(text)}</p>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}
