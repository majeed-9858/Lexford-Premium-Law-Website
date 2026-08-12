import { Phone } from 'lucide-react';
import type { PhotoKey } from '@/data/images';
import { site } from '@/data/site';
import { BackdropImage } from './SmartImage';
import { Button } from './Button';
import { Reveal } from './Reveal';

interface CTASectionProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  photo?: PhotoKey;
}

/** Closing consultation prompt, reused at the foot of every page. */
export function CTASection({
  eyebrow = 'Free Consultation',
  title = 'Tell us what happened. We will tell you where you stand.',
  body = 'Forty-five minutes with a partner, at no cost and with no obligation. You will leave the meeting knowing whether you have a matter worth pursuing and what it is likely to involve.',
  photo = 'officeRoom',
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden border-y border-white/10">
      <BackdropImage photo={photo} overlayClassName="bg-ink/88" />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/10 blur-[130px]"
      />

      <div className="container section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal kind="fade">
            <p className="eyebrow flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              {eyebrow}
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            </p>
          </Reveal>

          <Reveal kind="up" delay={0.06}>
            <h2 className="mt-6 text-display-md">{title}</h2>
          </Reveal>

          <Reveal kind="up" delay={0.14}>
            <p className="mx-auto mt-6 max-w-xl text-[1rem] leading-relaxed text-white/60">{body}</p>
          </Reveal>

          <Reveal kind="up" delay={0.22}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button to="/contact" size="lg" withArrow>
                Schedule a Consultation
              </Button>
              <a
                href={site.phoneHref}
                className="group inline-flex items-center gap-3 px-2 py-3 font-sans text-[0.78rem] uppercase tracking-[0.16em] text-offwhite/75 transition-colors duration-300 hover:text-gold"
              >
                <span className="flex h-10 w-10 items-center justify-center border border-white/20 transition-all duration-500 ease-premium group-hover:border-gold group-hover:text-gold">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="link-underline">{site.phone}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
