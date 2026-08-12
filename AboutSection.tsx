import { differentiators, site } from '@/data/site';
import { ImageFrame } from '@/components/SmartImage';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { Button } from '@/components/Button';
import { useGsapParallax } from '@/hooks/useGsapParallax';

export function AboutSection() {
  const parallax = useGsapParallax<HTMLDivElement>(11);

  return (
    <section className="section-padding relative overflow-hidden" aria-labelledby="about-heading">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-[24rem] w-[24rem] rounded-full bg-gold/6 blur-[130px]"
      />

      <div className="container grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal kind="right" className="relative">
          <div className="relative">
            {/* GSAP scrubs the photograph against the scroll; the frame stays put. */}
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <div ref={parallax} className="absolute inset-0 scale-[1.14]">
                <ImageFrame
                  photo="consultation"
                  className="h-full w-full"
                  imageClassName="transition-transform duration-[2000ms] ease-premium hover:scale-105"
                  sizes="(min-width: 1024px) 46vw, 92vw"
                  width={1200}
                />
              </div>
            </div>
            <span aria-hidden="true" className="absolute -left-3 -top-3 h-24 w-24 border-l border-t border-gold/50" />
            <span
              aria-hidden="true"
              className="absolute -bottom-3 -right-3 h-24 w-24 border-b border-r border-gold/50"
            />
          </div>

          {/* Overlapping credential card — the classic editorial device. */}
          <div className="glass-panel absolute -bottom-8 left-4 hidden max-w-[15rem] p-6 sm:block lg:-right-10 lg:left-auto">
            <p className="font-serif text-[2.6rem] leading-none text-gold">{new Date().getFullYear() - site.founded}</p>
            <p className="mt-3 font-sans text-[0.68rem] uppercase leading-relaxed tracking-[0.2em] text-white/60">
              Years advising clients across four continents
            </p>
          </div>
        </Reveal>

        <div className="lg:pl-4">
          <Reveal kind="fade">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              About the Firm
            </p>
          </Reveal>

          <Reveal kind="up" delay={0.06}>
            <h2 id="about-heading" className="mt-5 text-display-md">
              Dedicated to Justice. Driven by Results.
            </h2>
          </Reveal>

          <Reveal kind="up" delay={0.12}>
            <div className="mt-6 space-y-4 text-[1rem] leading-relaxed text-white/60">
              <p>
                Lexford was founded in {site.founded} on a straightforward premise: clients are better served by a
                small number of senior lawyers who know the whole file than by a large team who each know part of
                it.
              </p>
              <p>
                Years later, that has not changed. Partners still lead matters personally, still answer their own
                telephones, and still say plainly when a case should not be brought.
              </p>
            </div>
          </Reveal>

          <StaggerGroup as="ul" className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2" gap={0.08}>
            {differentiators.map((item) => (
              <Reveal as="li" kind="up" inStagger key={item.title} className="group">
                <span
                  aria-hidden="true"
                  className="block h-px w-8 bg-gold/50 transition-all duration-700 ease-premium group-hover:w-14 group-hover:bg-gold"
                />
                <h3 className="mt-4 font-sans text-[0.95rem] font-medium tracking-[0.02em] text-offwhite">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-white/50">{item.body}</p>
              </Reveal>
            ))}
          </StaggerGroup>

          <Reveal kind="up" delay={0.2}>
            <div className="mt-11">
              <Button to="/about" withArrow>
                Learn More About Us
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
