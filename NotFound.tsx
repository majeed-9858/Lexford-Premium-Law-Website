import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Button } from '@/components/Button';
import { Reveal } from '@/components/Reveal';
import { BackdropImage } from '@/components/SmartImage';
import { primaryNav } from '@/data/site';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found"
        description="The page you were looking for is not here. Use the navigation below to find your way back."
        image="courthouseColumns"
      />

      <section className="relative flex min-h-[88vh] items-center overflow-hidden pt-28">
        <BackdropImage photo="courthouseColumns" priority overlayClassName="bg-ink/90" />

        <div className="container">
          <div className="max-w-2xl">
            <Reveal kind="fade">
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                Error 404
              </p>
            </Reveal>

            <Reveal kind="up" delay={0.06}>
              <h1 className="mt-6 text-display-lg">This page has been struck from the record.</h1>
            </Reveal>

            <Reveal kind="up" delay={0.12}>
              <p className="mt-6 text-[1.05rem] leading-relaxed text-white/60">
                The address you followed does not exist, or the page has moved. Everything else is exactly where you
                left it.
              </p>
            </Reveal>

            <Reveal kind="up" delay={0.18}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button to="/" withArrow>
                  Return Home
                </Button>
                <Button to="/contact" variant="outline">
                  Contact the Firm
                </Button>
              </div>
            </Reveal>

            <Reveal kind="fade" delay={0.24}>
              <nav aria-label="Site sections" className="mt-14 border-t border-white/10 pt-8">
                <ul className="flex flex-wrap gap-x-7 gap-y-3">
                  {primaryNav.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="link-underline font-sans text-[0.72rem] uppercase tracking-[0.18em] text-white/50 transition-colors hover:text-gold"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
