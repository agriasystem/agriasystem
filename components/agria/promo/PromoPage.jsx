import BrandLockup from '@/components/agria/BrandLockup';
import { Button, Container, Eyebrow, Heading, Text } from '@/components/agria/ui';
import { areas, contact, courtesy, how, label } from '@/content/agria/promo';
import { site } from '@/lib/data';
import InterestButton from './InterestButton';

// Pagina /promo nello stile del kit «Promo del mese» (Foglio di stile), con
// titoli, raggi e pulsanti del sito v2 (Prompt 38): copertina
// chiara, schede d'area su fondo chiaro con due aloni verdi, chiusura scura.
const HALO_LIGHT =
  'bg-agria-offwhite bg-[radial-gradient(60%_40%_at_12%_0%,rgba(79,143,87,.12),transparent_70%),radial-gradient(55%_40%_at_100%_100%,rgba(122,224,152,.16),transparent_70%)]';
const HALO_DARK =
  'bg-agria-ink bg-[radial-gradient(55%_70%_at_15%_0%,rgba(122,224,152,.16),transparent_70%),radial-gradient(50%_70%_at_100%_100%,rgba(79,143,87,.22),transparent_70%)]';
const SECTION = 'py-14 md:py-24';
const FOCUS_DARK =
  'rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-agria-green-bright focus-visible:ring-offset-4 focus-visible:ring-offset-agria-ink';

const Icon = ({ d, className = '' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`h-5 w-5 shrink-0 ${className}`}
  >
    <path d={d} />
  </svg>
);
const CHECK = 'M4 10.5l4 4 8-9';
const PLUS = 'M10 3.5v13M3.5 10h13';
const CHAT = 'M4 15.5l1-3.2A6.5 6.5 0 1 1 7.6 15L4 15.5z';

// "+393347668669" → "+39 334 766 8669"; gli altri numeri restano come arrivano
const phoneLabel = (number) => number.replace(/^(\+39)(\d{3})(\d{3})(\d{3,4})$/, '$1 $2 $3 $4');
const sentences = (title) => title.match(/[^.!?]+[.!?]*/g).map((s) => s.trim()).filter(Boolean);

function TopBar({ eyebrow }) {
  return (
    <Container as="header" className="flex items-center justify-between gap-4 py-6">
      <BrandLockup tone="light" prefetch={false} />
      <Eyebrow as="span">{eyebrow}</Eyebrow>
    </Container>
  );
}

function Cover({ promo, email }) {
  const [first, ...rest] = sentences(promo.titolo);
  // "30% in meno sul pacchetto…": la percentuale in grande, il resto accanto
  const [, percent, after] = promo.sottotitolo?.match(/^(\d+\s?%)\s+([\s\S]+)$/) ?? [];
  return (
    <section>
      <Container className="pb-14 pt-10 md:pb-24 md:pt-20">
        <h1 className="max-w-[16ch] text-[clamp(2.75rem,1.6rem+5vw,5.75rem)] font-medium leading-[1.05] tracking-[-0.012em]">
          {first}
          {rest.length > 0 && <span className="block text-agria-green-dark">{rest.join(' ')}</span>}
        </h1>
        <div className="mt-10 max-w-3xl border-t border-agria-border pt-8 md:mt-14">
          {promo.sottotitolo && (
            <p className="flex items-center gap-5 text-[1.0625rem] leading-[1.4] md:gap-8 md:text-agria-lg">
              {percent && (
                <span className="shrink-0 text-[4.5rem] font-light leading-[.9] tracking-[-0.05em] text-agria-green-dark md:text-[7rem]">{percent}</span>
              )}{' '}
              <span>{after ?? promo.sottotitolo}</span>
            </p>
          )}
          {promo.invito && <p className="mt-8 rounded-v2-card bg-agria-offwhite px-6 py-5 text-agria-body">{promo.invito}</p>}
          <div className="mt-6">
            <InterestButton email={email} />
          </div>
        </div>
      </Container>
    </section>
  );
}

function AreaCard({ name }) {
  const area = areas.items.find((item) => item.match.test(name));
  const rows = area?.extras ?? [];
  return (
    <li className="flex flex-col">
      <h3>
        <Eyebrow as="span" className="block">
          {name}
        </Eyebrow>
        {area && <span className="mt-3 block text-[1.625rem] font-medium leading-[1.2] tracking-[-0.012em] lg:min-h-[2.4em]">{area.title}</span>}
      </h3>
      <div className="mt-6 flex-1 rounded-v2-card border border-agria-border bg-agria-white px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pb-4">
          <Eyebrow as="span">{areas.badge}</Eyebrow>
          <span className="whitespace-nowrap rounded bg-agria-green-dark px-3 py-1 text-agria-sm font-medium text-agria-white">{areas.discount}</span>
        </div>
        <ul>
          <li className="flex gap-3 border-t border-agria-border py-3 text-agria-grey">
            <Icon d={CHECK} className="mt-0.5" />
            <span className="text-[1rem] leading-normal">{areas.base}</span>
          </li>
          {rows.map((row) => (
            <li key={row} className="flex gap-3 border-t border-agria-border py-3">
              <Icon d={PLUS} className="mt-0.5 text-agria-green-dark" />
              <span className="text-[1rem] leading-normal">{row}</span>
            </li>
          ))}
        </ul>
        <p className="border-t border-agria-border pt-4 text-agria-sm text-agria-grey">{areas.note}</p>
      </div>
    </li>
  );
}

