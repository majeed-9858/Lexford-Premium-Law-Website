import { Seo } from '@/components/Seo';
import { StatsBar } from '@/components/StatsBar';
import { CTASection } from '@/components/CTASection';
import { Hero } from '@/sections/Hero';
import { PracticeAreasSection } from '@/sections/PracticeAreasSection';
import { AboutSection } from '@/sections/AboutSection';
import { CaseResultsPreview } from '@/sections/CaseResultsPreview';
import { AttorneysSection } from '@/sections/AttorneysSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { BlogPreview } from '@/sections/BlogPreview';
import { FaqSection } from '@/sections/FaqSection';
import { generalFaqs } from '@/data/faqs';
import { site } from '@/data/site';

export default function Home() {
  return (
    <>
      <Seo
        title={`${site.name} | ${site.tagline}`}
        description={site.description}
        canonicalPath="/"
        image="heroTeam"
      />
      <Hero />
      <StatsBar />
      <PracticeAreasSection limit={6} />
      <AboutSection />
      <CaseResultsPreview />
      <AttorneysSection limit={4} />
      <TestimonialsSection />
      <BlogPreview />
      <FaqSection items={generalFaqs} />
      <CTASection />
    </>
  );
}
