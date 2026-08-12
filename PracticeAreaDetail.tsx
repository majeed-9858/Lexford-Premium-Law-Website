import { Link, Navigate, useParams } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { ImageFrame } from '@/components/SmartImage';
import { Accordion } from '@/components/Accordion';
import { AttorneyCard } from '@/components/cards/AttorneyCard';
import { CaseCard } from '@/components/cards/CaseCard';
import { practiceIcons } from '@/components/cards/PracticeCard';
import { getPracticeArea, practiceAreas } from '@/data/practiceAreas';
import { getAttorney } from '@/data/attorneys';
import { caseResults } from '@/data/caseResults';
import { site } from '@/data/site';

/** Maps a practice slug to the case categories that best illustrate it. */
const caseCategoryFor: Record<string, string[]> = {
  'criminal-defense': ['Criminal'],
  'family-law': ['Family'],
  'corporate-law': ['Corporate'],
  'personal-injury': ['Personal Injury'],
  'real-estate-law': ['Corporate'],
  'immigration-law': ['Family'],
  'employment-law': ['Corporate', 'Civil Litigation'],
  'civil-litigation': ['Civil Litigation'],
};

export default function PracticeAreaDetail() {
  const { slug = '' } = useParams();
  const area = getPracticeArea(slug);

  if (!area) return <Navigate to="/practice-areas" replace />;

  const Icon = practiceIcons[area.icon];
  const team = area.attorneys.map(getAttorney).filter((attorney) => Boolean(attorney));
  const categories = caseCategoryFor[area.slug] ?? [];
  const related = caseResults.filter((result) => categories.includes(result.category)).slice(0, 3);
  const others = practiceAreas.filter((item) => item.slug !== area.slug).slice(0, 4);

  return (
    <>
      <Seo
        title={area.title}
        description={area.short}
        image={area.heroImage}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          serviceType: area.title,
          provider: { '@type': 'LegalService', name: site.name, url: site.url },
          description: area.short,
          areaServed: 'Worldwide',
        }}
      />

      <PageHero
        eyebrow="Practice Area"
        title={area.title}
        intro={area.short}
        photo={area.heroImage}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Practice Areas', to: '/practice-areas' },
          { label: area.title },
        ]}
      >
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button to="/contact" withArrow>
            Schedule a Consultation
          </Button>
          <Button href={site.phoneHref} variant="outline">
            Call {site.phone}
          </Button>
        </div>
      </PageHero>

      <section className="section-padding" aria-labelledby="overview-heading">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal kind="fade">
              <span className="flex h-14 w-14 items-center justify-center border border-gold/40 text-gold">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
            </Reveal>
            <Reveal kind="up" delay={0.06}>
              <h2 id="overview-heading" className="mt-8 text-display-md">
                Overview
              </h2>
            </Reveal>
            <div className="mt-6 space-y-5 text-[1.02rem] leading-relaxed text-white/60">
              {area.overview.map((paragraph, index) => (
                <Reveal key={paragraph} kind="up" delay={0.1 + index * 0.05} as="p">
                  {paragraph}
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal kind="left" delay={0.1} className="lg:col-span-5">
            <ImageFrame
              photo={area.image}
              className="aspect-[4/5] w-full"
              sizes="(min-width: 1024px) 40vw, 92vw"
              width={1000}
              imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
            />
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="services-heading">
        <div className="container">
          <SectionHeading
            eyebrow="What We Handle"
            title={<span id="services-heading">Services in {area.title}</span>}
          />

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3" gap={0.06}>
            {area.services.map((service, index) => (
              <Reveal key={service.title} kind="up" inStagger>
                <article className="group h-full bg-ink-800 p-8 transition-colors duration-700 hover:bg-ink-700">
                  <span className="font-sans text-[0.62rem] tracking-[0.28em] text-gold/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-5 text-[1.3rem] leading-snug transition-colors duration-500 group-hover:text-gold-soft">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-[0.92rem] leading-relaxed text-white/55">{service.body}</p>
                </article>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="why-heading">
        <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal kind="right">
            <ImageFrame
              photo="handshakeClient"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 46vw, 92vw"
              width={1100}
              imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Why Choose Lexford"
              title={<span id="why-heading">What You Get That You Would Not Elsewhere</span>}
            />
            <StaggerGroup as="ul" className="mt-9 space-y-5" gap={0.07}>
              {area.advantages.map((advantage) => (
                <Reveal as="li" kind="up" inStagger key={advantage} className="flex gap-4">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-gold/50 text-gold">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-[0.98rem] leading-relaxed text-white/60">{advantage}</span>
                </Reveal>
              ))}
            </StaggerGroup>
            <Reveal kind="up" delay={0.2}>
              <div className="mt-10">
                <Button to="/contact" withArrow>
                  Discuss Your Matter
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {team.length > 0 && (
        <section className="section-padding bg-ink-800" aria-labelledby="team-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Your Team"
              title={<span id="team-heading">Attorneys Leading This Practice</span>}
              action={
                <Button to="/attorneys" variant="outline" size="sm" withArrow>
                  All Attorneys
                </Button>
              }
            />
            <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:max-w-3xl" gap={0.1}>
              {team.map((attorney) => attorney && <AttorneyCard key={attorney.slug} attorney={attorney} />)}
            </StaggerGroup>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="section-padding" aria-labelledby="related-results-heading">
          <div className="container">
            <SectionHeading
              eyebrow="Case Results"
              title={<span id="related-results-heading">Recent Outcomes in This Area</span>}
              action={
                <Button to="/case-results" variant="outline" size="sm" withArrow>
                  All Case Results
                </Button>
              }
            />
            <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" gap={0.09}>
              {related.map((result) => (
                <Reveal key={result.id} kind="up" inStagger className="h-full">
                  <CaseCard result={result} />
                </Reveal>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <section className="section-padding bg-ink-800" aria-labelledby="area-faq-heading">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="FAQ"
                title={<span id="area-faq-heading">{area.title}: Common Questions</span>}
              />
              <Reveal kind="up" delay={0.15}>
                <div className="mt-9">
                  <p className="eyebrow mb-4">Other Practice Areas</p>
                  <ul className="space-y-2">
                    {others.map((other) => (
                      <li key={other.slug}>
                        <Link
                          to={`/practice-areas/${other.slug}`}
                          className="link-underline inline-block text-[0.92rem] text-white/55 transition-colors hover:text-gold"
                        >
                          {other.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal kind="fade" delay={0.08} className="lg:col-span-7">
            <Accordion items={area.faqs} />
          </Reveal>
        </div>
      </section>

      <CTASection
        title={`Speak to a ${area.title.replace(' Law', '')} partner this week.`}
        photo={area.heroImage}
      />
    </>
  );
}
