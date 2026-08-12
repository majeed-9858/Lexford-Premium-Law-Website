import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, usePrefersReducedMotion } from '@/hooks/useMediaQuery';

const INTERACTIVE = 'a, button, input, textarea, select, summary, [role="button"], [data-cursor="hover"]';

/**
 * Premium two-part cursor: a small dot that tracks precisely and a gold ring
 * that trails behind and expands over anything interactive.
 * Only mounts for fine pointers, and never under reduced-motion.
 */
export function CustomCursor() {
  const finePointer = useFinePointer();
  const reduceMotion = usePrefersReducedMotion();
  const enabled = finePointer && !reduceMotion;

  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.4 });
  const dotX = useSpring(x, { stiffness: 900, damping: 40, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 900, damping: 40, mass: 0.2 });

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.dataset.customCursor = 'true';

    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target as HTMLElement | null;
      setHovering(Boolean(target?.closest(INTERACTIVE)));
    };

    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);

    return () => {
      delete document.documentElement.dataset.customCursor;
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden lg:block">
      <motion.span
        className="absolute left-0 top-0 rounded-full border border-gold/70"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 52 : 30,
          height: hovering ? 52 : 30,
          opacity: visible ? (hovering ? 1 : 0.55) : 0,
          scale: pressed ? 0.86 : 1,
          backgroundColor: hovering ? 'rgba(201,154,74,0.08)' : 'rgba(201,154,74,0)',
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      />
      <motion.span
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-gold-soft"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: visible && !hovering ? 1 : 0, scale: pressed ? 0.7 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
