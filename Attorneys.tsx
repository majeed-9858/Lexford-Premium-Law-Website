import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { AttorneyCard } from '@/components/cards/AttorneyCard';
import { SectionHeading } from '@/components/SectionHeading';
import { StaggerGroup, Reveal } from '@/components/Reveal';
import { ImageFrame } from '@/components/SmartImage';
import { attorneys } from '@/data/attorneys';
import { site } from '@/data/site';

export default function AttorneysPage() {
  return (
    <>
      <Seo
        title="Our Attorneys"
        description="Meet the partners and senior counsel of Lexford Law Associates — trial advocates, transactional lawyers and cross-border specialists who run their own files."
        image="conferenceWoman"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Attorneys',
          itemListElement: attorneys.map((attorney, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Person',
              name: attorney.name,
              jobTitle: attorney.position,
              url: `${site.url}/attorneys/${attorney.slug}`,
            },
          })),
        }}
      />

      <PageHero
        eyebrow="Our Attorneys"
        title="Senior Lawyers Who Run Their Own Files"
        intro="Six practitioners across eight practice groups. Each takes instructions directly, and each stays with a matter from first meeting to final outcome."
        photo="teamMeetingOffice"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Attorneys' }]}
      />

      <section className="section-padding" aria-labelledby="team-grid-heading">
        <div className="container">
          <SectionHeading
            eyebrow="The Team"
            title={<span id="team-grid-heading">Partners and Senior Counsel</span>}
            intro="Profiles include education, admissions, languages and representative matters."
          />

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" gap={0.09}>
            {attorneys.map((attorney) => (
              <AttorneyCard key={attorney.slug} attorney={attorney} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="careers-heading">
        <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal kind="right">
            <ImageFrame
              photo="businessDiscussion"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 46vw, 92vw"
              width={1100}
              imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Careers"
              title={<span id="careers-heading">We Hire Rarely, and Deliberately</span>}
              intro="We take on one or two lawyers a year, usually because a client need has outgrown the current team rather than because a seat is open. If that describes you, write to us directly."
            />
            <Reveal kind="up" delay={0.18}>
              <a
                href={site.emailHref}
                className="link-underline mt-8 inline-block font-sans text-[0.95rem] text-gold transition-colors hover:text-gold-soft"
              >
                {site.email}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection photo="officeInterior" />
    </>
  );
}
