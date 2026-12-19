import { ButtonLink, Label, Title, Wrap } from '@/components/v2/ui';

// Pagina 404 nel modello v2 (navbar e footer dal layout del gruppo). Stato
// 404 e noindex li imposta Next. Gli indirizzi senza pagina arrivano qui
// tramite app/(site)/[...pagina]/page.jsx.
export const metadata = {
  title: { absolute: 'Pagina non trovata | Agria System' },
  description: 'La pagina richiesta non esiste o è stata spostata.',
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-agria-white pb-v2-sec pt-40">
      <Wrap>
        <Label>Errore 404</Label>
        <Title as="h1" size="h1" title={['Questa pagina', 'non esiste.']} className="mt-5 max-w-[10em]" />
        <p className="mt-5 text-v2-sub text-agria-grey">L’indirizzo potrebbe essere cambiato o non essere più attivo.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">
            Andate alla home
          </ButtonLink>
          <ButtonLink href="/progetti" variant="secondary" size="lg">
            Guardate i progetti
          </ButtonLink>
        </div>
      </Wrap>
    </section>
  );
}
