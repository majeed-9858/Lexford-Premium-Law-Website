import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { pageTransition } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

/** Wraps each route so navigation fades and drifts rather than snapping. */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();

  if (reduceMotion) return <>{children}</>;

  return (
    <motion.div variants={pageTransition} initial="initial" animate="animate" exit="exit">
      {children}
    </motion.div>
  );
}
