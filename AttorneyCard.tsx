import { Link } from 'react-router-dom';
import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import type { Attorney } from '@/data/attorneys';
import { ImageFrame } from '@/components/SmartImage';
import { Reveal } from '@/components/Reveal';

export function AttorneyCard({ attorney }: { attorney: Attorney }) {
  return (
    <Reveal as="article" kind="up" inStagger className="h-full">
      <div className="group relative h-full overflow-hidden border border-white/10 bg-ink-700 transition-all duration-700 ease-premium hover:-translate-y-2 hover:border-gold/45 hover:shadow-card-hover">
        <Link to={`/attorneys/${attorney.slug}`} className="block" aria-label={`View profile — ${attorney.name}`}>
          <div className="relative aspect-[3/4] overflow-hidden">
            <ImageFrame
              photo={attorney.image}
              overlay="bottom"
              sizes="(min-width: 1280px) 24vw, (min-width: 768px) 45vw, 92vw"
              width={900}
              className="h-full w-full"
              imageClassName="transition-transform duration-[1500ms] ease-premium group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/35"
            />

            {/* Contact icons rise in on hover; always reachable via the profile page. */}
            <div className="pointer-events-none absolute right-4 top-4 flex flex-col gap-2 opacity-0 transition-all duration-500 ease-premium group-hover:pointer-events-auto group-hover:opacity-100">
              <a
                href={attorney.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                onClick={(event) => event.stopPropagation()}
                aria-label={`${attorney.name} on LinkedIn`}
                className="flex h-9 w-9 translate-y-2 items-center justify-center border border-gold/50 bg-ink/70 text-gold backdrop-blur-sm transition-all duration-500 hover:bg-gold hover:text-ink group-hover:translate-y-0"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${attorney.email}`}
                onClick={(event) => event.stopPropagation()}
                aria-label={`Email ${attorney.name}`}
                className="flex h-9 w-9 translate-y-3 items-center justify-center border border-gold/50 bg-ink/70 text-gold backdrop-blur-sm transition-all delay-75 duration-500 hover:bg-gold hover:text-ink group-hover:translate-y-0"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="absolute inset-x-0 bottom-0 p-6 transition-transform duration-700 ease-premium group-hover:-translate-y-2">
              <p className="font-sans text-[0.62rem] uppercase tracking-[0.28em] text-gold">{attorney.position}</p>
              <h3 className="mt-2 text-[1.5rem] leading-tight">{attorney.name}</h3>
              <p className="mt-1.5 text-[0.85rem] text-white/55">{attorney.focus}</p>
            </div>
          </div>
        </Link>

        <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4">
          <span className="whitespace-nowrap font-sans text-[0.7rem] tracking-[0.04em] text-white/45">
            {attorney.experience}
          </span>
          <Link
            to={`/attorneys/${attorney.slug}`}
            className="group/link inline-flex shrink-0 items-center gap-2 whitespace-nowrap font-sans text-[0.64rem] uppercase tracking-[0.16em] text-gold transition-colors hover:text-gold-soft"
          >
            View Profile
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-500 ease-premium group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
