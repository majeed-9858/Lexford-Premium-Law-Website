import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Magnetic } from './Magnetic';

type Variant = 'primary' | 'outline' | 'ghost' | 'light';
type Size = 'sm' | 'md' | 'lg';

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Adds the sliding arrow used on calls to action. */
  withArrow?: boolean;
  /** Magnetic pull on desktop. Off for dense UI such as filter chips. */
  magnetic?: boolean;
  fullWidth?: boolean;
}

interface LinkProps extends CommonProps {
  to: string;
  href?: never;
  type?: never;
  onClick?: () => void;
  disabled?: never;
}

interface AnchorProps extends CommonProps {
  href: string;
  to?: never;
  type?: never;
  onClick?: () => void;
  disabled?: never;
}

interface ButtonProps extends CommonProps {
  to?: never;
  href?: never;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
}

type Props = LinkProps | AnchorProps | ButtonProps;

const base =
  'group relative inline-flex shrink-0 items-center justify-center gap-3 overflow-hidden whitespace-nowrap font-sans font-medium uppercase tracking-[0.16em] transition-all duration-500 ease-premium disabled:cursor-not-allowed disabled:opacity-50';

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2.5 text-[0.68rem]',
  md: 'px-7 py-3.5 text-[0.72rem]',
  lg: 'px-9 py-4 text-[0.76rem]',
};

const variants: Record<Variant, string> = {
  primary:
    'bg-gold text-ink hover:bg-gold-soft hover:shadow-gold border border-gold hover:border-gold-soft',
  outline:
    'border border-white/25 text-offwhite hover:border-gold hover:text-gold hover:shadow-[0_10px_40px_-18px_rgba(201,154,74,0.6)]',
  ghost: 'border border-transparent text-offwhite hover:text-gold',
  light: 'bg-offwhite text-ink border border-offwhite hover:bg-gold hover:border-gold',
};

export function Button(props: Props) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    withArrow = false,
    magnetic = true,
    fullWidth = false,
  } = props;

  const classes = [
    base,
    sizes[size],
    variants[variant],
    fullWidth ? 'w-full' : '',
    'hover:-translate-y-0.5',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {withArrow && (
        <ArrowRight
          className="relative z-10 h-4 w-4 transition-transform duration-500 ease-premium group-hover:translate-x-1.5"
          aria-hidden="true"
        />
      )}
      {/* Soft sheen that sweeps across on hover. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-[900ms] ease-premium group-hover:translate-x-full"
      />
    </>
  );

  let element: ReactNode;

  if ('to' in props && props.to) {
    element = (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {inner}
      </Link>
    );
  } else if ('href' in props && props.href) {
    element = (
      <a
        href={props.href}
        onClick={props.onClick}
        className={classes}
        target={props.href.startsWith('http') ? '_blank' : undefined}
        rel={props.href.startsWith('http') ? 'noreferrer noopener' : undefined}
      >
        {inner}
      </a>
    );
  } else {
    const { type = 'button', onClick, disabled } = props as ButtonProps;
    element = (
      <button type={type} onClick={onClick} disabled={disabled} className={classes}>
        {inner}
      </button>
    );
  }

  if (!magnetic) return <>{element}</>;
  return <Magnetic className={fullWidth ? 'w-full [&>*]:w-full' : ''}>{element}</Magnetic>;
}

interface TextLinkProps {
  to?: string;
  href?: string;
  children: ReactNode;
  className?: string;
}

/** Understated inline call to action with a sliding arrow. */
export function ArrowLink({ to, href, children, className = '' }: TextLinkProps) {
  const classes = `group/link inline-flex items-center gap-2 font-sans text-[0.72rem] uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:text-gold-soft ${className}`;
  const inner = (
    <>
      <span className="link-underline">{children}</span>
      <ArrowRight
        className="h-3.5 w-3.5 transition-transform duration-500 ease-premium group-hover/link:translate-x-1.5"
        aria-hidden="true"
      />
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link to={to ?? '/'} className={classes}>
      {inner}
    </Link>
  );
}
