import JsonLd from '@/components/agria/seo/JsonLd';
import ContactForm from '@/components/v2/form/ContactForm';
import { Breadcrumbs, Title, Wrap } from '@/components/v2/ui';
import { Faq } from '@/components/v2/sections';
import { meta, page, updated } from '@/content/v2/contact';
import { contact, labels, whatsappHref } from '@/content/v2/site';
import { pageMetadata } from '@/lib/seo';
import { breadcrumbNode, faqNode, graph, webPageNode } from '@/lib/schema';

// Contatti (Prompt 38, punti 4.2.14 e 7.7): a sinistra titolo, passi e
// recapiti; a destra il modulo in due passi. Nessun calendario; l'indirizzo
// email non compare come contatto.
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
        <Wrap className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <Breadcrumbs items={crumbs} className="mb-6 [&>ol]:justify-start" />
            <Title as="h1" size="h1" title={page.title} className="text-balance" />
            <p className="mt-6 text-v2-sub text-agria-grey">{page.sub}</p>
            <ol className="mt-10 space-y-5 border-t border-agria-border pt-8">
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
            <dl className="mt-10 grid gap-3 sm:grid-cols-2">
              <div className="v2-tile">
                <dt className="text-sm text-agria-grey">{page.whatsapp}</dt>
                <dd className="mt-1">
                  <a href={whatsappHref(meta.path)} target="_blank" rel="noopener noreferrer" data-kind="whatsapp" data-cta="contatti" className="v2-link text-lg">
                    {contact.phone}
                    <span className="sr-only"> {labels.newTab}</span>
                  </a>
                </dd>
              </div>
              <div className="v2-tile">
                <dt className="text-sm text-agria-grey">{page.phone}</dt>
                <dd className="mt-1">
                  <a href={contact.phoneHref} data-cta="contatti" className="v2-link text-lg">
                    {contact.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div id="modulo" className="scroll-mt-28">
            <ContactForm variant="page" cta="contatti-pagina" />
          </div>
        </Wrap>
      </section>
      <Faq items={page.faq} />
    </>
  );
}
