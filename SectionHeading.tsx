import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  /** Heading level — sections use h2, sub-sections h3. */
  as?: 'h2' | 'h3';
  className?: string;
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  as: Tag = 'h2',
  className = '',
  action,
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-8 ${
        centered ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={centered ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <Reveal kind="fade">
            <p className={`eyebrow flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              {eyebrow}
            </p>
          </Reveal>
        )}
        <Reveal kind="up" delay={0.05}>
          <Tag className="mt-5 text-display-md">{title}</Tag>
        </Reveal>
        {intro && (
          <Reveal kind="up" delay={0.12}>
            <div className="mt-5 text-[1rem] leading-relaxed text-white/60 md:text-[1.05rem]">{intro}</div>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal kind="fade" delay={0.16} className={centered ? 'mt-2' : 'shrink-0'}>
          {action}
        </Reveal>
      )}
    </div>
  );
}
