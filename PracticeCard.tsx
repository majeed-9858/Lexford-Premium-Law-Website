import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Globe2,
  Heart,
  Home,
  Scale,
  Shield,
  Stethoscope,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { PracticeArea, PracticeIcon } from '@/data/practiceAreas';
import { ImageFrame } from '@/components/SmartImage';
import { Reveal } from '@/components/Reveal';

export const practiceIcons: Record<PracticeIcon, LucideIcon> = {
  shield: Shield,
  heart: Heart,
  building: Building2,
  stethoscope: Stethoscope,
  home: Home,
  globe: Globe2,
  briefcase: Briefcase,
  scale: Scale,
};

export function PracticeCard({ area, index }: { area: PracticeArea; index: number }) {
  const Icon = practiceIcons[area.icon];

  return (
    <Reveal as="article" kind="up" inStagger className="h-full">
      <Link
        to={`/practice-areas/${area.slug}`}
        className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-ink-700 transition-all duration-700 ease-premium hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-card-hover"
      >
        <div className="relative aspect-[16/11] overflow-hidden">
          <ImageFrame
            photo={area.image}
            overlay="bottom"
            sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
            width={900}
            className="h-full w-full"
            imageClassName="scale-100 transition-transform duration-[1400ms] ease-premium group-hover:scale-105"
          />
          <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center border border-gold/40 bg-ink/60 text-gold backdrop-blur-sm transition-colors duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="absolute right-5 top-5 font-sans text-[0.65rem] tracking-[0.28em] text-white/40">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="relative flex flex-1 flex-col p-6 lg:p-7">
          {/* Gold accent that draws in from the left on hover. */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition-transform duration-700 ease-premium group-hover:scale-x-100"
          />
          <h3 className="text-[1.4rem] leading-tight transition-colors duration-500 group-hover:text-gold-soft">
            {area.title}
          </h3>
          <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-white/55">{area.short}</p>
          <span className="mt-6 inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-gold">
            Learn More
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 ease-premium group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
