import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { primaryNav, site } from '@/data/site';
import { practiceAreas } from '@/data/practiceAreas';
import { premiumEase } from '@/animations/variants';
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll';
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery';
import { Button } from './Button';
import { Logo } from './Logo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const reduceMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Any navigation closes the mobile menu. */
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:bg-gold focus:px-4 focus:py-2 focus:text-[0.7rem] focus:uppercase focus:tracking-[0.2em] focus:text-ink"
      >
        Skip to content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-500 ease-premium ${
          scrolled || menuOpen
            ? 'border-b border-white/10 bg-ink/80 backdrop-blur-xl shadow-[0_10px_40px_-24px_rgba(0,0,0,0.9)]'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="container flex items-center justify-between gap-6 py-4 lg:py-5">
          <Logo />

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-x-[1.15rem] 2xl:gap-x-7">
              {primaryNav.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `link-underline whitespace-nowrap font-sans text-[0.65rem] uppercase tracking-[0.12em] transition-colors duration-300 2xl:text-[0.7rem] 2xl:tracking-[0.18em] ${
                        isActive ? 'text-gold' : 'text-offwhite/75 hover:text-offwhite'
                      }`
                    }
                  >
                    {({ isActive }) => <span data-active={isActive}>{item.label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="hidden items-center gap-2 font-sans text-[0.72rem] tracking-[0.12em] text-offwhite/70 transition-colors duration-300 hover:text-gold lg:flex xl:hidden 2xl:flex"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {site.phone}
            </a>

            <div className="hidden xl:block">
              <Button to="/contact" size="sm" withArrow>
                Free Consultation
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              className="flex h-11 w-11 items-center justify-center border border-white/15 text-offwhite transition-colors duration-300 hover:border-gold hover:text-gold xl:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Reading progress — a single gold hairline under the bar. */}
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-gradient-to-r from-gold via-gold-soft to-gold"
          style={{ scaleX: reduceMotion ? 0 : progress, opacity: scrolled ? 1 : 0 }}
        />
      </header>

      <AnimatePresence>{menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}</AnimatePresence>
    </>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      id="mobile-menu"
      className="fixed inset-0 z-[85] flex flex-col bg-ink/97 pt-24 backdrop-blur-2xl xl:hidden"
      initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
      animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
      exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.55, ease: premiumEase }}
    >
      <div className="container flex-1 overflow-y-auto pb-12">
        <nav aria-label="Mobile">
          <ul className="flex flex-col">
            {primaryNav.map((item, index) => (
              <motion.li
                key={item.to}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 + index * 0.05, duration: 0.5, ease: premiumEase }}
                className="border-b border-white/8"
              >
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 font-serif text-[1.6rem] transition-colors duration-300 ${
                      isActive ? 'text-gold' : 'text-offwhite'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-sans text-[0.6rem] tracking-[0.3em] text-mutedgray">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </NavLink>
              </motion.li>
            ))}
          </ul>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.55, ease: premiumEase }}
          className="mt-9"
        >
          <p className="eyebrow mb-4">Practice Areas</p>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-3">
            {practiceAreas.map((area) => (
              <li key={area.slug}>
                <Link
                  to={`/practice-areas/${area.slug}`}
                  onClick={onClose}
                  className="font-sans text-[0.8rem] text-offwhite/65 transition-colors duration-300 hover:text-gold"
                >
                  {area.title}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-9 space-y-4">
            <Button to="/contact" fullWidth withArrow magnetic={false} onClick={onClose}>
              Free Consultation
            </Button>
            <a
              href={site.phoneHref}
              className="flex items-center justify-center gap-2 border border-white/15 py-3.5 font-sans text-[0.72rem] uppercase tracking-[0.18em] text-offwhite/80 transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {site.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
