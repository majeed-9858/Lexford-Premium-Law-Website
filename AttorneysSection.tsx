import { attorneys } from '@/data/attorneys';
import { AttorneyCard } from '@/components/cards/AttorneyCard';
import { SectionHeading } from '@/components/SectionHeading';
import { StaggerGroup } from '@/components/Reveal';
import { Button } from '@/components/Button';

interface Props {
  limit?: number;
  showAction?: boolean;
  eyebrow?: string;
  title?: string;
  intro?: string;
}

export function AttorneysSection({
  limit,
  showAction = true,
  eyebrow = 'Our Attorneys',
  title = 'The People Who Will Handle Your Matter',
  intro = 'No case is handed down to a team you have never met. The partner at your first consultation stays with the file to its conclusion.',
}: Props) {
  const team = limit ? attorneys.slice(0, limit) : attorneys;

  return (
    <section className="section-padding relative bg-ink-800" aria-labelledby="attorneys-heading">
      <div className="container">
        <SectionHeading
          eyebrow={eyebrow}
          title={<span id="attorneys-heading">{title}</span>}
          intro={intro}
          action={
            showAction ? (
              <Button to="/attorneys" variant="outline" size="sm" withArrow>
                Meet the Team
              </Button>
            ) : undefined
          }
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4" gap={0.09}>
          {team.map((attorney) => (
            <AttorneyCard key={attorney.slug} attorney={attorney} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
