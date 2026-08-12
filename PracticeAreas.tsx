import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/PageHero';
import { CTASection } from '@/components/CTASection';
import { PracticeAreasSection } from '@/sections/PracticeAreasSection';
import { FaqSection } from '@/sections/FaqSection';
import { generalFaqs } from '@/data/faqs';
import { practiceAreas } from '@/data/practiceAreas';
import { site } from '@/data/site';

export default function PracticeAreasPage() {
  return (
    <>
      <Seo
        title="Practice Areas"
        description="Criminal defence, family, corporate, personal injury, real estate, immigration, employment and civil litigation — eight practice groups led personally by partners."
        image="lawBook"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Practice Areas',
          itemListElement: practiceAreas.map((area, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: area.title,
            url: `${site.url}/practice-areas/${area.slug}`,
          })),
        }}
      />

      <PageHero
        eyebrow="Practice Areas"
        title="Comprehensive Legal Solutions"
        intro="Eight practice groups covering the matters that most often decide a person’s liberty, a family’s stability or a company’s value. Each is led by a partner who takes instructions directly."
        photo="lawBook"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Practice Areas' }]}
      />

      <PracticeAreasSection
        showAction={false}
        eyebrow="Eight Practice Groups"
        title="Choose the Area Closest to Your Matter"
        intro="Each page sets out what the group handles, how it works, the attorneys who lead it and the questions clients ask most often."
      />

      <FaqSection
        items={generalFaqs}
        eyebrow="Before You Instruct"
        title="Questions We Are Asked Most Often"
      />

      <CTASection photo="meetingRoomInterior" />
    </>
  );
}
