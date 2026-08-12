import { Link } from 'react-router-dom';
import { site } from '@/data/site';

interface LogoProps {
  className?: string;
  onClick?: () => void;
  compact?: boolean;
}

/** Wordmark with the scales monogram. Used in the header, footer and menu. */
export function Logo({ className = '', onClick, compact = false }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className={`group flex items-center gap-3 ${className}`}
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center border border-gold/45 transition-colors duration-500 group-hover:border-gold">
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold transition-transform duration-500 ease-premium group-hover:scale-110" aria-hidden="true">
          <path
            d="M12 3v18M6 21h12M3.5 9h17M12 3l-8.5 6M12 3l8.5 6M3.5 9l-2 5a3.6 3.6 0 004 0zM20.5 9l-2 5a3.6 3.6 0 004 0z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.15rem] tracking-[0.28em] text-offwhite transition-colors duration-500 group-hover:text-gold-soft">
          {site.wordmark}
        </span>
        {!compact && (
          <span className="mt-1 font-sans text-[0.5rem] uppercase tracking-[0.34em] text-mutedgray">
            {site.wordmarkSuffix}
          </span>
        )}
      </span>
    </Link>
  );
}
