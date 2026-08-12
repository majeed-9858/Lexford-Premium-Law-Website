import { heroStats } from '@/data/site';
import { useCountUp } from '@/hooks/useCountUp';
import { Reveal, StaggerGroup } from './Reveal';

interface StatProps {
  value: number;
  suffix: string;
  label: string;
  literal?: string;
  delay: number;
}

function Stat({ value, suffix, label, literal, delay }: StatProps) {
  const { ref, value: current } = useCountUp(value, { delay });

  return (
    <Reveal as="li" kind="up" inStagger className="group relative px-2 py-8 text-center lg:px-6">
      <span className="block font-serif text-[clamp(2.6rem,5vw,4rem)] leading-none text-offwhite transition-colors duration-500 group-hover:text-gold-soft">
        <span ref={ref}>{literal ?? `${current}${suffix}`}</span>
      </span>
      <span className="mt-4 block font-sans text-[0.68rem] uppercase tracking-[0.26em] text-white/45">{label}</span>
      <span
        aria-hidden="true"
        className="mx-auto mt-5 block h-px w-8 bg-gold/40 transition-all duration-700 ease-premium group-hover:w-16 group-hover:bg-gold"
      />
    </Reveal>
  );
}

/** Horizontal stats bar with numbers that count up on entry. */
export function StatsBar() {
  return (
    <section aria-label="Firm at a glance" className="relative border-y border-white/10 bg-ink-800">
      <div className="container">
        <StaggerGroup
          as="ul"
          gap={0.12}
          className="grid grid-cols-2 divide-white/8 lg:grid-cols-4 lg:divide-x [&>li:nth-child(-n+2)]:border-b [&>li:nth-child(-n+2)]:border-white/8 lg:[&>li]:border-b-0 [&>li:nth-child(odd)]:border-r [&>li:nth-child(odd)]:border-white/8 lg:[&>li:nth-child(odd)]:border-r-0"
        >
          {heroStats.map((stat, index) => (
            <Stat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              literal={'literal' in stat ? stat.literal : undefined}
              delay={index * 120}
            />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
