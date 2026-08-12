import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { ContactForm } from '@/components/ContactForm';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { FaqSection } from '@/sections/FaqSection';
import { generalFaqs } from '@/data/faqs';
import { site } from '@/data/site';
import { BackdropImage } from '@/components/SmartImage';

const mapsQuery = encodeURIComponent(
  `${site.address.line2}, ${site.address.city}, ${site.address.region}`,
);

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact & Free Consultation"
        description={`Speak to a partner at ${site.name}. Free 45-minute consultation, 24-hour emergency line, offices in ${site.address.city}.`}
        image="meetingRoomInterior"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: `Contact ${site.name}`,
          url: `${site.url}/contact`,
        }}
      />

      <section className="relative overflow-hidden pt-32 lg:pt-40">
        <BackdropImage photo="meetingRoomInterior" priority overlayClassName="bg-ink/92" />
        <div
          aria-hidden="true"
          className="absolute -left-32 top-10 -z-10 h-[24rem] w-[24rem] rounded-full bg-gold/8 blur-[130px]"
        />

        <div className="container pb-[clamp(4rem,8vw,7rem)]">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal kind="fade">
                <p className="eyebrow flex items-center gap-3">
                  <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                  Free Consultation
                </p>
              </Reveal>

              <Reveal kind="up" delay={0.06}>
                <h1 className="mt-6 text-display-lg">Let’s Discuss Your Case</h1>
              </Reveal>

              <Reveal kind="up" delay={0.12}>
                <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-white/65">
                  Tell us what has happened and what you need to achieve. A partner reviews every enquiry
                  personally and replies within one business day — sooner where the matter is urgent.
                </p>
              </Reveal>

              <StaggerGroup as="ul" className="mt-11 space-y-7" gap={0.08}>
                <ContactLine icon={Phone} label="Telephone">
                  <a href={site.phoneHref} className="link-underline text-[1.05rem] text-offwhite">
                    {site.phone}
                  </a>
                  <p className="mt-1.5 text-[0.85rem] text-white/45">
                    Emergency line, open 24/7 — {site.emergencyLine}
                  </p>
                </ContactLine>

                <ContactLine icon={Mail} label="Email">
                  <a href={site.emailHref} className="link-underline text-[1.05rem] text-offwhite">
                    {site.email}
                  </a>
                  <p className="mt-1.5 text-[0.85rem] text-white/45">Replies within one business day</p>
                </ContactLine>

                <ContactLine icon={MapPin} label="Office">
                  <address className="not-italic text-[1.02rem] leading-relaxed text-offwhite">
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                    <br />
                    {site.address.city}, {site.address.region}
                  </address>
                </ContactLine>

                <ContactLine icon={Clock} label="Opening Hours">
                  <ul className="space-y-1.5">
                    {site.hours.map((entry) => (
                      <li key={entry.day} className="flex justify-between gap-6 text-[0.95rem] text-white/60">
                        <span>{entry.day}</span>
                        <span className="text-offwhite/80">{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </ContactLine>
              </StaggerGroup>
            </div>

            <Reveal kind="left" delay={0.1} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-ink-800" aria-labelledby="map-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Find Us"
            title={<span id="map-heading">Lexford Chambers, Midtown Manhattan</span>}
            intro="Four minutes from Bryant Park, with parking and step-free access. Meeting rooms are available outside office hours by arrangement."
          />

          <Reveal kind="fade" delay={0.1} className="mt-12">
            <div className="relative overflow-hidden border border-white/10 bg-ink-700">
              <MapGraphic />
              <div className="glass-panel absolute bottom-5 left-5 right-5 p-5 sm:right-auto sm:max-w-xs">
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-gold">Head Office</p>
                <address className="mt-3 not-italic text-[0.95rem] leading-relaxed text-offwhite">
                  {site.address.line1}
                  <br />
                  {site.address.line2}
                  <br />
                  {site.address.city}, {site.address.region}
                </address>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link-underline mt-4 inline-block font-sans text-[0.68rem] uppercase tracking-[0.18em] text-gold"
                >
                  Open in Maps
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={generalFaqs} eyebrow="Before You Call" title="What to Expect From the First Conversation" />
    </>
  );
}

function ContactLine({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Phone;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="li" kind="up" inStagger className="flex gap-5">
      <span className="mt-1 flex h-11 w-11 shrink-0 items-center justify-center border border-gold/35 text-gold">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">{label}</p>
        <div className="mt-2">{children}</div>
      </div>
    </Reveal>
  );
}

/**
 * Hand-drawn dark map panel. A styled graphic rather than a third-party embed —
 * it loads instantly, matches the palette and needs no consent banner.
 */
function MapGraphic() {
  return (
    <svg
      viewBox="0 0 1200 520"
      className="h-[22rem] w-full sm:h-[26rem] lg:h-[30rem]"
      role="img"
      aria-label={`Stylised map showing the ${site.name} office near Bryant Park, Midtown Manhattan`}
    >
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M40 0H0V40" fill="none" stroke="rgba(255,255,255,0.045)" strokeWidth="1" />
        </pattern>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(201,154,74,0.35)" />
          <stop offset="100%" stopColor="rgba(201,154,74,0)" />
        </radialGradient>
      </defs>

      <rect width="1200" height="520" fill="#0d0e10" />
      <rect width="1200" height="520" fill="url(#grid)" />

      {/* Avenues and streets */}
      <g stroke="rgba(255,255,255,0.10)" strokeWidth="8" strokeLinecap="square">
        <path d="M180 0V520" />
        <path d="M470 0V520" />
        <path d="M760 0V520" />
        <path d="M1040 0V520" />
      </g>
      <g stroke="rgba(255,255,255,0.07)" strokeWidth="5">
        <path d="M0 120H1200" />
        <path d="M0 250H1200" />
        <path d="M0 380H1200" />
      </g>
      <path d="M0 470 L1200 300" stroke="rgba(201,154,74,0.22)" strokeWidth="6" fill="none" />

      {/* Park block */}
      <rect x="520" y="150" width="190" height="120" fill="rgba(201,154,74,0.07)" stroke="rgba(201,154,74,0.25)" />
      <text x="615" y="215" textAnchor="middle" fill="rgba(245,243,238,0.35)" fontSize="15" letterSpacing="4" fontFamily="Inter, sans-serif">
        BRYANT PARK
      </text>

      {/* Office marker */}
      <circle cx="800" cy="250" r="110" fill="url(#glow)" />
      <circle cx="800" cy="250" r="34" fill="none" stroke="rgba(201,154,74,0.45)" />
      <circle cx="800" cy="250" r="9" fill="#C99A4A" />
      <path d="M800 190v-34" stroke="rgba(201,154,74,0.5)" strokeWidth="1.5" />
      <text x="800" y="146" textAnchor="middle" fill="#E0B866" fontSize="13" letterSpacing="5" fontFamily="Inter, sans-serif">
        LEXFORD CHAMBERS
      </text>
    </svg>
  );
}
