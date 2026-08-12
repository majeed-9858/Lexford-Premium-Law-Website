import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { caseResults } from '@/data/caseResults';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { ImageFrame } from '@/components/SmartImage';

const featured = ['regulatory-investigation', 'spinal-injury', 'freezing-order', 'logistics-acquisition'];

export function CaseResultsPreview() {
  const results = featured
    .map((id) => caseResults.find((item) => item.id === id))
    .filter((item): item is (typeof caseResults)[number] => Boolean(item));

  return (
    <section className="section-padding relative" aria-labelledby="results-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Case Results"
          title={<span id="results-heading">Outcomes, Not Adjectives</span>}
          intro="A sample of recent matters. Illustrative demonstration content — past results never guarantee a future outcome."
          action={
            <Button to="/case-results" variant="outline" size="sm" withArrow>
              All Case Results
            </Button>
          }
        />

        <StaggerGroup as="ul" className="mt-14 divide-y divide-white/10 border-y border-white/10" gap={0.07}>
          {results.map((result) => (
            <Reveal as="li" kind="up" inStagger key={result.id}>
              <Link
                to="/case-results"
                className="group grid grid-cols-1 items-center gap-6 py-7 transition-colors duration-500 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-2">
                  <p className="font-sans text-[0.62rem] uppercase tracking-[0.26em] text-gold">{result.category}</p>
                  <p className="mt-2 font-serif text-[1.6rem] leading-none text-white/40 transition-colors duration-500 group-hover:text-offwhite">
                    {result.year}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <h3 className="text-[1.35rem] leading-snug transition-colors duration-500 group-hover:text-gold-soft">
                    {result.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-[0.9rem] leading-relaxed text-white/50">{result.summary}</p>
                </div>

                <div className="md:col-span-3">
                  <p className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-white/35">Outcome</p>
                  <p className="mt-2 font-serif text-[1.1rem] leading-snug text-gold-soft">{result.headline}</p>
                </div>

                <div className="flex items-center justify-between gap-5 md:col-span-2 md:justify-end">
                  <div className="hidden h-16 w-24 overflow-hidden md:block">
                    <ImageFrame
                      photo={result.image}
                      className="h-full w-full"
                      width={320}
                      sizes="96px"
                      imageClassName="grayscale transition-all duration-[1200ms] ease-premium group-hover:grayscale-0 group-hover:scale-110"
                    />
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/50 transition-all duration-500 ease-premium group-hover:border-gold group-hover:text-gold">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
