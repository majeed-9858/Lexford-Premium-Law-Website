import { Compass, Eye, Gem } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { StatsBar } from '@/components/StatsBar';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { ImageFrame } from '@/components/SmartImage';
import { AttorneysSection } from '@/sections/AttorneysSection';
import { differentiators, site } from '@/data/site';

const pillars = [
  {
    icon: Compass,
    title: 'Mission',
    body: 'To give every client the quality of counsel usually reserved for those who can afford a department of it — senior attention, candid advice and preparation that does not depend on who is watching.',
  },
  {
    icon: Eye,
    title: 'Vision',
    body: 'A practice measured by outcomes rather than billable volume, where the incentive to settle well is stronger than the incentive to litigate long.',
  },
  {
    icon: Gem,
    title: 'Values',
    body: 'Candour before comfort. Preparation before persuasion. Discretion as a default rather than a service tier. And the willingness to tell a client not to bring a claim.',
  },
];

const timeline = [
  {
    year: '2010',
    title: 'The firm is founded',
    body: 'Marcus Ellery leaves a national practice with two colleagues and a single conviction: senior lawyers should run their own files.',
  },
  {
    year: '2014',
    title: 'Corporate group established',
    body: 'Helena Marchetti joins to build the transactional practice, adding cross-border M&A and venture financing to the firm’s work.',
  },
  {
    year: '2017',
    title: 'Family and immigration launched',
    body: 'Adaora Benson establishes a combined practice for families whose assets, children and residence rights cross borders.',
  },
  {
    year: '2021',
    title: 'Injury practice expands',
    body: 'A dedicated catastrophic injury team is formed, with rehabilitation funded from interim payments as standard.',
  },
  {
    year: '2025',
    title: 'Cross-border disputes desk',
    body: 'Arbitration, enforcement and asset tracing consolidated under one team in response to a threefold rise in instructions.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About the Firm"
        description={`Founded in ${site.founded}, ${site.name} is an international practice of senior lawyers who run their own files. Read our mission, values, history and approach.`}
        image="officeInterior"
      />

      <PageHero
        eyebrow="About Lexford"
        title="A Small Number of Senior Lawyers, Fully Committed to Your Matter"
        intro="We were founded on the view that clients are better served by a few lawyers who know the whole file than by a large team who each know part of it. Fifteen years later, nothing about that has changed."
        photo="officeInterior"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      <StatsBar />

      <section className="section-padding" aria-labelledby="story-heading">
        <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title={<span id="story-heading">Built Deliberately Small, Built to Stay That Way</span>}
              intro={
                <>
                  <p>
                    Lexford began in {site.founded} with three lawyers and a rule that has survived every year of
                    growth since: no matter is delegated below the level at which it was accepted.
                  </p>
                  <p className="mt-4">
                    That rule has costs. It limits how many matters we take, and it means partners spend time on
                    work a larger firm would push down. It also means the person who assessed your case at the
                    first meeting is the person who argues it.
                  </p>
                </>
              }
            />
          </div>

          <Reveal kind="left" className="relative">
            <div className="grid grid-cols-2 gap-4">
              <ImageFrame
                photo="meetingRoom"
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 23vw, 46vw"
                width={800}
                imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
              />
              <ImageFrame
                photo="lawyerAtDesk"
                className="mt-10 aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 23vw, 46vw"
                width={800}
                imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="pillars-heading">
        <div className="container">
          <SectionHeading
            eyebrow="What Guides Us"
            title={<span id="pillars-heading">Mission, Vision and Values</span>}
            align="center"
          />

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3" gap={0.1}>
            {pillars.map((pillar) => (
              <Reveal key={pillar.title} kind="up" inStagger>
                <article className="group h-full border border-white/10 bg-ink-700 p-8 transition-all duration-700 ease-premium hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-card-hover">
                  <span className="flex h-12 w-12 items-center justify-center border border-gold/40 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-ink">
                    <pillar.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-7 text-[1.5rem]">{pillar.title}</h3>
                  <p className="mt-4 text-[0.95rem] leading-relaxed text-white/55">{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="history-heading">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionHeading eyebrow="History" title={<span id="history-heading">Fifteen Years, Briefly Told</span>} />
              <Reveal kind="fade" delay={0.15} className="mt-10">
                <ImageFrame
                  photo="courthouseColumns"
                  className="aspect-[4/3] w-full"
                  sizes="(min-width: 1024px) 30vw, 92vw"
                  width={900}
                />
              </Reveal>
            </div>
          </div>

          <StaggerGroup as="ul" className="lg:col-span-8" gap={0.08}>
            {timeline.map((entry) => (
              <Reveal as="li" kind="up" inStagger key={entry.year}>
                <div className="group relative border-l border-white/12 pb-10 pl-8 last:pb-0 md:pl-12">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border border-gold bg-ink transition-all duration-500 group-hover:bg-gold"
                  />
                  <p className="font-sans text-[0.68rem] uppercase tracking-[0.28em] text-gold">{entry.year}</p>
                  <h3 className="mt-3 text-[1.5rem] leading-snug transition-colors duration-500 group-hover:text-gold-soft">
                    {entry.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-white/55">{entry.body}</p>
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="approach-heading">
        <div className="container">
          <SectionHeading
            eyebrow="How We Work"
            title={<span id="approach-heading">Four Commitments, Applied to Every File</span>}
            align="center"
          />

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
            {differentiators.map((item, index) => (
              <Reveal key={item.title} kind="up" inStagger>
                <div className="group h-full bg-ink-800 p-8 transition-colors duration-700 hover:bg-ink-700">
                  <span className="font-serif text-[2.4rem] leading-none text-white/15 transition-colors duration-500 group-hover:text-gold/60">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-6 font-sans text-[1rem] font-medium text-offwhite">{item.title}</h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-white/50">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <AttorneysSection
        eyebrow="The Team"
        title="Partners and Senior Counsel"
        intro="Six lawyers, six practices, one standard of preparation."
        showAction={false}
      />

      <CTASection photo="boardroom" />
    </>
  );
}
