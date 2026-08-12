import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { primaryNav, site } from '@/data/site';
import { practiceAreas } from '@/data/practiceAreas';
import { Reveal, StaggerGroup } from './Reveal';
import { Logo } from './Logo';
import { loadGsap } from '@/animations/gsap';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';

const socialIcons: Record<string, LucideIcon> = {
  linkedin: Linkedin,
  twitter: Twitter,
  facebook: Facebook,
  instagram: Instagram,
};

/** The six groups clients ask for most often — the rest live on the index page. */
const footerPracticeSlugs = [
  'criminal-defense',
  'family-law',
  'corporate-law',
  'personal-injury',
  'real-estate-law',
  'civil-litigation',
];

const footerPracticeAreas = footerPracticeSlugs
  .map((slug) => practiceAreas.find((area) => area.slug === slug))
  .filter((area): area is (typeof practiceAreas)[number] => Boolean(area));

const legalLinks = [
  { label: 'Privacy Policy', to: '/legal/privacy-policy' },
  { label: 'Terms of Service', to: '/legal/terms-of-service' },
  { label: 'Disclaimer', to: '/legal/disclaimer' },
];

export function Footer() {
  const linesRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  /* Gold column rules draw themselves across as the footer scrolls into view. */
  useEffect(() => {
    if (reduceMotion) return;
    const node = linesRef.current;
    if (!node) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return;

      const rules = node.querySelectorAll<HTMLElement>('[data-gold-rule]');
      const tween = gsap.fromTo(
        rules,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: node, start: 'top 88%' },
        },
      );

      cleanup = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [reduceMotion]);

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-800">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-gold/6 blur-[120px]"
      />

      <div className="container relative py-[clamp(3.5rem,7vw,6rem)]">
        <div ref={linesRef} className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-white/55">
              An international practice built on preparation, discretion and advocacy that holds up when it is
              tested. Counsel for individuals, families and enterprises since {site.founded}.
            </p>
            <div data-gold-rule className="mt-8 h-px w-full gold-rule" />
            <ul className="mt-8 flex items-center gap-3">
              {site.social.map((item) => {
                const Icon = socialIcons[item.icon];
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${site.name} on ${item.label}`}
                      className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/60 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-gold hover:text-gold"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <FooterColumn title="Navigation" className="lg:col-span-2">
            {primaryNav.map((item) => (
              <FooterLink key={item.to} to={item.to} label={item.label} />
            ))}
          </FooterColumn>

          <FooterColumn title="Practice Areas" className="lg:col-span-3">
            {footerPracticeAreas.map((area) => (
              <FooterLink key={area.slug} to={`/practice-areas/${area.slug}`} label={area.title} />
            ))}
          </FooterColumn>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <h2 className="font-sans text-[0.68rem] uppercase tracking-[0.28em] text-gold">Contact</h2>
            <div data-gold-rule className="mt-4 h-px w-full gold-rule" />
            <ul className="mt-6 space-y-5 text-[0.92rem] text-white/60">
              <li className="flex gap-3">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="flex flex-col">
                  <a href={site.phoneHref} className="link-underline w-fit transition-colors hover:text-offwhite">
                    {site.phone}
                  </a>
                  <span className="mt-1 text-[0.78rem] text-white/40">24/7 line {site.emergencyLine}</span>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={site.emailHref} className="link-underline w-fit transition-colors hover:text-offwhite">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.region}
                </address>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span className="leading-relaxed">
                  {site.hours[0].day}
                  <br />
                  {site.hours[0].time}
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.78rem] text-white/40">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-7 gap-y-2">
            {legalLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="link-underline text-[0.78rem] text-white/45 transition-colors duration-300 hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/legal/photography-credits"
                className="link-underline text-[0.78rem] text-white/45 transition-colors duration-300 hover:text-gold"
              >
                Photography Credits
              </Link>
            </li>
          </ul>
        </div>

        <p className="mt-8 max-w-4xl text-[0.72rem] leading-relaxed text-white/30">
          This website is a demonstration project. Lexford Law Associates is a fictional firm and the content,
          statistics and case results shown are illustrative rather than verified outcomes. Nothing here is legal
          advice, and no attorney–client relationship is created by using this site. Photography is licensed from
          Pexels; the people pictured are models and do not endorse the firm.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  children,
  className = '',
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className} delay={0.05}>
      <h2 className="font-sans text-[0.68rem] uppercase tracking-[0.28em] text-gold">{title}</h2>
      <div data-gold-rule className="mt-4 h-px w-full gold-rule" />
      <StaggerGroup as="ul" className="mt-6 space-y-3" gap={0.05}>
        {children}
      </StaggerGroup>
    </Reveal>
  );
}

function FooterLink({ to, label }: { to: string; label: string }) {
  return (
    <Reveal as="li" kind="up" inStagger>
      <Link
        to={to}
        className="link-underline inline-block text-[0.9rem] text-white/55 transition-colors duration-300 hover:text-offwhite"
      >
        {label}
      </Link>
    </Reveal>
  );
}
