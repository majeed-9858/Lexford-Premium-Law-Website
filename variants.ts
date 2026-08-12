import type { Transition, Variants } from 'framer-motion';

/** House easing — long tail, no overshoot. Used everywhere for consistency. */
export const premiumEase = [0.22, 1, 0.36, 1] as const;

export const baseTransition: Transition = {
  duration: 0.75,
  ease: premiumEase,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseTransition },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.965 },
  visible: { opacity: 1, scale: 1, transition: { ...baseTransition, duration: 0.85 } },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { ...baseTransition, duration: 0.9 },
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: baseTransition },
};

/** Parent container that releases children one after another. */
export function stagger(childDelay = 0.09, initialDelay = 0): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: childDelay, delayChildren: initialDelay },
    },
  };
}

/** Page-level transition: fade with a restrained vertical drift. */
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.55, ease: premiumEase } },
  exit: { opacity: 0, y: -12, transition: { duration: 0.35, ease: premiumEase } },
};

/** Filter grid items — used when case results rearrange. */
export const filterItem: Variants = {
  hidden: { opacity: 0, scale: 0.94, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: premiumEase } },
  exit: { opacity: 0, scale: 0.94, y: -10, transition: { duration: 0.28, ease: premiumEase } },
};

/** Viewport settings shared by every scroll reveal, so thresholds stay consistent. */
export const revealViewport = { once: true, margin: '-12% 0px -12% 0px' } as const;