function Areas({ names }) {
  return (
    <section aria-labelledby="promo-aree" className={`${HALO_LIGHT} ${SECTION}`}>
      <Container>
        <Heading id="promo-aree" className="max-w-[22ch] !font-medium">
          {areas.title}
        </Heading>
        <ul className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-3 lg:gap-6">
          {names.map((name) => (
            <AreaCard key={name} name={name} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

function Facts({ className = '' }) {
  return (
    <ul className={`flex flex-col gap-3 rounded-v2-card bg-agria-offwhite px-6 py-5 sm:flex-row sm:gap-10 ${className}`}>
      {how.facts.map((fact) => (
        <li key={fact} className="flex items-center gap-3">
          <Icon d={CHECK} className="text-agria-green-dark" />
          <span className="text-[1rem] leading-normal">{fact}</span>
        </li>
      ))}
    </ul>
  );
}

function HowItWorks() {
  return (
    <section aria-labelledby="promo-come-funziona" className={SECTION}>
      <Container>
        <Heading id="promo-come-funziona" className="!font-medium">{how.title}</Heading>
        <ol className="mt-8 border-b border-agria-border md:mt-12 lg:grid lg:grid-cols-3 lg:gap-6 lg:border-b-0">
          {how.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 border-t border-agria-border py-6">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-agria-green-dark font-agria-mono text-agria-green-dark"
              >
                {index + 1}
              </span>
              <div>
                <Heading level="h3">{step.title}</Heading>
                <p className="mt-1 text-[1rem] leading-normal text-[#54595A]">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <Facts className="mt-8 lg:mt-6" />
      </Container>
    </section>
  );
}

function Courtesy() {
  return (
    <section>
      <Container className="pb-14 pt-10 md:pb-24 md:pt-20">
        <Heading level="display" className="max-w-[18ch] !font-medium">
          {courtesy.title}
        </Heading>
        <Text size="lg" className="mt-8">
          {site.positioning}
        </Text>
        <Facts className="mt-10 max-w-3xl" />
      </Container>
    </section>
  );
}

const ContactRow = ({ name, href, children }) => (
  <li className="border-b border-white/[.18]">
    <a href={href} className={`flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4 ${FOCUS_DARK}`}>
      <Eyebrow as="span" onDark>
        {name}
      </Eyebrow>
      <span className="break-words text-[1rem]">{children}</span>
    </a>
  </li>
);

function Closing({ promo, contatto }) {
  return (
    <section aria-labelledby="promo-contatti" className={SECTION}>
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <div className="flex items-center gap-5">
            {contatto.foto && (
              // foto servita da Agria Commercial, già pronta: niente ottimizzatore
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={contatto.foto}
                alt=""
                width="112"
                height="112"
                loading="lazy"
                className="h-24 w-24 shrink-0 rounded-full bg-white/10 object-cover grayscale md:h-28 md:w-28"
              />
            )}
            <div>
              <h2 id="promo-contatti" className="text-[1.75rem] font-medium leading-[1.1] tracking-[-0.012em] md:text-[2.25rem]">
                {contatto.nome}
              </h2>
              {contatto.ruolo && <p className="mt-1.5 text-agria-body text-agria-on-dark-muted">{contatto.ruolo}</p>}
            </div>
          </div>
          {promo && <p className="mt-6 text-agria-lg">{contact.line}</p>}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {contatto.linkWhatsapp && (
              <Button variant="bright" href={contatto.linkWhatsapp} rel="noreferrer" className="min-h-[56px] !rounded-v2-btn !text-[1.0625rem] sm:px-8">
                <Icon d={CHAT} />
                {contact.whatsapp}
              </Button>
            )}
            {promo && <InterestButton email={contatto.email} onDark />}
          </div>
        </div>
        <ul className="self-start border-t border-white/[.18]">
          {contatto.whatsapp && (
            <ContactRow name={contact.phone} href={`tel:${contatto.whatsapp}`}>
              {phoneLabel(contatto.whatsapp)}
            </ContactRow>
          )}
          <ContactRow name={contact.email} href={`mailto:${contatto.email}`}>
            {contatto.email}
          </ContactRow>
          {promo?.pdf && (
            <ContactRow name={contact.pdf} href="/promo/brochure.pdf">
              {contact.pdfLink}
            </ContactRow>
          )}
        </ul>
      </Container>
    </section>
  );
}

export default function PromoPage({ promo, contatto }) {
  return (
    <>
      <TopBar eyebrow={promo ? label : courtesy.label} />
      <main>
        {promo ? (
          <>
            <Cover promo={promo} email={contatto.email} />
            {promo.aree.length > 0 && <Areas names={promo.aree} />}
            <HowItWorks />
          </>
        ) : (
          <Courtesy />
        )}
      </main>
      <footer className={`${HALO_DARK} text-agria-on-dark`}>
        <Closing promo={promo} contatto={contatto} />
        <Container>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 border-t border-white/10 py-6 text-agria-sm text-agria-on-dark-muted">
            <p>
              {site.name} · P.IVA {site.vat}
            </p>
            <a href="/privacy-policy" className={`underline-offset-4 hover:underline ${FOCUS_DARK}`}>
              Privacy
            </a>
          </div>
        </Container>
      </footer>
    </>
  );
}
