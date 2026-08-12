import type { PhotoKey } from './images';

export type PracticeIcon =
  | 'shield'
  | 'heart'
  | 'building'
  | 'stethoscope'
  | 'home'
  | 'globe'
  | 'briefcase'
  | 'scale';

export interface PracticeArea {
  slug: string;
  title: string;
  short: string;
  icon: PracticeIcon;
  image: PhotoKey;
  heroImage: PhotoKey;
  overview: string[];
  services: { title: string; body: string }[];
  advantages: string[];
  attorneys: string[];
  faqs: { question: string; answer: string }[];
}

export const practiceAreas: PracticeArea[] = [
  {
    slug: 'criminal-defense',
    title: 'Criminal Defense',
    short:
      'Immediate, discreet defence from first interview through trial — protecting liberty, reputation and livelihood.',
    icon: 'shield',
    image: 'handcuffs',
    heroImage: 'detention',
    overview: [
      'A criminal allegation moves faster than most people expect. Charging decisions, bail conditions and early disclosure often set the shape of a case long before a courtroom is involved, which is why our defence team engages from the first contact with investigators.',
      'We act in white-collar investigations, serious violence and drug matters, regulatory prosecutions and appeals. Every file is led by a partner and supported by in-house investigators and forensic consultants.',
    ],
    services: [
      { title: 'Pre-charge representation', body: 'Attendance at interviews, representations to prosecutors and early resolution before charges are laid.' },
      { title: 'Bail and pre-trial relief', body: 'Applications for release, variation of conditions and challenges to unlawful detention.' },
      { title: 'Trial advocacy', body: 'Jury and bench trials led by counsel with more than two hundred contested hearings between them.' },
      { title: 'White-collar and fraud', body: 'Financial crime, bribery, tax and market conduct investigations, including parallel regulatory exposure.' },
      { title: 'Appeals and post-conviction', body: 'Conviction and sentence appeals, fresh-evidence applications and record relief.' },
      { title: 'Digital and forensic evidence', body: 'Independent expert review of device extractions, CCTV, DNA and financial reconstructions.' },
    ],
    advantages: [
      'A partner reachable on the emergency line within the hour, day or night.',
      'In-house investigators who begin evidence preservation the day we are instructed.',
      'Media and reputation strategy handled alongside the legal defence.',
      'Fixed-fee stages so the cost of defending yourself is never a surprise.',
    ],
    attorneys: ['marcus-ellery', 'daniel-osei'],
    faqs: [
      {
        question: 'Should I speak to investigators before instructing a lawyer?',
        answer:
          'No. Ask for counsel and say nothing further. Anything said in an early conversation, however informal, becomes evidence. We can attend an interview at very short notice.',
      },
      {
        question: 'How quickly can you take on an urgent matter?',
        answer:
          'Our emergency line is staffed around the clock and a duty partner is available for arrests, searches and detention matters the same day.',
      },
      {
        question: 'Will my case become public?',
        answer:
          'Many matters resolve before charge and never reach a public list. Where publicity is unavoidable we work with reporting restrictions and a coordinated communications plan.',
      },
    ],
  },
  {
    slug: 'family-law',
    title: 'Family Law',
    short:
      'Considered guidance through separation, children arrangements and financial settlement — with dignity intact.',
    icon: 'heart',
    image: 'lawyerTalkingClients',
    heroImage: 'consultation',
    overview: [
      'Family matters are legal problems wrapped around personal ones. Our approach is to settle where settlement is right, and to litigate decisively when a client or a child needs protection.',
      'We advise on divorce and dissolution, financial remedy, children arrangements, relocation, pre- and post-nuptial agreements, and cases with assets or children in more than one jurisdiction.',
    ],
    services: [
      { title: 'Divorce and dissolution', body: 'Procedure managed end to end, with realistic timelines set out at the first meeting.' },
      { title: 'Financial settlement', body: 'Disclosure, valuation, pensions and the division of business and international assets.' },
      { title: 'Children arrangements', body: 'Living and time arrangements, specific issue and prohibited steps applications.' },
      { title: 'Nuptial agreements', body: 'Pre- and post-nuptial drafting built to withstand later scrutiny.' },
      { title: 'Mediation and collaborative law', body: 'Structured negotiation with accredited mediators, keeping matters out of court.' },
      { title: 'Protective orders', body: 'Urgent applications where there is a risk of harm, harassment or removal of a child.' },
    ],
    advantages: [
      'Same-day urgent applications where a child is at risk.',
      'A single named solicitor from first meeting to final order.',
      'Fee estimates reviewed at every stage, with settlement always priced against litigation.',
      'Cross-border experience covering competing jurisdiction and enforcement.',
    ],
    attorneys: ['adaora-benson', 'helena-marchetti'],
    faqs: [
      {
        question: 'Do we have to go to court?',
        answer:
          'Most of our family matters conclude by agreement. Court remains available, and we prepare every file as though it may be needed — that preparation is usually what makes settlement possible.',
      },
      {
        question: 'How are children’s arrangements decided?',
        answer:
          'The child’s welfare is the paramount consideration. We help you build a proposal that is workable in practice, which carries far more weight than one that only looks fair on paper.',
      },
      {
        question: 'Will a pre-nuptial agreement be upheld?',
        answer:
          'It carries significant weight where both parties had independent advice, gave full disclosure and signed well before the wedding. We draft to those standards without exception.',
      },
    ],
  },
  {
    slug: 'corporate-law',
    title: 'Corporate Law',
    short:
      'Transactional and advisory counsel for founders, boards and investors across the full corporate lifecycle.',
    icon: 'building',
    image: 'teamMeeting',
    heroImage: 'boardroom',
    overview: [
      'We act for companies at the moments that matter: raising capital, buying or selling a business, restructuring ownership and resolving disputes between shareholders.',
      'Clients range from venture-backed founders to listed groups. What they share is a preference for commercial advice that names the risk, prices it, and recommends a course of action.',
    ],
    services: [
      { title: 'Mergers and acquisitions', body: 'Buy-side and sell-side mandates from heads of terms to completion and integration.' },
      { title: 'Venture and growth capital', body: 'Seed through late-stage rounds, convertible instruments and investor negotiation.' },
      { title: 'Corporate governance', body: 'Board advisory, director duties, conflicts and regulatory disclosure.' },
      { title: 'Commercial contracts', body: 'Supply, distribution, licensing and technology agreements built for enforcement.' },
      { title: 'Shareholder disputes', body: 'Deadlock, unfair prejudice, buy-outs and exit negotiations.' },
      { title: 'Restructuring', body: 'Group reorganisation, solvent wind-down and cross-border holding structures.' },
    ],
    advantages: [
      'Deal teams that stay constant from term sheet through completion.',
      'Diligence reports written for decision-makers, not for the file.',
      'Coordinated tax, employment and IP input under one engagement.',
      'Data-room discipline that keeps transactions on their announced timetable.',
    ],
    attorneys: ['helena-marchetti', 'james-whitlock'],
    faqs: [
      {
        question: 'How long does a mid-market acquisition take?',
        answer:
          'Ten to sixteen weeks from signed heads of terms is typical where diligence is clean. Unresolved cap table, property or employment issues are what usually add time.',
      },
      {
        question: 'Can you work alongside our in-house team?',
        answer:
          'Frequently. We scope the split of work in writing at the outset so that neither side duplicates effort or leaves a gap.',
      },
      {
        question: 'Do you offer fixed fees for transactional work?',
        answer:
          'Yes, on a staged basis. Diligence, documentation and completion are quoted separately so that costs track progress.',
      },
    ],
  },
  {
    slug: 'personal-injury',
    title: 'Personal Injury',
    short:
      'Full recovery for people harmed by negligence — medical, financial and, where it counts, an admission of fault.',
    icon: 'stethoscope',
    image: 'doctorPatient',
    heroImage: 'doctorPatient',
    overview: [
      'Injury claims are rarely only about money. They are about rehabilitation funded properly, income replaced, and a family kept stable while someone recovers.',
      'We act in road traffic, workplace, public liability, clinical negligence and catastrophic injury claims, including cases requiring lifetime care costing.',
    ],
    services: [
      { title: 'Road traffic claims', body: 'Liability investigation, vehicle recovery and rehabilitation funded from an early stage.' },
      { title: 'Workplace injury', body: 'Employer and equipment liability, alongside any parallel safety investigation.' },
      { title: 'Clinical negligence', body: 'Independent expert review of treatment, causation and long-term consequence.' },
      { title: 'Catastrophic injury', body: 'Spinal, brain and amputation claims with lifetime care and accommodation costed properly.' },
      { title: 'Interim payments', body: 'Early funds released for treatment and living costs before the claim concludes.' },
      { title: 'Fatal accident claims', body: 'Dependency and bereavement claims handled with the sensitivity they require.' },
    ],
    advantages: [
      'No-win, no-fee arrangements available on most claims.',
      'Rehabilitation arranged early, funded through interim payments rather than left to the end.',
      'Independent medical experts instructed — never the insurer’s panel.',
      'Trial-ready preparation, which is precisely what improves settlement offers.',
    ],
    attorneys: ['daniel-osei', 'adaora-benson'],
    faqs: [
      {
        question: 'How long do I have to bring a claim?',
        answer:
          'Limitation periods are strict and vary by claim type and jurisdiction — commonly two to three years from injury or knowledge. Speak to us early; evidence also degrades quickly.',
      },
      {
        question: 'What does a claim cost me?',
        answer:
          'Most claims run on a conditional fee basis. If the claim does not succeed you pay no fee, and any deduction from a successful award is agreed in writing at the outset.',
      },
      {
        question: 'Will I have to go to court?',
        answer:
          'The large majority of injury claims settle. Where a hearing is required we prepare you thoroughly and counsel meets you well before the day.',
      },
    ],
  },
  {
    slug: 'real-estate-law',
    title: 'Real Estate Law',
    short:
      'Acquisition, development and dispute work across commercial and high-value residential property.',
    icon: 'home',
    image: 'keysHandover',
    heroImage: 'propertyDocuments',
    overview: [
      'Property transactions fail on detail: title defects, planning conditions, unregistered rights and a lease clause nobody read. Our practice is built to find those before exchange, not after.',
      'We advise developers, investors, lenders and private clients on acquisitions, development finance, landlord and tenant matters and contested title.',
    ],
    services: [
      { title: 'Commercial acquisition', body: 'Investment and owner-occupier purchases, portfolio transfers and site assembly.' },
      { title: 'Development and planning', body: 'Options, overage, conditional contracts and planning agreement negotiation.' },
      { title: 'Landlord and tenant', body: 'Lease drafting, renewals, dilapidations, forfeiture and possession.' },
      { title: 'Secured lending', body: 'Facility and security documentation, certificates of title and refinancing.' },
      { title: 'Title and boundary disputes', body: 'Easements, covenants, adverse possession and rights of way.' },
      { title: 'Residential high value', body: 'Prime residential purchases with trust, tax and privacy structuring.' },
    ],
    advantages: [
      'Title reviewed by the same lawyer who negotiates the contract.',
      'Search results interpreted commercially, with a clear buy or walk-away recommendation.',
      'Deal-critical dates diarised and tracked against the completion timetable.',
      'Litigation colleagues consulted on drafting, so clauses hold when tested.',
    ],
    attorneys: ['james-whitlock', 'marcus-ellery'],
    faqs: [
      {
        question: 'How long does a commercial purchase take?',
        answer:
          'Six to ten weeks is standard where title is clean and funding is in place. Leasehold titles and lender requirements are the usual causes of delay.',
      },
      {
        question: 'Do you handle overseas buyers?',
        answer:
          'Yes. We regularly act for international purchasers and coordinate source-of-funds, tax and structuring advice alongside the conveyance.',
      },
      {
        question: 'What is overage and do I need it?',
        answer:
          'Overage entitles a seller to a further payment if value is later unlocked, usually through planning consent. Whether it is right for you depends on which side of the transaction you sit and how likely consent is.',
      },
    ],
  },
  {
    slug: 'immigration-law',
    title: 'Immigration Law',
    short:
      'Work, investor, family and settlement routes — plus appeals when a decision goes the wrong way.',
    icon: 'globe',
    image: 'application',
    heroImage: 'courthouseColumns',
    overview: [
      'Immigration outcomes hinge on evidence and timing. Most refusals we review were avoidable: a missing document, an unexplained gap, or a route that never fitted the applicant’s circumstances.',
      'We advise individuals and employers on business and skilled-worker routes, investor and talent visas, family reunification, citizenship and appeals.',
    ],
    services: [
      { title: 'Skilled worker and sponsorship', body: 'Licence applications, compliance audits and assignment of certificates.' },
      { title: 'Investor and talent routes', body: 'High-value migration, endorsement applications and source-of-funds evidence.' },
      { title: 'Family and partner visas', body: 'Spouse, dependant and reunification applications with financial requirement planning.' },
      { title: 'Settlement and citizenship', body: 'Permanent residence, naturalisation and continuous-residence calculations.' },
      { title: 'Appeals and review', body: 'Administrative review, tribunal appeals and judicial review of refusals.' },
      { title: 'Business compliance', body: 'Right-to-work systems, record keeping and civil penalty defence.' },
    ],
    advantages: [
      'Applications submitted only when the evidence file is genuinely complete.',
      'Refusal risk assessed candidly before you spend on fees.',
      'Employer compliance reviewed before an audit rather than after.',
      'Tribunal advocacy handled in-house.',
    ],
    attorneys: ['adaora-benson', 'daniel-osei'],
    faqs: [
      {
        question: 'My application was refused. Can it be fixed?',
        answer:
          'Often, yes. The first step is establishing whether the correct remedy is a review, an appeal or a fresh application — filing the wrong one can waste both time and the right of appeal.',
      },
      {
        question: 'How long do sponsor licence applications take?',
        answer:
          'Typically eight weeks, though priority services can shorten that considerably. Preparation of HR systems ahead of filing is what avoids refusal.',
      },
      {
        question: 'Can family members be included?',
        answer:
          'Most work and investor routes allow dependants. We prepare the whole family’s applications together so that dates and evidence align.',
      },
    ],
  },
  {
    slug: 'employment-law',
    title: 'Employment Law',
    short:
      'Advice for executives and employers on exits, disputes, discrimination and workplace investigations.',
    icon: 'briefcase',
    image: 'teamMeetingOffice',
    heroImage: 'businessMeeting',
    overview: [
      'Employment disputes are reputational as much as legal. Our aim is to resolve them quietly and on terms that hold, and to take them to tribunal where a principle or a career requires it.',
      'We act on both sides: senior executives negotiating exits, and employers managing restructures, investigations and litigation.',
    ],
    services: [
      { title: 'Executive exits', body: 'Settlement agreements, bonus and equity claims, and reference negotiation.' },
      { title: 'Discrimination claims', body: 'Tribunal claims and defences across all protected characteristics.' },
      { title: 'Restrictive covenants', body: 'Enforcement, injunctions and team-move defence.' },
      { title: 'Workplace investigations', body: 'Independent investigation of grievances and conduct allegations.' },
      { title: 'Restructuring and redundancy', body: 'Consultation processes, selection criteria and collective obligations.' },
      { title: 'Whistleblowing', body: 'Protected disclosure advice and detriment claims.' },
    ],
    advantages: [
      'Exit negotiations handled without the correspondence escalating.',
      'Tribunal claims assessed for merit before costs mount.',
      'Investigations run to a standard that survives later scrutiny.',
      'Board-level advice on the reputational dimension of a dispute.',
    ],
    attorneys: ['helena-marchetti', 'james-whitlock'],
    faqs: [
      {
        question: 'How long do I have to bring a tribunal claim?',
        answer:
          'Limitation in employment matters is short — often three months less a day from the act complained of. Early conciliation requirements can extend it, but the safe assumption is that the clock is already running.',
      },
      {
        question: 'Are restrictive covenants enforceable?',
        answer:
          'They are, where drafted no wider than necessary to protect a legitimate interest. Blanket clauses across a whole market usually fail; narrowly drawn ones frequently succeed.',
      },
      {
        question: 'Should I sign the settlement agreement I have been offered?',
        answer:
          'Not before it is reviewed. Bonus, equity and reference terms are almost always negotiable, and an employer must contribute to your legal costs for the agreement to be valid.',
      },
    ],
  },
  {
    slug: 'civil-litigation',
    title: 'Civil Litigation',
    short:
      'Commercial disputes, injunctive relief and arbitration — resolved on the merits or on your terms.',
    icon: 'scale',
    image: 'courtroomJudge',
    heroImage: 'gavelDesk',
    overview: [
      'Litigation is a commercial decision before it is a legal one. We advise on the cost, timetable and realistic recovery of a dispute before proceedings are issued, and we say plainly when a claim should not be brought.',
      'Our practice covers contractual and shareholder disputes, professional negligence, injunctive relief, enforcement and international arbitration.',
    ],
    services: [
      { title: 'Commercial disputes', body: 'Contract, supply, agency and joint-venture claims in court and arbitration.' },
      { title: 'Urgent injunctions', body: 'Freezing, search and restraint orders, including applications made without notice.' },
      { title: 'Professional negligence', body: 'Claims against advisers, valuers, brokers and construction professionals.' },
      { title: 'Arbitration', body: 'Institutional and ad hoc arbitration, plus challenges and enforcement of awards.' },
      { title: 'Enforcement', body: 'Domestic and cross-border enforcement of judgments and awards.' },
      { title: 'Mediation', body: 'Structured settlement negotiation, often listed before trial preparation peaks.' },
    ],
    advantages: [
      'A written cost-benefit assessment before proceedings are issued.',
      'Injunction applications prepared and issued within twenty-four hours where required.',
      'Case strategy reviewed at each stage against the commercial objective.',
      'Recovery prospects investigated before you spend on a judgment you cannot enforce.',
    ],
    attorneys: ['marcus-ellery', 'helena-marchetti'],
    faqs: [
      {
        question: 'What will litigation cost?',
        answer:
          'We provide a stage-by-stage budget at the outset, covering issue, disclosure, witness evidence and trial, so the decision to continue can be taken with real figures in front of you.',
      },
      {
        question: 'Can I recover my legal costs?',
        answer:
          'A successful party commonly recovers a proportion of its costs — rarely all of them. That gap is factored into our advice on whether to settle.',
      },
      {
        question: 'How quickly can you obtain an injunction?',
        answer:
          'Where assets or evidence are at risk we can prepare and issue an urgent application within a day, including out of hours.',
      },
    ],
  },
];

export function getPracticeArea(slug: string): PracticeArea | undefined {
  return practiceAreas.find((area) => area.slug === slug);
}
