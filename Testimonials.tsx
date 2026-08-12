import { Star } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { TestimonialCarousel, TestimonialCardBody } from '@/components/TestimonialCarousel';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { ImageFrame } from '@/components/SmartImage';
import { testimonials } from '@/data/testimonials';

export default function TestimonialsPage() {
  return (
    <>
      <Seo
        title="Client Testimonials"
        description="What clients say about working with Lexford Law Associates, across corporate, family, criminal, injury and litigation matters."
        image="handshakeClient"
      />

      <PageHero
        eyebrow="Testimonials"
        title="Represented, Not Processed"
        intro="Demonstration testimonials written to reflect the feedback a practice of this kind receives — on candour, availability and preparation."
        photo="handshakeClient"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Testimonials' }]}
      />

      <section className="section-padding" aria-labelledby="carousel-heading">
        <div className="container">
          <SectionHeading
            eyebrow="In Their Words"
            title={<span id="carousel-heading">Drag, or Use the Arrows</span>}
            intro="Eight accounts from across the firm’s practice groups."
          />
          <Reveal kind="fade" delay={0.1} className="mt-14">
            <TestimonialCarousel items={testimonials} />
          </Reveal>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="all-testimonials-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Every Review"
            title={<span id="all-testimonials-heading">The Full Set</span>}
            align="center"
          />

          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" gap={0.08}>
            {testimonials.map((item) => (
              <Reveal key={item.id} kind="up" inStagger className="h-full">
                <TestimonialCardBody item={item} />
              </Reveal>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="rating-heading">
        <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal kind="right">
            <ImageFrame
              photo="lawyerClientHandshake"
              className="aspect-[4/3] w-full"
              sizes="(min-width: 1024px) 46vw, 92vw"
              width={1100}
              imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
            />
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Client Satisfaction"
              title={<span id="rating-heading">4.9 Average, Across 1000+ Matters</span>}
              intro="Demonstration figures shown for illustration rather than verified statistics. On a real site these would be sourced from an independent review platform."
            />
            <Reveal kind="up" delay={0.18}>
              <div className="mt-9 flex items-center gap-4">
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-gold text-gold" />
                  ))}
                </span>
                <span className="font-serif text-[2.4rem] leading-none text-offwhite">4.9</span>
                <span className="text-[0.85rem] text-white/45">out of 5</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection photo="consultation" />
    </>
  );
}
