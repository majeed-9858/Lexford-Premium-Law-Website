import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { premiumEase } from '@/animations/variants';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  /** Index open on first render, or null for all closed. */
  defaultOpen?: number | null;
}

/** Height-animated FAQ accordion with a rotating plus and gold active state. */
export function Accordion({ items, defaultOpen = 0 }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const reduceMotion = usePrefersReducedMotion();
  const baseId = useId();

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;

        return (
          <div key={item.question} className={`transition-colors duration-500 ${isOpen ? 'bg-white/2' : ''}`}>
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full items-start justify-between gap-6 px-1 py-6 text-left md:px-4"
              >
                <span
                  className={`font-serif text-[1.15rem] leading-snug transition-colors duration-300 md:text-[1.35rem] ${
                    isOpen ? 'text-gold' : 'text-offwhite group-hover:text-gold-soft'
                  }`}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors duration-500 ease-premium ${
                    isOpen ? 'border-gold text-gold' : 'border-white/20 text-white/60 group-hover:border-gold/60'
                  }`}
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-500 ease-premium ${isOpen ? 'rotate-45' : ''}`}
                  />
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: premiumEase }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl px-1 pb-7 pr-12 text-[0.97rem] leading-relaxed text-white/60 md:px-4">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
