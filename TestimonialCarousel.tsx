import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import type { Testimonial } from '@/data/testimonials';
import { photoUrl, photos } from '@/data/images';
import { premiumEase } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

const AUTOPLAY_MS = 6000;

function perViewFor(width: number) {
  if (width >= 1280) return 3;
  if (width >= 768) return 2;
  return 1;
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const controls = useAnimationControls();
  const reduceMotion = usePrefersReducedMotion();

  const [perView, setPerView] = useState(1);
  const [slideWidth, setSlideWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, items.length - perView);

  /* Measure once and on resize — the track animates in pixels, not percentages. */
  useLayoutEffect(() => {
    const measure = () => {
      const node = viewportRef.current;
      if (!node) return;
      const next = perViewFor(window.innerWidth);
      setPerView(next);
      setSlideWidth(node.offsetWidth / next);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    setIndex((current) => Math.min(current, Math.max(0, items.length - perView)));
  }, [perView, items.length]);

  useEffect(() => {
    void controls.start({
      x: -index * slideWidth,
      transition: reduceMotion ? { duration: 0 } : { duration: 0.7, ease: premiumEase },
    });
  }, [index, slideWidth, controls, reduceMotion]);

  const go = useCallback(
    (direction: 1 | -1) => {
      setIndex((current) => {
        const next = current + direction;
        if (next < 0) return maxIndex;
        if (next > maxIndex) return 0;
        return next;
      });
    },
    [maxIndex],
  );

  /* Auto-play, paused on hover, focus and reduced-motion. */
  useEffect(() => {
    if (paused || reduceMotion || maxIndex === 0) return;
    const timer = window.setInterval(() => go(1), AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, maxIndex, go]);

  return (
    <div
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div ref={viewportRef} className="overflow-hidden" aria-roledescription="carousel">
        <motion.ul
          className="flex cursor-grab active:cursor-grabbing"
          animate={controls}
          drag={reduceMotion ? false : 'x'}
          dragElastic={0.08}
          dragConstraints={{ left: -maxIndex * slideWidth, right: 0 }}
          onDragEnd={(_, info) => {
            const threshold = slideWidth * 0.18;
            if (info.offset.x < -threshold) go(1);
            else if (info.offset.x > threshold) go(-1);
            else void controls.start({ x: -index * slideWidth, transition: { duration: 0.45, ease: premiumEase } });
          }}
          style={{ width: slideWidth ? slideWidth * items.length : '100%' }}
        >
          {items.map((item, position) => (
            <li
              key={item.id}
              className="shrink-0 px-0 sm:px-3 first:pl-0 last:pr-0"
              style={{ width: slideWidth || '100%' }}
              aria-hidden={position < index || position >= index + perView}
            >
              <TestimonialCardBody item={item} />
            </li>
          ))}
        </motion.ul>
      </div>

      <div className="mt-9 flex items-center justify-between gap-6">
        <div className="flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
          {Array.from({ length: maxIndex + 1 }).map((_, dot) => (
            <button
              key={dot}
              type="button"
              role="tab"
              aria-selected={dot === index}
              aria-label={`Go to testimonial group ${dot + 1}`}
              onClick={() => setIndex(dot)}
              className={`h-px transition-all duration-500 ease-premium ${
                dot === index ? 'w-10 bg-gold' : 'w-5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-3">
          <CarouselButton label="Previous testimonial" onClick={() => go(-1)}>
            <ArrowLeft className="h-4 w-4" />
          </CarouselButton>
          <CarouselButton label="Next testimonial" onClick={() => go(1)}>
            <ArrowRight className="h-4 w-4" />
          </CarouselButton>
        </div>
      </div>
    </div>
  );
}

function CarouselButton({
  children,
  label,
  onClick,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center border border-white/15 text-offwhite/70 transition-all duration-500 ease-premium hover:-translate-y-0.5 hover:border-gold hover:text-gold"
    >
      {children}
    </button>
  );
}

export function TestimonialCardBody({ item }: { item: Testimonial }) {
  const portrait = photos[item.image];

  return (
    <figure className="flex h-full flex-col border border-white/10 bg-ink-700 p-7 transition-colors duration-500 hover:border-gold/30 lg:p-8">
      <Quote className="h-7 w-7 shrink-0 text-gold/60" aria-hidden="true" />

      <blockquote className="mt-5 flex-1 font-serif text-[1.15rem] leading-relaxed text-offwhite/85 lg:text-[1.25rem]">
        “{item.quote}”
      </blockquote>

      <div className="mt-7 flex items-center gap-4 border-t border-white/10 pt-6">
        <img
          src={photoUrl(portrait.id, 160, 160)}
          alt={portrait.alt}
          loading="lazy"
          decoding="async"
          width={56}
          height={56}
          className="h-14 w-14 shrink-0 rounded-full border border-gold/30 object-cover"
        />
        <div className="min-w-0">
          <figcaption className="truncate font-sans text-[0.95rem] text-offwhite">{item.name}</figcaption>
          <p className="truncate text-[0.8rem] text-white/45">{item.profession}</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="flex" aria-hidden="true">
              {Array.from({ length: item.rating }).map((_, star) => (
                <Star key={star} className="h-3 w-3 fill-gold text-gold" />
              ))}
            </span>
            <span className="sr-only">{item.rating} out of 5</span>
            <span className="truncate text-[0.68rem] uppercase tracking-[0.16em] text-white/30">{item.matter}</span>
          </div>
        </div>
      </div>
    </figure>
  );
}
