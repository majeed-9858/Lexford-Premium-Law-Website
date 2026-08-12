import { Accordion, type AccordionItem } from '@/components/Accordion';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { Button } from '@/components/Button';

interface Props {
  items: AccordionItem[];
  eyebrow?: string;
  title?: string;
  intro?: string;
  /** Two-column editorial layout, used on the home and practice pages. */
  split?: boolean;
}

export function FaqSection({
  items,
  eyebrow = 'Frequently Asked',
  title = 'Questions Worth Answering Before You Instruct Anyone',
  intro,
  split = true,
}: Props) {
  if (!split) {
    return (
      <section className="section-padding" aria-labelledby="faq-heading">
        <div className="container max-w-4xl">
          <SectionHeading
            eyebrow={eyebrow}
            title={<span id="faq-heading">{title}</span>}
            intro={intro}
            align="center"
          />
          <Reveal kind="fade" delay={0.1} className="mt-12">
            <Accordion items={items} />
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="section-padding" aria-labelledby="faq-heading">
      <div className="container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal kind="fade">
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                {eyebrow}
              </p>
            </Reveal>
            <Reveal kind="up" delay={0.06}>
              <h2 id="faq-heading" className="mt-5 text-display-md">
                {title}
              </h2>
            </Reveal>
            <Reveal kind="up" delay={0.12}>
              <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-white/60">
                {intro ??
                  'If your question is not here, ask it at the consultation. There is no charge for the meeting and no obligation afterwards.'}
              </p>
            </Reveal>
            <Reveal kind="up" delay={0.18}>
              <div className="mt-9">
                <Button to="/contact" variant="outline" withArrow>
                  Ask a Question
                </Button>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal kind="fade" delay={0.08} className="lg:col-span-7">
          <Accordion items={items} />
        </Reveal>
      </div>
    </section>
  );
}
