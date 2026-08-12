import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import type { CaseResult } from '@/data/caseResults';
import { getAttorney } from '@/data/attorneys';
import { ImageFrame } from '@/components/SmartImage';
import { premiumEase } from '@/animations/variants';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { Button } from '@/components/Button';

export function CaseCard({ result }: { result: CaseResult }) {
  const [open, setOpen] = useState(false);
  const attorney = getAttorney(result.attorney);
  const trigger = useRef<HTMLButtonElement>(null);
  useLockBodyScroll(open);

  /* Escape closes the dialog and focus returns to the button that opened it. */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      trigger.current?.focus();
    };
  }, [open]);

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden border border-white/10 bg-ink-700 transition-all duration-700 ease-premium hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-card-hover">
        <div className="relative aspect-[16/10] overflow-hidden">
          <ImageFrame
            photo={result.image}
            overlay="bottom"
            sizes="(min-width: 1280px) 31vw, (min-width: 768px) 46vw, 92vw"
            width={900}
            className="h-full w-full"
            imageClassName="transition-transform duration-[1400ms] ease-premium group-hover:scale-105"
          />
          <span className="absolute left-5 top-5 border border-gold/40 bg-ink/70 px-3 py-1.5 font-sans text-[0.6rem] uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
            {result.category}
          </span>
          <span className="absolute bottom-5 left-5 font-serif text-[2.6rem] leading-none text-offwhite/90">
            {result.year}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col p-6 lg:p-7">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition-transform duration-700 ease-premium group-hover:scale-x-100"
          />
          <h3 className="text-[1.3rem] leading-tight transition-colors duration-500 group-hover:text-gold-soft">
            {result.title}
          </h3>
          <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-white/55">{result.summary}</p>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">Outcome</p>
            <p className="mt-2 font-serif text-[1.1rem] text-gold-soft">{result.outcome}</p>
          </div>

          <button
            type="button"
            ref={trigger}
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
            className="group/btn mt-6 inline-flex items-center gap-2 self-start font-sans text-[0.66rem] uppercase tracking-[0.2em] text-gold transition-colors hover:text-gold-soft"
          >
            <span className="link-underline">View Case</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-500 ease-premium group-hover/btn:translate-x-1.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </article>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={result.title}
          >
            <motion.div
              className="max-h-[88vh] w-full max-w-3xl overflow-y-auto border border-white/12 bg-ink-800"
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 30, opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: premiumEase }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="relative aspect-[16/8]">
                <ImageFrame photo={result.image} overlay="bottom" width={1200} sizes="(min-width: 768px) 48rem, 100vw" className="h-full w-full" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close case detail"
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-white/20 bg-ink/70 text-offwhite backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-5 left-6 right-6">
                  <p className="eyebrow">{result.category} — {result.year}</p>
                  <h2 className="mt-3 text-[1.7rem] leading-tight md:text-[2.1rem]">{result.title}</h2>
                </div>
              </div>

              <div className="p-6 md:p-9">
                <div className="border-l border-gold/60 pl-5">
                  <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">Outcome</p>
                  <p className="mt-2 font-serif text-[1.35rem] text-gold-soft">{result.outcome}</p>
                </div>

                <div className="mt-7 space-y-4 text-[0.98rem] leading-relaxed text-white/65">
                  {result.detail.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  {attorney && (
                    <p className="text-[0.86rem] text-white/45">
                      Led by <span className="text-offwhite">{attorney.name}</span>, {attorney.position}
                    </p>
                  )}
                  <Button to="/contact" size="sm" variant="outline" withArrow magnetic={false}>
                    Discuss a similar matter
                  </Button>
                </div>

                <p className="mt-6 text-[0.72rem] leading-relaxed text-white/30">
                  Illustrative demonstration content. Past results do not guarantee a similar outcome in any other
                  matter.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
