import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { CinematicBackdrop } from '@/components/CinematicBackdrop';
import { Button } from '@/components/Button';
import { premiumEase } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import type { PhotoKey } from '@/data/images';

const words = ['Strategic', 'Counsel.'];
const wordsTwo = ['Trusted', 'Advocates.'];

/** Four beats of firm life — attorneys, counsel, the room, the handshake. */
const HERO_SEQUENCE: PhotoKey[] = ['heroTeam', 'lawyerTalkingClients', 'boardroom', 'lawyerClientHandshake'];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  /* Very slow parallax — the photograph drifts, it does not slide. */
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 lg:pt-24"
      aria-label="Introduction"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduceMotion ? undefined : { y: imageY, scale: imageScale }}
      >
        {/* Stills sequenced by GSAP into something that reads as footage. */}
        <CinematicBackdrop photos={HERO_SEQUENCE} className="h-full w-full" />
      </motion.div>

      {/* Fine grain over the sequence — the texture film has and stills do not. */}
      <div aria-hidden="true" className="grain absolute inset-0 -z-10" />

      {/* Cinematic grading: dark from the left so the copy always reads. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-fade-left" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/20 to-ink/45" />
      <div
        aria-hidden="true"
        className="absolute -left-24 top-1/4 -z-10 h-[26rem] w-[26rem] rounded-full bg-gold/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="absolute right-[8%] top-[12%] -z-10 h-[18rem] w-[18rem] rounded-full bg-gold/8 blur-[120px]"
      />

      <motion.div
        className="container relative py-16 lg:py-24"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <div className="max-w-3xl">
          <motion.p
            className="eyebrow flex items-center gap-3"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7, ease: premiumEase }}
          >
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            Your Rights. Our Commitment.
          </motion.p>

          <h1 className="mt-7 text-display-xl">
            <Line words={words} delay={0.3} />
            <span className="block text-gold-soft">
              <Line words={wordsTwo} delay={0.55} />
            </span>
          </h1>

          <motion.p
            className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-white/70 md:text-[1.15rem]"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.8, ease: premiumEase }}
          >
            An international practice built for the moments that decide outcomes — the first interview, the
            negotiation that never reaches court, the cross-examination that does. Prepared, discreet, and
            genuinely available when you need us.
          </motion.p>

          <motion.div
            className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8, ease: premiumEase }}
          >
            <Button to="/contact" size="lg" withArrow>
              Schedule a Consultation
            </Button>
            <Button to="/practice-areas" size="lg" variant="outline">
              Explore Practice Areas
            </Button>
          </motion.div>

          <motion.div
            className="mt-11 flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-white/12 pt-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: premiumEase }}
          >
            <div>
              <p className="font-serif text-[1.9rem] leading-none text-offwhite">1000+</p>
              <p className="mt-2 font-sans text-[0.66rem] uppercase tracking-[0.24em] text-white/45">
                Clients Represented
              </p>
            </div>

            <div className="h-10 w-px bg-white/12" aria-hidden="true" />

            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-[1.9rem] leading-none text-offwhite">4.9</span>
                <span className="flex" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-gold text-gold" />
                  ))}
                </span>
              </div>
              <p className="mt-2 font-sans text-[0.66rem] uppercase tracking-[0.24em] text-white/45">
                Average client rating
              </p>
            </div>
          </motion.div>

          <motion.p
            className="mt-5 max-w-md text-[0.68rem] leading-relaxed text-white/25"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            Demonstration figures shown for illustration — not verified statistics.
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
      >
        <span className="font-sans text-[0.58rem] uppercase tracking-[0.34em] text-white/35">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-5 bg-gold"
            animate={reduceMotion ? undefined : { y: ['-100%', '340%'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}

/** Headline line whose words rise out of a mask, one after another. */
function Line({ words: lineWords, delay }: { words: string[]; delay: number }) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) {
    return <span className="block">{lineWords.join(' ')}</span>;
  }

  return (
    <span className="block overflow-hidden py-[0.06em]">
      {lineWords.map((word, index) => (
        <motion.span
          key={word}
          className="inline-block"
          initial={{ y: '110%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: delay + index * 0.11, duration: 0.9, ease: premiumEase }}
        >
          {word}
          {index < lineWords.length - 1 && <span>&nbsp;</span>}
        </motion.span>
      ))}
    </span>
  );
}
