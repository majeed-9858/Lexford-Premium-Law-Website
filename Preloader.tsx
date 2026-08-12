import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { premiumEase } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { site } from '@/data/site';

const LETTERS = site.wordmark.split('');

/**
 * Short entry curtain: wordmark plus a thin gold progress line, then a clean
 * lift to reveal the page. Runs once per session and is skipped entirely for
 * reduced-motion visitors.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduceMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (reduceMotion) {
      setOpen(false);
      onDone();
      return;
    }
    const timer = window.setTimeout(() => {
      setOpen(false);
      onDone();
    }, 1450);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, onDone]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[120] flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 0.75, ease: premiumEase }}
        >
          <div className="flex w-[min(78vw,26rem)] flex-col items-center gap-7">
            <div className="flex overflow-hidden">
              {LETTERS.map((letter, index) => (
                <motion.span
                  key={`${letter}-${index}`}
                  className="font-serif text-[clamp(2.4rem,9vw,3.6rem)] tracking-[0.34em] text-offwhite"
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.06 * index, duration: 0.7, ease: premiumEase }}
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            <div className="relative h-px w-full overflow-hidden bg-white/12">
              <motion.span
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-gold-soft"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.15, ease: premiumEase }}
              />
            </div>

            <motion.span
              className="font-sans text-[0.6rem] uppercase tracking-[0.42em] text-mutedgray"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              {site.wordmarkSuffix}
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
