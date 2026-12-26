import VillaStage from './VillaStage';
import { ButtonLink, FormButton, Label, Section, Title, Wrap } from '../ui';
import { villa } from '@/content/v2/home';
import { villa3d } from '@/content/v2/villa3d';
import { getProjectByKey, projectPath } from '@/content/v2/projects';
import { getSector } from '@/content/v2/sectors';

// Villa Relax in home: il modello 3D a tutta larghezza su un pannello chiaro
// color sabbia, l'unico della pagina con questo fondo.
export default function VillaShowcase() {
  const project = getProjectByKey(villa.project);
  return (
    <Section tone="white" id="villa-3d" className="scroll-mt-20" aria-labelledby="home-villa">
      <Wrap>
        <div className="rounded-v2-panel bg-[#F3EEE3] p-3 sm:p-5 lg:p-6">
          <div data-reveal className="grid gap-x-14 gap-y-5 px-2 pb-6 pt-4 sm:px-4 sm:pb-8 sm:pt-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <Label className="mb-3 !text-[#6B5B3E]">{villa.label}</Label>
              <Title title={villa.title} id="home-villa" className="text-balance [&>span]:!text-[#6B5B3E]" />
            </div>
            <div>
              <p className="text-pretty text-[1.0625rem] leading-relaxed text-agria-graphite sm:text-lg">{villa.text}</p>
              <ButtonLink href={projectPath(project.slug)} variant="secondary" className="mt-5" data-cta="home-villa-progetto">
                {villa.link}
              </ButtonLink>
            </div>
          </div>
          <VillaStage copy={villa3d} />
          <div className="flex flex-col items-start gap-3 px-2 pb-2 pt-5 sm:flex-row sm:items-center sm:justify-between sm:px-4">
            <p className="text-base font-medium text-agria-graphite sm:text-lg">{villa.ask.text}</p>
            <FormButton cta="home-villa" sector={getSector(project.sector).formSector}>
              {villa.ask.link}
            </FormButton>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}
