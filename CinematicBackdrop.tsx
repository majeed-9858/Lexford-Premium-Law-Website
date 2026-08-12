import { useEffect, useRef } from 'react';
import { photoSrcSet, photoUrl, getPhoto, type PhotoKey } from '@/data/images';
import { loadGsap } from '@/animations/gsap';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

interface CinematicBackdropProps {
  /** Photographs to cycle through, in order. The first is loaded eagerly. */
  photos: PhotoKey[];
  className?: string;
  /** Seconds each photograph holds before the crossfade begins. */
  hold?: number;
  /** Seconds the crossfade itself takes. */
  fade?: number;
}

/**
 * Turns a set of stills into moving footage.
 *
 * GSAP runs a looping timeline that crossfades between the photographs while
 * each one drifts and scales beneath the fade — a Ken Burns move slow enough to
 * read as camera work rather than animation. The result carries the weight of a
 * hero video at a fraction of the bytes, and with no <video> to buffer.
 *
 * The timeline is paused whenever the section leaves the viewport, and a
 * reduced-motion visitor simply gets the first photograph, held still.
 */
export function CinematicBackdrop({ photos, className = '', hold = 6.4, fade = 1.8 }: CinematicBackdropProps) {
  const root = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reduceMotion || photos.length < 2) return;
    const node = root.current;
    if (!node) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (cancelled) return;

      const context = gsap.context(() => {
        const slides = gsap.utils.toArray<HTMLElement>('[data-slide]');
        const frames = gsap.utils.toArray<HTMLElement>('[data-frame]');
        if (slides.length < 2) return;

        const timeline = gsap.timeline({ repeat: -1, paused: true });

        // Opening state, replayed on every loop so the cycle is seamless.
        timeline.set(slides, { opacity: 0 }, 0).set(slides[0], { opacity: 1 }, 0);

        slides.forEach((slide, index) => {
          const at = index * hold;
          const next = slides[(index + 1) % slides.length];
          // Alternate the drift direction so the movement never feels mechanical.
          const drift = index % 2 === 0 ? 1.6 : -1.6;

          timeline.fromTo(
            frames[index],
            { scale: 1.05, xPercent: 0, yPercent: 0 },
            {
              scale: 1.17,
              xPercent: drift,
              yPercent: -1.1,
              duration: hold + fade * 2,
              ease: 'none',
            },
            Math.max(0, at - fade),
          );

          timeline
            .to(slide, { opacity: 0, duration: fade, ease: 'power1.inOut' }, at + hold - fade)
            .to(next, { opacity: 1, duration: fade, ease: 'power1.inOut' }, at + hold - fade);
        });

        // Only burn frames while the hero is actually on screen.
        ScrollTrigger.create({
          trigger: node,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: ({ isActive }) => (isActive ? timeline.play() : timeline.pause()),
        });

        timeline.play();

        const onVisibility = () => (document.hidden ? timeline.pause() : timeline.play());
        document.addEventListener('visibilitychange', onVisibility);
        return () => document.removeEventListener('visibilitychange', onVisibility);
      }, node);

      cleanup = () => context.revert();
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [photos, reduceMotion, hold, fade]);

  const visible = reduceMotion ? photos.slice(0, 1) : photos;

  return (
    <div ref={root} className={`absolute inset-0 overflow-hidden bg-ink ${className}`} aria-hidden="true">
      {visible.map((key, index) => {
        const photo = getPhoto(key);
        return (
          <div
            key={key}
            data-slide
            className="absolute inset-0"
            /* First frame paints immediately; GSAP takes over once it loads. */
            style={{ opacity: index === 0 ? 1 : 0 }}
          >
            <div data-frame className="h-full w-full will-change-transform">
              <img
                src={photoUrl(photo.id, 1920)}
                srcSet={photoSrcSet(photo.id)}
                sizes="100vw"
                alt=""
                loading={index === 0 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : 'low'}
                decoding="async"
                style={{ objectPosition: photo.position ?? '50% 50%' }}
                className="h-full w-full scale-105 object-cover"
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
