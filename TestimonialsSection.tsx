import { testimonials } from '@/data/testimonials';
import { TestimonialCarousel } from '@/components/TestimonialCarousel';
import { SectionHeading } from '@/components/SectionHeading';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';

export function TestimonialsSection({ showAction = true }: { showAction?: boolean }) {
  return (
    <section className="section-padding relative overflow-hidden" aria-labelledby="testimonials-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-gold/5 blur-[140px]"
      />

      <div className="container">
        <SectionHeading
          eyebrow="Client Voices"
          title={<span id="testimonials-heading">Represented, Not Processed</span>}
          intro="Demonstration testimonials, written to reflect the kind of feedback a firm of this type receives."
          action={
            showAction ? (
              <Button to="/testimonials" variant="outline" size="sm" withArrow>
                All Testimonials
              </Button>
            ) : undefined
          }
        />

        <Reveal kind="fade" delay={0.1} className="mt-14">
          <TestimonialCarousel items={testimonials} />
        </Reveal>
      </div>
    </section>
  );
}
