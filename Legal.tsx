import { Navigate, useParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { Reveal } from '@/components/Reveal';
import { site } from '@/data/site';
import { photoCredits } from '@/data/images';

interface LegalDoc {
  title: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
}

const documents: Record<string, LegalDoc> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    intro:
      'How this website handles the information you provide. This is a demonstration site: the contact form does not transmit or store anything.',
    sections: [
      {
        heading: 'Information we would collect',
        body: [
          'On a live version of this website, the consultation form would collect the name, email address, telephone number, practice area, preferred contact method and description of the matter that you choose to provide.',
          'This demonstration build performs validation in the browser only. Nothing entered into the form is sent to a server, written to storage or retained in any form.',
        ],
      },
      {
        heading: 'How information would be used',
        body: [
          'Enquiry details would be used solely to assess and respond to your enquiry, to run a conflict check before any engagement, and to keep the records a law firm is professionally required to keep.',
          'Information would never be sold, and it would not be used for marketing without a separate opt-in.',
        ],
      },
      {
        heading: 'Third parties',
        body: [
          'Photography on this site is served from the Pexels content delivery network, which receives the standard request information any image host receives, including your IP address.',
          'Typefaces are served from Google Fonts. No analytics, advertising or tracking scripts run on this site.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          'Where data protection law applies, you would have rights of access, correction, deletion, restriction and objection in relation to information held about you.',
          'Requests would be directed to the firm at the contact address published on this website and answered within the statutory period.',
        ],
      },
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    intro: 'The terms on which this website is made available.',
    sections: [
      {
        heading: 'Use of this website',
        body: [
          'This website is provided for general information. You may view, download and print pages for your own use, but you may not republish the content commercially without permission.',
          'We take reasonable care over the accuracy of what is published here, but the content is general and may not be current at the moment you read it.',
        ],
      },
      {
        heading: 'No attorney–client relationship',
        body: [
          'Reading this website, sending an enquiry through it, or receiving a response to that enquiry does not create an attorney–client relationship.',
          'A relationship arises only when a written engagement letter has been signed by both you and the firm, after conflicts have been cleared.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          'The text, layout, design and code of this website belong to their author. Photography is licensed from Pexels under the Pexels licence.',
          'Trade marks and firm names appearing on this site are used for demonstration purposes only.',
        ],
      },
      {
        heading: 'Limitation of liability',
        body: [
          'To the extent permitted by law, no liability is accepted for loss arising from reliance on the content of this website.',
          'External links are provided for convenience; we are not responsible for the content of sites we do not control.',
        ],
      },
    ],
  },
  disclaimer: {
    title: 'Disclaimer',
    intro: 'Important context for everything published on this website.',
    sections: [
      {
        heading: 'This is a demonstration website',
        body: [
          `${site.name} is a fictional law firm created to demonstrate a website design. The attorneys, case results, testimonials, statistics and articles are illustrative content rather than records of real people or real matters.`,
          'Any resemblance to an existing firm, practitioner or client matter is unintended.',
        ],
      },
      {
        heading: 'Not legal advice',
        body: [
          'Nothing on this website is legal advice, and it should not be relied upon as a substitute for advice about your own circumstances from a qualified lawyer in your jurisdiction.',
          'Limitation periods are short in many areas of law. If you have a matter that concerns you, take advice promptly.',
        ],
      },
      {
        heading: 'Results and statistics',
        body: [
          'Figures such as years of experience, cases won, success rate and client ratings are demonstration values. They are not verified statistics and should not be read as a claim about any real practice.',
          'Where case results are described, they are illustrative. Past results never guarantee a similar outcome in another matter.',
        ],
      },
      {
        heading: 'Photography',
        body: [
          'All photographs are licensed from Pexels and are free for commercial use under the Pexels licence.',
          'The people shown are models. Their appearance on this site does not imply any connection with, or endorsement of, the firm depicted.',
        ],
      },
    ],
  },
  'photography-credits': {
    title: 'Photography Credits',
    intro:
      'Every photograph on this site is licensed from Pexels and free for commercial use. Credit is given here voluntarily — the licence does not require it.',
    sections: [
      {
        heading: 'Photographers',
        body: [
          photoCredits.join(' · '),
          'Images are served directly from the Pexels content delivery network at the size each layout requires, which keeps page weight down without sacrificing quality.',
        ],
      },
      {
        heading: 'Licence terms',
        body: [
          'Pexels photographs may be used free of charge for commercial and non-commercial purposes, without attribution, in both digital and printed media.',
          'They may not be sold unaltered, and identifiable people in them may not be shown in a way that implies endorsement of a product, service or organisation. Nothing on this site should be read as an endorsement by anyone pictured.',
        ],
      },
    ],
  },
};

export default function LegalPage() {
  const { slug = '' } = useParams();
  const doc = documents[slug];

  if (!doc) return <Navigate to="/" replace />;

  return (
    <>
      <Seo title={doc.title} description={doc.intro} image="lawBook" />

      <PageHero
        eyebrow="Legal"
        title={doc.title}
        intro={doc.intro}
        photo="lawBook"
        compact
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: doc.title }]}
      />

      <section className="section-padding">
        <div className="container max-w-3xl">
          <div className="article-body">
            {doc.sections.map((section) => (
              <Reveal key={section.heading} kind="up">
                <section>
                  <h2>{section.heading}</h2>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              </Reveal>
            ))}
          </div>

          <p className="mt-14 border-t border-white/10 pt-8 text-[0.78rem] text-white/35">
            Last reviewed {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}.
          </p>
        </div>
      </section>

      <CTASection photo="lawyerAtDesk" />
    </>
  );
}
