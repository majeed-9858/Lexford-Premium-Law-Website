import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { usePrefersReducedMotion } from './useMediaQuery';

interface CountUpOptions {
  duration?: number;
  /** Delay before counting starts, in ms — used to stagger a row of stats. */
  delay?: number;
}

/**
 * Counts from zero to `target` the first time the element enters the viewport.
 * Honours reduced-motion by jumping straight to the final value.
 */
export function useCountUp(target: number, { duration = 1800, delay = 0 }: CountUpOptions = {}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px -15% 0px' });
  const reduceMotion = usePrefersReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setValue(target);
      return;
    }

    let frame = 0;
    let start: number | null = null;

    const step = (now: number) => {
      if (start === null) start = now;
      const elapsed = now - start - delay;
      if (elapsed < 0) {
        frame = requestAnimationFrame(step);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic keeps the last digits from snapping into place.
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration, delay, reduceMotion]);

  return { ref, value };
}
