import { practiceAreas } from '@/data/practiceAreas';
import { PracticeCard } from '@/components/cards/PracticeCard';
import { SectionHeading } from '@/components/SectionHeading';
import { StaggerGroup } from '@/components/Reveal';
import { Button } from '@/components/Button';

interface Props {
  /** Limit shown on the home page; the index page shows all eight. */
  limit?: number;
  showAction?: boolean;
  eyebrow?: string;
  title?: string;
  intro?: string;
}

export function PracticeAreasSection({
  limit,
  showAction = true,
  eyebrow = 'Practice Areas',
  title = 'Comprehensive Legal Solutions',
  intro = 'Eight practice groups, one standard of preparation. Whatever brings you here, the partner you meet is the partner who runs your matter.',
}: Props) {
  const areas = limit ? practiceAreas.slice(0, limit) : practiceAreas;

  return (
    <section className="section-padding relative" aria-labelledby="practice-areas-heading">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={<span id="practice-areas-heading">{title}</span>}
          intro={intro}
          action={
            showAction ? (
              <Button to="/practice-areas" variant="outline" size="sm" withArrow>
                All Practice Areas
              </Button>
            ) : undefined
          }
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" gap={0.08}>
          {areas.map((area, index) => (
            <PracticeCard key={area.slug} area={area} index={index} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
