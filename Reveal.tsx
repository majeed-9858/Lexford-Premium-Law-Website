import type { ReactNode } from 'react';
import { motion, type Variants } from 'framer-motion';
import { blurIn, fadeIn, fadeUp, revealViewport, scaleIn, slideLeft, slideRight } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

type RevealKind = 'fade' | 'up' | 'scale' | 'blur' | 'left' | 'right';
type RevealTag = 'div' | 'section' | 'span' | 'li' | 'ul' | 'article' | 'header' | 'figure' | 'p';

const kinds: Record<RevealKind, Variants> = {
  fade: fadeIn,
  up: fadeUp,
  scale: scaleIn,
  blur: blurIn,
  left: slideLeft,
  right: slideRight,
};

/* Created once at module scope — building these inside render would remount children. */
const motionTags = {
  div: motion.div,
  section: motion.section,
  span: motion.span,
  li: motion.li,
  ul: motion.ul,
  article: motion.article,
  header: motion.header,
  figure: motion.figure,
  p: motion.p,
} as const;

interface RevealProps {
  children: ReactNode;
  as?: RevealTag;
  kind?: RevealKind;
  delay?: number;
  className?: string;
  /** When a parent StaggerGroup already orchestrates timing, let it drive this child. */
  inStagger?: boolean;
}

/**
 * Single entry point for scroll reveals, so thresholds and easing stay identical
 * across the site. Collapses to a plain element under reduced-motion.
 */
export function Reveal({ children, as = 'div', kind = 'up', delay = 0, className, inStagger = false }: RevealProps) {
  const reduceMotion = usePrefersReducedMotion();
  const MotionTag = motionTags[as];
  const Tag = as;

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  if (inStagger) {
    return (
      <MotionTag variants={kinds[kind]} className={className}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={kinds[kind]}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerProps {
  children: ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  as?: RevealTag;
}

/** Parent for staggered card grids and lists. */
export function StaggerGroup({ children, className, gap = 0.09, delay = 0, as = 'div' }: StaggerProps) {
  const reduceMotion = usePrefersReducedMotion();
  const MotionTag = motionTags[as];
  const Tag = as;

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: gap, delayChildren: delay } },
      }}
    >
      {children}
    </MotionTag>
  );
}
