import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { BlogCard } from '@/components/cards/BlogCard';
import { Reveal } from '@/components/Reveal';
import { blogCategories, blogPosts, type BlogCategory } from '@/data/blog';
import { filterItem } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

type Filter = BlogCategory | 'All';

const filters: Filter[] = ['All', ...blogCategories];

export default function BlogPage() {
  const [active, setActive] = useState<Filter>('All');
  const reduceMotion = usePrefersReducedMotion();

  const featured = blogPosts.find((post) => post.featured) ?? blogPosts[0];
  const posts = useMemo(() => {
    const rest = blogPosts.filter((post) => post.slug !== featured.slug);
    return active === 'All' ? rest : rest.filter((post) => post.category === active);
  }, [active, featured.slug]);

  return (
    <>
      <Seo
        title="Legal Insights & News"
        description="Practical writing from the lawyers who do the work: criminal defence, corporate, family, injury and firm news."
        image="lawyerLaptop"
      />

      <PageHero
        eyebrow="Insights"
        title="Notes From the Practice"
        intro="Written by the lawyers who handle the matters, on the questions clients actually ask. No marketing copy dressed as analysis."
        photo="lawyerLaptop"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]}
      />

      <section className="section-padding" aria-labelledby="featured-heading">
        <div className="container">
          <SectionHeading eyebrow="Featured" title={<span id="featured-heading">Latest Article</span>} />
          <Reveal kind="fade" delay={0.08} className="mt-12">
            <BlogCard post={featured} featured />
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-ink-800 pt-0 lg:pt-0" aria-labelledby="archive-heading">
        <div className="container pt-[clamp(3rem,6vw,5rem)]">
          <SectionHeading
            eyebrow="Archive"
            title={<span id="archive-heading">Browse by Category</span>}
            intro="Filter the archive by practice group or firm news."
          />

          <Reveal kind="fade" delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter articles by category"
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
                    className={`shrink-0 border px-5 py-3 font-sans text-[0.68rem] uppercase tracking-[0.18em] transition-all duration-500 ease-premium ${
                      isActive
                        ? 'border-gold bg-gold text-ink'
                        : 'border-white/15 text-white/60 hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <motion.div layout={!reduceMotion} className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {posts.map((post) => (
                <motion.div
                  key={post.slug}
                  layout={!reduceMotion}
                  variants={filterItem}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="h-full"
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {posts.length === 0 && (
            <p className="mt-14 text-center text-[1rem] text-white/45">
              No articles in this category yet. Try another, or read the featured piece above.
            </p>
          )}
        </div>
      </section>

      <CTASection photo="lawyerComputer" />
    </>
  );
}
