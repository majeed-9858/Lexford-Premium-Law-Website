import type { PhotoKey } from './images';

export type BlogCategory =
  | 'Legal Insights'
  | 'Corporate Law'
  | 'Family Law'
  | 'Criminal Defense'
  | 'Personal Injury'
  | 'News';

export const blogCategories: BlogCategory[] = [
  'Legal Insights',
  'Corporate Law',
  'Family Law',
  'Criminal Defense',
  'Personal Injury',
  'News',
];

export interface BlogSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  quote?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  date: string;
  displayDate: string;
  readingTime: number;
  author: string;
  excerpt: string;
  image: PhotoKey;
  featured?: boolean;
  body: BlogSection[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-to-do-in-the-first-48-hours',
    title: 'The First 48 Hours: What to Do When You Are Under Investigation',
    category: 'Criminal Defense',
    date: '2025-06-18',
    displayDate: '18 June 2025',
    readingTime: 7,
    author: 'marcus-ellery',
    excerpt:
      'Most avoidable damage in a criminal matter happens before a lawyer is instructed. Here is what the first two days should look like.',
    image: 'detention',
    featured: true,
    body: [
      {
        paragraphs: [
          'By the time most people call a defence lawyer, several decisions have already been made — usually badly, and usually with the best of intentions. A voluntary interview has been attended without representation. A device has been handed over. A colleague has been telephoned to "check what they said".',
          'None of those steps is irreversible on its own. Together, they narrow the ground a defence can later stand on. What follows is the sequence we recommend, in the order it matters.',
        ],
      },
      {
        heading: 'Say nothing that is not required of you',
        paragraphs: [
          'There is no informal conversation with an investigator. There is only evidence gathered at a moment when you did not know what the case against you was.',
          'The correct response to a request for an account is that you will provide one through counsel. That is not obstruction, and it is not an admission of anything. It is the ordinary operation of a right that exists precisely because early accounts given without disclosure are so frequently wrong on detail.',
        ],
      },
      {
        heading: 'Preserve everything, alter nothing',
        paragraphs: [
          'Deleting a message you consider irrelevant will, in due course, be described to a jury as deletion. Preservation is both the safest and the most useful course.',
        ],
        list: [
          'Do not delete messages, emails, photographs or call logs, however innocuous.',
          'Do not reformat, factory-reset or "tidy" any device.',
          'Record the location of anything that corroborates your account: receipts, tickets, access logs, calendars.',
          'Write your own timeline while recollection is fresh, and mark it as prepared for your lawyer.',
        ],
      },
      {
        heading: 'Instruct counsel before the interview, not after',
        paragraphs: [
          'Pre-charge is the stage at which cases are most often resolved. Written representations made before a charging decision, supported by material the investigator does not yet have, resolve more matters than any courtroom argument.',
          'Once a charge is laid the institutional cost of reversing it rises considerably. The window is real, and it is short.',
        ],
        quote:
          'The cases that end quietly are almost always the ones where a lawyer was involved before anyone had committed to a version of events.',
      },
      {
        heading: 'Plan for the parts that are not legal',
        paragraphs: [
          'Employers, regulators, banks and insurers each have their own notification requirements, and several run to shorter deadlines than the criminal process. Handling them out of sequence can create obligations that would not otherwise have arisen.',
          'We map those obligations at the first meeting, because a defence that succeeds while a professional licence lapses is not a satisfactory outcome.',
        ],
      },
    ],
  },
  {
    slug: 'shareholder-agreements-that-hold',
    title: 'Shareholder Agreements That Hold Up When Everything Goes Wrong',
    category: 'Corporate Law',
    date: '2025-05-27',
    displayDate: '27 May 2025',
    readingTime: 6,
    author: 'helena-marchetti',
    excerpt:
      'Founder agreements are written during optimism and tested during breakdown. Four clauses decide whether yours survives.',
    image: 'teamMeeting',
    body: [
      {
        paragraphs: [
          'Every shareholder agreement we litigate was drafted by people who were, at the time, getting along. That is the difficulty: the document is written in a mood that has no bearing on the circumstances in which it will be read.',
          'Four provisions account for most of the disputes that reach us.',
        ],
      },
      {
        heading: '1. Deadlock, and what actually breaks it',
        paragraphs: [
          'A deadlock clause that requires the parties to "negotiate in good faith" resolves nothing. Escalation must terminate in a mechanism that operates without agreement — a chairman’s casting vote, an expert determination, or a compulsory buy-out at a defined valuation.',
        ],
      },
      {
        heading: '2. Valuation defined in advance',
        paragraphs: [
          'A buy-out is only as good as its valuation basis. Fair value, market value and net asset value can differ by an order of magnitude in a company with concentrated customer relationships.',
          'Name the basis, name the class of valuer, and state whether a minority discount applies. Those three sentences prevent most exit litigation.',
        ],
      },
      {
        heading: '3. Reserved matters proportionate to the stake',
        paragraphs: [
          'Investor consent rights are appropriate for issuing shares or changing the business. Extended to ordinary operating decisions, they hand a minority holder an effective veto over management, and turn every routine choice into a negotiation.',
        ],
        list: [
          'Set financial thresholds in figures, and index them.',
          'Distinguish consent from consultation, expressly.',
          'Provide a deemed-consent period so silence cannot become obstruction.',
        ],
      },
      {
        heading: '4. Leaver provisions that survive scrutiny',
        paragraphs: [
          'Good and bad leaver definitions decide who keeps equity when a founder departs. Where the definition is vague, the departure becomes a dispute about character rather than a mechanical application of terms.',
          'Define the triggering events exhaustively and attach the price consequence to each. It is an uncomfortable conversation to have at incorporation and a considerably more expensive one to have later.',
        ],
      },
    ],
  },
  {
    slug: 'children-arrangements-that-work',
    title: 'Children’s Arrangements That Work in Practice, Not Just on Paper',
    category: 'Family Law',
    date: '2025-05-09',
    displayDate: '9 May 2025',
    readingTime: 5,
    author: 'adaora-benson',
    excerpt:
      'The arrangement that looks fairest is often the one that fails first. What courts, and children, respond to is workability.',
    image: 'consultation',
    body: [
      {
        paragraphs: [
          'Parents frequently arrive with a proposal built around equality: an equal division of nights, holidays and handovers. It is understandable, and it is frequently the arrangement that collapses soonest.',
          'What sustains an arrangement is not symmetry. It is whether it can be operated on an ordinary Tuesday by two people who are no longer coordinating their lives.',
        ],
      },
      {
        heading: 'Start from the week, not the principle',
        paragraphs: [
          'Map the school run, the working hours, the clubs and the journey times before discussing proportions. A schedule that requires a forty-minute cross-town handover at six o’clock will fail regardless of how fair it appeared in negotiation.',
        ],
      },
      {
        heading: 'Write down the exceptions',
        list: [
          'Illness, and who collects.',
          'Holiday dates, and the deadline for proposing them.',
          'Travel abroad, consent and documents.',
          'How the schedule is varied, and how much notice is required.',
        ],
        paragraphs: [
          'Most post-order disputes concern the exceptions rather than the ordinary weeks. An arrangement that addresses them removes the ambiguity that arguments grow in.',
        ],
      },
      {
        heading: 'Keep the child out of the mechanism',
        paragraphs: [
          'Arrangements requiring a child to carry messages, choose between parents or manage logistics place a burden on them that no order should. Communication between parents belongs in a shared calendar or a written channel, not in a school bag.',
        ],
        quote:
          'The proposals that succeed are the ones a court can picture working on an ordinary week in November.',
      },
    ],
  },
  {
    slug: 'insurer-tactics-in-injury-claims',
    title: 'Five Insurer Tactics in Injury Claims, and How to Answer Them',
    category: 'Personal Injury',
    date: '2025-04-22',
    displayDate: '22 April 2025',
    readingTime: 6,
    author: 'daniel-osei',
    excerpt:
      'Early offers, panel experts and requests for a recorded statement are not administrative steps. They are strategy.',
    image: 'doctorPatient',
    body: [
      {
        paragraphs: [
          'Insurers are not adversaries in a moral sense; they are commercial parties managing exposure. The tactics below are rational from that position, and each has a straightforward answer.',
        ],
      },
      {
        heading: 'The early offer',
        paragraphs: [
          'An offer arriving before your treatment concludes is an offer made without knowing what your injury will cost. It is almost always below the value of the claim, and accepting it is final.',
          'The answer is to keep the claim open until prognosis is stable, and to fund treatment in the meantime through interim payments.',
        ],
      },
      {
        heading: 'The recorded statement',
        paragraphs: [
          'A statement taken over the telephone in the weeks after an accident becomes a fixed account, given at a time when you may be medicated, exhausted, and unaware of what is in dispute. Provide your account through your solicitor instead.',
        ],
      },
      {
        heading: 'The panel expert',
        paragraphs: [
          'An expert instructed and paid by the insurer will produce a report within professional standards, and within a frame of reference set by the party paying. Independent instruction is the answer, and the cost of it is recoverable in a successful claim.',
        ],
      },
      {
        heading: 'Delay as leverage',
        list: [
          'Requests for records already provided.',
          'Liability decisions repeatedly deferred.',
          'Correspondence answered at the limit of every deadline.',
        ],
        paragraphs: [
          'Delay works because claimants have bills. Interim payment applications and early issue of proceedings remove the advantage, which is why we prepare for both from the start.',
        ],
      },
      {
        heading: 'Surveillance and social media',
        paragraphs: [
          'Surveillance evidence is common in higher-value claims, and it is rarely dramatic. It is usually a single afternoon in which someone appears more capable than their medical evidence suggests.',
          'The answer is accuracy: describe your worst days and your better ones. A claim documented honestly is unaffected by a camera.',
        ],
      },
    ],
  },
  {
    slug: 'reading-a-commercial-lease',
    title: 'Reading a Commercial Lease: The Clauses That Cost Money Later',
    category: 'Legal Insights',
    date: '2025-04-03',
    displayDate: '3 April 2025',
    readingTime: 6,
    author: 'james-whitlock',
    excerpt:
      'Rent is the number tenants negotiate. Service charge, dilapidations and alienation are the numbers that decide the real cost.',
    image: 'propertyDocuments',
    body: [
      {
        paragraphs: [
          'A lease negotiation tends to concentrate on rent and term, because those are the figures that appear in a board paper. The provisions that determine total occupancy cost sit further back in the document and attract far less attention.',
        ],
      },
      {
        heading: 'Service charge, and what it can be spent on',
        paragraphs: [
          'An uncapped service charge with a broad sweeper clause allows a landlord to allocate costs a tenant never anticipated, including improvements to parts of a building they do not occupy.',
          'Negotiate a cap, exclude capital improvement, and require the certified account to be produced within a fixed period.',
        ],
      },
      {
        heading: 'Repair and the standard it imports',
        paragraphs: [
          'A full repairing obligation on an older building can require a tenant to return it in better condition than it was received. A schedule of condition, agreed and annexed at grant, is the single most effective protection available, and it costs very little.',
        ],
      },
      {
        heading: 'Alienation',
        list: [
          'Can you assign, and on what conditions?',
          'Is underletting permitted at market rent only?',
          'Will an authorised guarantee agreement be required as a matter of course?',
          'Is group sharing permitted without consent?',
        ],
        paragraphs: [
          'A lease that cannot be assigned is a liability for its full term, whatever the business does. For a growing company that is the clause most likely to matter.',
        ],
      },
      {
        heading: 'Break clauses and their conditions',
        paragraphs: [
          'Conditional break rights fail on technicalities with striking regularity: rent paid a day late, vacant possession not fully given, a payment apportioned incorrectly.',
          'Keep conditions to the payment of principal rent and nothing else. Where a landlord insists on more, diarise every requirement from the day the lease is signed.',
        ],
      },
    ],
  },
  {
    slug: 'lexford-opens-singapore-desk',
    title: 'Lexford Opens a Cross-Border Disputes Desk',
    category: 'News',
    date: '2025-03-14',
    displayDate: '14 March 2025',
    readingTime: 3,
    author: 'sofia-alvarez',
    excerpt:
      'A dedicated desk for enforcement and arbitration work, responding to a threefold rise in cross-border instructions.',
    image: 'skyscraper',
    body: [
      {
        paragraphs: [
          'Lexford Law Associates has established a dedicated cross-border disputes desk, consolidating the firm’s arbitration, enforcement and asset-tracing capability under a single team.',
          'The desk responds to a sustained rise in instructions where a judgment or award obtained in one jurisdiction must be realised in another — the stage at which a substantial number of successful claimants discover that winning and recovering are separate exercises.',
        ],
      },
      {
        heading: 'What the desk handles',
        list: [
          'Institutional and ad hoc arbitration across the principal rule sets.',
          'Recognition and enforcement of foreign judgments and awards.',
          'Asset tracing and pre-judgment preservation.',
          'Coordinated multi-jurisdiction injunctive relief.',
        ],
      },
      {
        paragraphs: [
          'The team is led by Sofia Alvarez, whose quarterly note on cross-border enforcement is circulated to in-house counsel across four continents.',
          'Existing clients will see no change to their contact arrangements. New enquiries can be directed to the firm’s main line or through the consultation form.',
        ],
      },
    ],
  },
  {
    slug: 'when-not-to-litigate',
    title: 'When Not to Litigate: A Commercial Test in Four Questions',
    category: 'Legal Insights',
    date: '2025-02-20',
    displayDate: '20 February 2025',
    readingTime: 5,
    author: 'marcus-ellery',
    excerpt:
      'The most valuable advice a litigator gives is often that a claim should not be brought. Here is the test we apply.',
    image: 'gavelDesk',
    body: [
      {
        paragraphs: [
          'Litigation is a commercial decision taken under uncertainty. It should be assessed the way any other capital allocation is assessed, and the assessment should happen before proceedings are issued rather than after disclosure.',
        ],
      },
      {
        heading: '1. What is the realistic recovery, net?',
        paragraphs: [
          'Not the pleaded figure. The likely award, discounted for the prospects of success, less irrecoverable costs and the value of management time consumed. That number is often half of what the claim form says.',
        ],
      },
      {
        heading: '2. Can the defendant pay?',
        paragraphs: [
          'A judgment against an entity with no assets is an expensive document. Asset investigation belongs at the start of a case, not at enforcement.',
        ],
      },
      {
        heading: '3. What does the process cost beyond fees?',
        list: [
          'Disclosure obligations across the business.',
          'Witnesses removed from operational roles for extended periods.',
          'Documents entering the public record.',
          'Relationships with counterparties, lenders and insurers.',
        ],
      },
      {
        heading: '4. What does resolution look like?',
        paragraphs: [
          'A claim brought without a defined settlement objective tends to expand until it exhausts its budget. Define the acceptable outcome at the outset, and revisit it at each stage.',
          'Where those four questions produce an unfavourable answer, our advice is not to issue. That advice costs us fees, and it is the reason a considerable share of our work arrives by referral.',
        ],
        quote:
          'The best result in a commercial dispute is frequently the one that never appears in a law report.',
      },
    ],
  },
  {
    slug: 'sponsor-licence-compliance',
    title: 'Sponsor Licence Compliance: What an Audit Actually Examines',
    category: 'Legal Insights',
    date: '2025-01-30',
    displayDate: '30 January 2025',
    readingTime: 5,
    author: 'adaora-benson',
    excerpt:
      'Licence revocation rarely follows deliberate wrongdoing. It follows record-keeping that nobody was made responsible for.',
    image: 'application',
    body: [
      {
        paragraphs: [
          'Employers tend to treat a sponsor licence as an application to be completed once. It is better understood as a continuing set of duties, tested without notice.',
          'The audits we defend rarely uncover dishonesty. They uncover an HR system that was correct on the day of the application and was never maintained afterwards.',
        ],
      },
      {
        heading: 'The four record sets examined first',
        list: [
          'Right-to-work checks, in the prescribed format and dated before employment began.',
          'Current contact details and address for every sponsored worker.',
          'Absence records, including unauthorised absence and its reporting.',
          'Evidence of genuine recruitment for the role as advertised.',
        ],
      },
      {
        heading: 'Reporting duties run to days, not months',
        paragraphs: [
          'Changes in role, salary, work location or employment status carry short reporting windows. Missing them is the most common finding in an audit report, and the easiest to avoid with a calendar and a named owner.',
        ],
      },
      {
        heading: 'Prepare before the visit, not during',
        paragraphs: [
          'A mock audit conducted internally, or with advisers, identifies gaps while they can still be remedied. Once a compliance officer is on site, the record either exists or it does not.',
          'Suspension pending investigation halts the assignment of new certificates immediately, which for a growing business is frequently a more serious operational problem than the underlying finding.',
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  const sameCategory = blogPosts.filter((p) => p.slug !== post.slug && p.category === post.category);
  const others = blogPosts.filter((p) => p.slug !== post.slug && p.category !== post.category);
  return [...sameCategory, ...others].slice(0, count);
}
