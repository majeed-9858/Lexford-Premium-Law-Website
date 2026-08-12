import type { PhotoKey } from './images';

export interface Testimonial {
  id: string;
  name: string;
  profession: string;
  rating: number;
  matter: string;
  quote: string;
  image: PhotoKey;
}

export const testimonials: Testimonial[] = [
  {
    id: 'r-castellan',
    name: 'Rowan Castellan',
    profession: 'Chief Executive, logistics group',
    rating: 5,
    matter: 'Corporate — sale of business',
    quote:
      'They ran our sale like people who had done it a hundred times, because they had. What I valued most was being told plainly when a point was not worth fighting for. Eleven weeks from heads of terms to completion.',
    image: 'clientTwo',
  },
  {
    id: 'i-vasquez',
    name: 'Imani Vasquez',
    profession: 'Architect',
    rating: 5,
    matter: 'Family — financial settlement',
    quote:
      'I expected to be handled. Instead I was listened to, and then given advice I could actually act on. The settlement came in a single day rather than the five-day hearing we had been dreading.',
    image: 'clientOne',
  },
  {
    id: 'h-lindqvist',
    name: 'Henrik Lindqvist',
    profession: 'Company director',
    rating: 5,
    matter: 'Criminal — regulatory investigation',
    quote:
      'Four years under investigation is a long time to keep your composure. Marcus never once oversold the position, and never once went quiet on me. The proceedings were discontinued in full.',
    image: 'clientFour',
  },
  {
    id: 'p-adeyemi',
    name: 'Priya Adeyemi',
    profession: 'Operations manager',
    rating: 5,
    matter: 'Personal injury — workplace claim',
    quote:
      'The insurer denied everything for eighteen months. Lexford arranged the rehabilitation I needed before the claim was anywhere near finished, which is the part that changed my recovery.',
    image: 'clientThree',
  },
  {
    id: 'j-moreau',
    name: 'Julien Moreau',
    profession: 'Property developer',
    rating: 5,
    matter: 'Real estate — site assembly',
    quote:
      'Two rights of way had killed this scheme once already. James found the route through in a fortnight, and explained the indemnity in language my lender accepted without a single follow-up call.',
    image: 'clientSeven',
  },
  {
    id: 's-okonjo',
    name: 'Sarah Okonjo',
    profession: 'General counsel, technology company',
    rating: 5,
    matter: 'Employment — restructuring',
    quote:
      'We asked for a consultation process that would survive scrutiny. We got one, along with candid advice about the two decisions that would have exposed us. Not every firm tells you that before you commit.',
    image: 'clientFive',
  },
  {
    id: 't-brennan',
    name: 'Thomas Brennan',
    profession: 'Restaurant group owner',
    rating: 5,
    matter: 'Civil litigation — commercial dispute',
    quote:
      'The first advice I received was that a small part of my claim was not worth pursuing. That cost them fees and bought my trust immediately. We recovered the rest in full.',
    image: 'clientSix',
  },
  {
    id: 'a-fitzgerald',
    name: 'Aoife Fitzgerald',
    profession: 'Consultant surgeon',
    rating: 5,
    matter: 'Immigration — settlement application',
    quote:
      'My previous application was refused on evidence I had been told was sufficient. Adaora rebuilt the file, explained exactly why the first attempt failed, and the appeal succeeded.',
    image: 'conferenceWoman',
  },
];
