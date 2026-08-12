import { Link, Navigate, useParams } from 'react-router-dom';
import { GraduationCap, Languages, Linkedin, Mail, Scale } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { ImageFrame } from '@/components/SmartImage';
import { Button } from '@/components/Button';
import { AttorneyCard } from '@/components/cards/AttorneyCard';
import { attorneys, getAttorney } from '@/data/attorneys';
import { getPracticeArea } from '@/data/practiceAreas';
import { site } from '@/data/site';

export default function AttorneyProfile() {
  const { slug = '' } = useParams();
  const attorney = getAttorney(slug);

  if (!attorney) return <Navigate to="/attorneys" replace />;

  const areas = attorney.practiceAreas.map(getPracticeArea).filter((area) => Boolean(area));
  const colleagues = attorneys.filter((item) => item.slug !== attorney.slug).slice(0, 3);

  return (
    <>
      <Seo
        title={`${attorney.name} — ${attorney.position}`}
        description={`${attorney.name}, ${attorney.position} at ${site.name}. ${attorney.focus}. ${attorney.experience}.`}
        image={attorney.image}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: attorney.name,
          jobTitle: attorney.position,
          worksFor: { '@type': 'LegalService', name: site.name, url: site.url },
          email: attorney.email,
          knowsLanguage: attorney.languages,
          alumniOf: attorney.education.map((entry) => entry.institution),
        }}
      />

      {/* Editorial split hero — portrait left, identity right. */}
      <section className="relative pt-28 lg:pt-36">
        <div className="container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal kind="right" className="lg:col-span-5">
            <div className="relative">
              <ImageFrame
                photo={attorney.image}
                priority
                className="aspect-[3/4] w-full"
                sizes="(min-width: 1024px) 40vw, 92vw"
                width={1100}
              />
              <span aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold/50" />
              <span
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-gold/50"
              />
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${attorney.email}`}
                className="group inline-flex items-center gap-3 border border-white/15 px-5 py-3 font-sans text-[0.72rem] tracking-[0.08em] text-offwhite/80 transition-all duration-500 ease-premium hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                {attorney.email}
              </a>
              <a
                href={attorney.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label={`${attorney.name} on LinkedIn`}
                className="flex h-12 w-12 items-center justify-center border border-white/15 text-offwhite/80 transition-all duration-500 ease-premium hover:-translate-y-0.5 hover:border-gold hover:text-gold"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:pt-6">
            <Reveal kind="fade">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.18em] text-white/45">
                  <li>
                    <Link to="/" className="transition-colors hover:text-gold">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link to="/attorneys" className="transition-colors hover:text-gold">
                      Attorneys
                    </Link>
                  </li>
                  <li aria-hidden="true">/</li>
                  <li className="text-gold">{attorney.name}</li>
                </ol>
              </nav>
            </Reveal>

            <Reveal kind="up" delay={0.06}>
              <p className="eyebrow mt-8">{attorney.position}</p>
            </Reveal>

            <Reveal kind="up" delay={0.1}>
              <h1 className="mt-4 text-display-lg">{attorney.name}</h1>
            </Reveal>

            <Reveal kind="up" delay={0.16}>
              <p className="mt-5 font-serif text-[1.35rem] text-gold-soft">{attorney.focus}</p>
            </Reveal>

            <div className="mt-9 space-y-5 text-[1.02rem] leading-relaxed text-white/65">
              {attorney.bio.map((paragraph, index) => (
                <Reveal key={paragraph} as="p" kind="up" delay={0.2 + index * 0.05}>
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <StaggerGroup className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-3" gap={0.08}>
              <Reveal kind="up" inStagger>
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-white/35">Experience</p>
                <p className="mt-3 font-serif text-[1.3rem] text-offwhite">{attorney.experience}</p>
              </Reveal>
              <Reveal kind="up" inStagger>
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-white/35">Admissions</p>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">{attorney.admissions.length} jurisdictions</p>
              </Reveal>
              <Reveal kind="up" inStagger>
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-white/35">Languages</p>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">{attorney.languages.join(', ')}</p>
              </Reveal>
            </StaggerGroup>
          </div>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="credentials-heading">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-10">
          <Reveal kind="up">
            <h2 id="credentials-heading" className="flex items-center gap-3 font-sans text-[0.68rem] uppercase tracking-[0.26em] text-gold">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Education
            </h2>
            <div className="mt-5 h-px w-full gold-rule" />
            <ul className="mt-6 space-y-6">
              {attorney.education.map((entry) => (
                <li key={entry.qualification}>
                  <p className="text-[1rem] text-offwhite">{entry.qualification}</p>
                  <p className="mt-1.5 text-[0.9rem] text-white/50">{entry.institution}</p>
                  <p className="mt-1 font-sans text-[0.7rem] tracking-[0.2em] text-white/30">{entry.year}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal kind="up" delay={0.08}>
            <h2 className="flex items-center gap-3 font-sans text-[0.68rem] uppercase tracking-[0.26em] text-gold">
              <Scale className="h-4 w-4" aria-hidden="true" />
              Admissions
            </h2>
            <div className="mt-5 h-px w-full gold-rule" />
            <ul className="mt-6 space-y-4">
              {attorney.admissions.map((admission) => (
                <li key={admission} className="text-[0.98rem] text-white/60">
                  {admission}
                </li>
              ))}
            </ul>

            <h3 className="mt-10 flex items-center gap-3 font-sans text-[0.68rem] uppercase tracking-[0.26em] text-gold">
              <Languages className="h-4 w-4" aria-hidden="true" />
              Languages
            </h3>
            <div className="mt-5 h-px w-full gold-rule" />
            <ul className="mt-6 flex flex-wrap gap-2">
              {attorney.languages.map((language) => (
                <li
                  key={language}
                  className="border border-white/12 px-4 py-2 font-sans text-[0.76rem] text-white/60"
                >
                  {language}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal kind="up" delay={0.16}>
            <h2 className="font-sans text-[0.68rem] uppercase tracking-[0.26em] text-gold">Practice Areas</h2>
            <div className="mt-5 h-px w-full gold-rule" />
            <ul className="mt-6 space-y-3">
              {areas.map(
                (area) =>
                  area && (
                    <li key={area.slug}>
                      <Link
                        to={`/practice-areas/${area.slug}`}
                        className="group flex items-center justify-between gap-4 border-b border-white/8 py-3 transition-colors duration-500 hover:border-gold/40"
                      >
                        <span className="text-[1rem] text-white/70 transition-colors duration-500 group-hover:text-gold">
                          {area.title}
                        </span>
                        <span className="font-sans text-[0.7rem] tracking-[0.2em] text-white/25 transition-transform duration-500 group-hover:translate-x-1">
                          →
                        </span>
                      </Link>
                    </li>
                  ),
              )}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="matters-heading">
        <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <SectionHeading
                eyebrow="Representative Matters"
                title={<span id="matters-heading">Selected Work</span>}
                intro="Illustrative demonstration content. Client identities are never disclosed, and past outcomes do not guarantee future results."
              />
              <Reveal kind="fade" delay={0.14} className="mt-10">
                <ImageFrame
                  photo={attorney.officeImage}
                  className="aspect-[4/3] w-full"
                  sizes="(min-width: 1024px) 38vw, 92vw"
                  width={900}
                />
              </Reveal>
            </div>
          </div>

          <StaggerGroup as="ul" className="lg:col-span-7" gap={0.08}>
            {attorney.representativeMatters.map((matter, index) => (
              <Reveal as="li" kind="up" inStagger key={matter.title}>
                <div className="group border-b border-white/10 py-8 first:pt-0">
                  <span className="font-sans text-[0.62rem] tracking-[0.28em] text-gold/70">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-[1.45rem] leading-snug transition-colors duration-500 group-hover:text-gold-soft">
                    {matter.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[0.96rem] leading-relaxed text-white/55">{matter.body}</p>
                </div>
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="colleagues-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Also at Lexford"
            title={<span id="colleagues-heading">Other Attorneys</span>}
            action={
              <Button to="/attorneys" variant="outline" size="sm" withArrow>
                All Attorneys
              </Button>
            }
          />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3" gap={0.09}>
            {colleagues.map((colleague) => (
              <AttorneyCard key={colleague.slug} attorney={colleague} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CTASection
        eyebrow="Consultation"
        title={`Arrange a meeting with ${attorney.name}.`}
        body="Consultations run to forty-five minutes, carry no fee, and end with a clear view of where you stand and what the next step costs."
        photo={attorney.officeImage}
      />
    </>
  );
}
