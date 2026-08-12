export const site = {
  name: 'Lexford Law Associates',
  shortName: 'Lexford',
  wordmark: 'LEXFORD',
  wordmarkSuffix: 'LAW ASSOCIATES',
  tagline: 'Strategic Counsel. Trusted Advocates.',
  description:
    'Lexford Law Associates is an international practice delivering strategic counsel and courtroom advocacy across criminal, family, corporate, injury, property, immigration, employment and civil matters.',
  url: 'https://www.lexfordlaw.com',
  founded: 2010,
  phone: '+1 (212) 555-0198',
  phoneHref: 'tel:+12125550198',
  emergencyLine: '+1 (212) 555-0110',
  email: 'counsel@lexfordlaw.com',
  emailHref: 'mailto:counsel@lexfordlaw.com',
  address: {
    line1: 'Lexford Chambers, 48th Floor',
    line2: '1180 Avenue of the Americas',
    city: 'New York',
    region: 'NY 10036',
    country: 'United States',
  },
  hours: [
    { day: 'Monday – Thursday', time: '08:30 – 19:00' },
    { day: 'Friday', time: '08:30 – 17:30' },
    { day: 'Saturday', time: 'By appointment' },
    { day: 'Emergency line', time: 'Open 24 / 7' },
  ],
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com', icon: 'linkedin' as const },
    { label: 'X', href: 'https://x.com', icon: 'twitter' as const },
    { label: 'Facebook', href: 'https://www.facebook.com', icon: 'facebook' as const },
    { label: 'Instagram', href: 'https://www.instagram.com', icon: 'instagram' as const },
  ],
} as const;

export const primaryNav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Practice Areas', to: '/practice-areas' },
  { label: 'Attorneys', to: '/attorneys' },
  { label: 'Case Results', to: '/case-results' },
  { label: 'Testimonials', to: '/testimonials' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
] as const;

export const heroStats = [
  { value: 15, suffix: '+', label: 'Years of Experience' },
  { value: 2500, suffix: '+', label: 'Cases Won' },
  { value: 98, suffix: '%', label: 'Success Rate' },
  { value: 24, suffix: '/7', label: 'Client Support', literal: '24/7' },
] as const;

export const differentiators = [
  {
    title: 'Client-Focused Approach',
    body: 'Every engagement begins with listening. We map the commercial and personal stakes before a single document is drafted.',
  },
  {
    title: 'Experienced Attorneys',
    body: 'Partners average eighteen years at the bar, with trial, arbitration and cross-border transactional experience.',
  },
  {
    title: 'Clear Communication',
    body: 'Plain-language updates, defined response windows and a named point of contact for the life of your matter.',
  },
  {
    title: 'Proven Results',
    body: 'A record built on favourable judgments, negotiated settlements and quietly resolved disputes that never reached filing.',
  },
] as const;
