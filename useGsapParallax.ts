import { useEffect, useRef } from 'react';
import { loadGsap } from '@/animations/gsap';
import { usePrefersReducedMotion } from './useMediaQuery';

/**
 * Scrubs an element vertically against the scrollbar, so a photograph drifts
 * at a different rate to the copy beside it. Returns a ref to attach to the
 * element that should move; the parent should clip it.
 */
export function useGsapParallax<T extends HTMLElement>(distance = 12) {
  const ref = useRef<T>(null);
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const node = ref.current;
    if (!node) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;
      const tween = gsap.fromTo(
        node,
        { yPercent: -distance / 2 },
        {
          yPercent: distance / 2,
          ease: 'none',
          scrollTrigger: {
            trigger: node,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      );
      cleanup = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [distance, reduceMotion]);

  return ref;
}
