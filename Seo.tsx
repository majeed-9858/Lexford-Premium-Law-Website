import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { site } from '@/data/site';
import { photoUrl } from '@/data/images';
import type { PhotoKey } from '@/data/images';
import { photos } from '@/data/images';

interface SeoProps {
  title: string;
  description: string;
  image?: PhotoKey;
  /** Overrides the derived canonical, e.g. for paginated views. */
  canonicalPath?: string;
  type?: 'website' | 'article';
  /** Structured data injected as application/ld+json. */
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Per-page document head management: title, description, Open Graph, canonical
 * and structured data. Kept dependency-free — the whole surface is four tags.
 */
export function Seo({ title, description, image = 'heroTeam', canonicalPath, type = 'website', jsonLd }: SeoProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`;
    const url = `${site.url}${canonicalPath ?? pathname}`;
    const imageUrl = photoUrl(photos[image].id, 1200, 630);

    document.title = fullTitle;
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', url);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', imageUrl);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', site.name);
    upsertMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', fullTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', imageUrl);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, image, canonicalPath, pathname, type]);

  /* Serialised so an inline object literal does not re-run this on every render. */
  const structuredData = jsonLd ? JSON.stringify(jsonLd) : null;

  useEffect(() => {
    if (!structuredData) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = structuredData;
    script.dataset.seo = 'page';
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [structuredData]);

  return null;
}

/** Organisation-level structured data, mounted once from the layout. */
export const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: site.address.line2,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  areaServed: 'Worldwide',
  knowsAbout: [
    'Criminal Defense',
    'Family Law',
    'Corporate Law',
    'Personal Injury',
    'Real Estate Law',
    'Immigration Law',
    'Employment Law',
    'Civil Litigation',
  ],
};
