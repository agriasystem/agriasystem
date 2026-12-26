import JsonLd from '@/components/agria/seo/JsonLd';
import ContactForm from '@/components/v2/form/ContactForm';
import Icon from '@/components/v2/Icon';
import { Breadcrumbs, Title, Wrap, stagger, whole } from '@/components/v2/ui';
import { Faq } from '@/components/v2/sections';
import { meta, page, updated } from '@/content/v2/contact';
import { contact, labels, whatsappHref } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';

// Contatti (Prompt 38, punti 4.2.14 e 7.7): a sinistra titolo, passi e
// recapiti; a destra il modulo a domande. Da telefono: titolo, modulo, poi
// passi e recapiti (Prompt 39, 3.3). Nessun calendario; l'indirizzo email non
// compare come contatto.
export const metadata = pageMetadata(meta);

const crumbs = [
  { name: labels.home, path: '/' },
  { name: 'Contatti', path: meta.path },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph([webPageNode({ ...meta, type: 'ContactPage', about: true, extra: { dateModified: updated } }), breadcrumbNode(crumbs), faqNode(page.faq, meta.path)])} />
      <section className="bg-agria-white pb-v2-sec pt-[7.25rem] md:pt-[10rem]">
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10">
          <div className="min-w-0">
            <Breadcrumbs items={crumbs} className="mb-6 [&>ol]:justify-start" />
            <Title as="h1" size="h1" title={page.title} className="v2-enter text-balance" />
            <p style={stagger(1, 90)} className="v2-enter mt-5 text-v2-sub text-agria-grey sm:mt-6">{whole(page.sub)}</p>
          </div>
          <div id="modulo" data-concierge-off="" className="scroll-mt-28 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <ContactForm variant="page" cta="contatti-pagina" />
          </div>
          <div data-reveal>
            <ol className="space-y-5 border-t border-agria-border pt-8">
              {page.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="mt-1 font-agria-mono text-xs text-agria-green-dark">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="block text-lg font-medium leading-snug text-agria-graphite">{step.title}</span>
                    <span className="mt-1 block text-base text-agria-grey">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="v2-tile mt-10 !p-6">
              <p className="text-sm text-agria-grey">{page.contactLabel}</p>
              <p className="mt-1 text-2xl font-medium tracking-[-0.01em] text-agria-graphite">{contact.phone}</p>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                <a href={whatsappHref(meta.path)} target="_blank" rel="noopener noreferrer" data-kind="whatsapp" data-cta="contatti" className="v2-btn v2-btn-dark">
                  <Icon name="message" size={18} />
                  {labels.whatsappShort}
                  <span className="sr-only"> {labels.newTab}</span>
                </a>
                <a href={contact.phoneHref} data-cta="contatti" className="v2-btn v2-btn-secondary">
                  <Icon name="phone" size={18} />
                  {page.call}
                </a>
              </div>
            </div>
          </div>
        </Wrap>
      </section>
      <Faq items={page.faq} />
    </>
  );
}
