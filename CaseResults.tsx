import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { CaseCard } from '@/components/cards/CaseCard';
import { Reveal } from '@/components/Reveal';
import { caseCategories, caseResults, type CaseCategory } from '@/data/caseResults';
import { filterItem } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

type Filter = CaseCategory | 'All';

const filters: Filter[] = ['All', ...caseCategories];

export default function CaseResultsPage() {
  const [active, setActive] = useState<Filter>('All');
  const reduceMotion = usePrefersReducedMotion();

  const visible = useMemo(
    () => (active === 'All' ? caseResults : caseResults.filter((result) => result.category === active)),
    [active],
  );

  return (
    <>
      <Seo
        title="Case Results"
        description="Recent outcomes across corporate, criminal, family, personal injury and civil litigation matters. Illustrative demonstration content."
        image="scalesDesk"
      />

      <PageHero
        eyebrow="Case Results"
        title="Outcomes, Not Adjectives"
        intro="A selection of recent matters across the firm’s practice groups. Every case turns on its own facts, and past results never guarantee a similar outcome."
        photo="scalesDesk"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Case Results' }]}
      />

      <section className="section-padding" aria-labelledby="results-grid-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Selected Matters"
            title={<span id="results-grid-heading">Filter by Practice</span>}
            intro="Twelve representative matters. Select a category to narrow the list."
          />

          <Reveal kind="fade" delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter case results by category"
              className="no-scrollbar mt-10 flex gap-3 overflow-x-auto pb-2"
            >
              {filters.map((filter) => {
                const isActive = filter === active;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(filter)}
                    className={`relative shrink-0 border px-5 py-3 font-sans text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-500 ease-premium ${
                      isActive
                        ? 'border-gold bg-gold text-ink'
                        : 'border-white/15 text-white/60 hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold'
                    }`}
                  >
                    {filter}
                    <span className="ml-2 text-[0.62rem] opacity-60">
                      {filter === 'All'
                        ? caseResults.length
                        : caseResults.filter((result) => result.category === filter).length}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div layout={!reduceMotion} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((result) => (
                <motion.div
                  key={result.id}
                  layout={!reduceMotion}
                  variants={filterItem}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="h-full"
                >
                  <CaseCard result={result} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <p className="mt-12 max-w-3xl text-[0.75rem] leading-relaxed text-white/30">
            Illustrative demonstration content prepared for this website. Case descriptions do not identify clients,
            and no outcome shown should be read as a prediction of what may be achieved in another matter.
          </p>
        </div>
      </section>

      <CTASection photo="courthouseColumns" />
    </>
  );
}
