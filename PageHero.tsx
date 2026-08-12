import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import type { PhotoKey } from '@/data/images';
import { ImageFrame } from './SmartImage';
import { Reveal } from './Reveal';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  photo: PhotoKey;
  breadcrumbs?: Crumb[];
  children?: ReactNode;
  /** Shorter hero for utility pages. */
  compact?: boolean;
}

export function PageHero({ eyebrow, title, intro, photo, breadcrumbs, children, compact = false }: PageHeroProps) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 1.25]);

  return (
    <section
      ref={ref}
      className={`relative flex items-end overflow-hidden ${
        compact ? 'min-h-[52vh] pt-32' : 'min-h-[70vh] pt-36 lg:min-h-[78vh]'
      }`}
    >
      <motion.div className="absolute inset-0 -z-10 scale-105" style={reduceMotion ? undefined : { y }}>
        <ImageFrame photo={photo} priority width={1920} sizes="100vw" className="h-full w-full" />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/85 to-ink/45"
        style={reduceMotion ? undefined : { opacity: overlayOpacity }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent"
      />

      <div className="container relative pb-[clamp(3rem,6vw,5.5rem)]">
        {breadcrumbs && (
          <Reveal kind="fade">
            <nav aria-label="Breadcrumb" className="mb-7">
              <ol className="flex flex-wrap items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.18em] text-white/45">
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {crumb.to ? (
                      <Link to={crumb.to} className="transition-colors hover:text-gold">
                        {crumb.label}
                      </Link>
                    ) : (
                      <span className="text-gold">{crumb.label}</span>
                    )}
                    {index < breadcrumbs.length - 1 && (
                      <ChevronRight className="h-3 w-3 text-white/25" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        )}

        <Reveal kind="fade">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
            {eyebrow}
          </p>
        </Reveal>

        <Reveal kind="up" delay={0.08}>
          <h1 className="mt-6 max-w-4xl text-display-lg">{title}</h1>
        </Reveal>

        {intro && (
          <Reveal kind="up" delay={0.16}>
            <div className="mt-6 max-w-2xl text-[1.02rem] leading-relaxed text-white/65 md:text-[1.1rem]">{intro}</div>
          </Reveal>
        )}

        {children && (
          <Reveal kind="up" delay={0.24}>
            <div className="mt-9">{children}</div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
