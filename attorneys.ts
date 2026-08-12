import type { PhotoKey } from './images';

export interface Attorney {
  slug: string;
  name: string;
  position: string;
  focus: string;
  experience: string;
  image: PhotoKey;
  officeImage: PhotoKey;
  email: string;
  linkedin: string;
  bio: string[];
  education: { qualification: string; institution: string; year: string }[];
  practiceAreas: string[];
  admissions: string[];
  languages: string[];
  representativeMatters: { title: string; body: string }[];
}

export const attorneys: Attorney[] = [
  {
    slug: 'marcus-ellery',
    name: 'Marcus Ellery',
    position: 'Founding Partner',
    focus: 'Criminal Defense & Civil Litigation',
    experience: '24 years at the bar',
    image: 'attorneyOne',
    officeImage: 'lawyerAtDesk',
    email: 'm.ellery@lexfordlaw.com',
    linkedin: 'https://www.linkedin.com',
    bio: [
      'Marcus founded Lexford in 2010 after fourteen years in criminal and commercial practice. He leads the firm’s defence group and its most sensitive litigation, and remains a first-chair trial advocate by choice rather than title.',
      'He is instructed in serious fraud, corporate investigations and high-exposure civil claims, frequently where criminal and commercial proceedings run in parallel. Clients describe his written advice as unusually direct — a reputation he considers the point of the exercise.',
      'Outside instruction, Marcus chairs the firm’s pro bono committee, which commits a fixed share of chargeable hours each year to representation for those who could not otherwise obtain it.',
    ],
    education: [
      { qualification: 'Juris Doctor, magna cum laude', institution: 'Columbia Law School', year: '2001' },
      { qualification: 'BA Philosophy, Politics and Economics', institution: 'University of Oxford', year: '1997' },
    ],
    practiceAreas: ['criminal-defense', 'civil-litigation', 'real-estate-law'],
    admissions: ['New York State Bar', 'Southern District of New York', 'England & Wales (Solicitor Advocate)'],
    languages: ['English', 'French'],
    representativeMatters: [
      {
        title: 'Multi-jurisdiction fraud investigation',
        body: 'Represented a company director through a four-year investigation spanning three regulators. All charges discontinued before trial.',
      },
      {
        title: 'Emergency freezing injunction',
        body: 'Obtained a worldwide freezing order within eighteen hours of instruction, preserving assets later recovered in full.',
      },
      {
        title: 'Contested shareholder trial',
        body: 'Twelve-day trial resolving a deadlocked joint venture, securing a buy-out at a valuation well above the offer on the table.',
      },
    ],
  },
  {
    slug: 'helena-marchetti',
    name: 'Helena Marchetti',
    position: 'Managing Partner',
    focus: 'Corporate & Employment Law',
    experience: '19 years at the bar',
    image: 'attorneyTwo',
    officeImage: 'boardroom',
    email: 'h.marchetti@lexfordlaw.com',
    linkedin: 'https://www.linkedin.com',
    bio: [
      'Helena leads the corporate group and manages the firm. She advises boards, founders and investors on transactions where the legal question and the commercial one cannot sensibly be separated.',
      'Her transactional record spans mid-market acquisitions, venture financings and cross-border reorganisations. She also handles the firm’s most sensitive executive exits, where discretion determines the outcome as much as drafting does.',
      'She sits on two advisory boards and lectures annually on directors’ duties at a graduate business programme.',
    ],
    education: [
      { qualification: 'LL.M. Corporate Law', institution: 'New York University', year: '2006' },
      { qualification: 'Laurea in Giurisprudenza', institution: 'Università Bocconi', year: '2004' },
    ],
    practiceAreas: ['corporate-law', 'employment-law', 'civil-litigation'],
    admissions: ['New York State Bar', 'Milan Bar Association'],
    languages: ['English', 'Italian', 'Spanish'],
    representativeMatters: [
      {
        title: 'Cross-border acquisition',
        body: 'Led the sale of a logistics group to a European strategic buyer, completing eleven weeks from heads of terms.',
      },
      {
        title: 'Series B financing',
        body: 'Acted for founders on an oversubscribed growth round, negotiating governance terms that preserved board control.',
      },
      {
        title: 'Executive severance',
        body: 'Negotiated an exit for a chief executive that preserved deferred equity in full and avoided public proceedings.',
      },
    ],
  },
  {
    slug: 'adaora-benson',
    name: 'Adaora Benson',
    position: 'Senior Partner',
    focus: 'Family Law & Immigration',
    experience: '17 years at the bar',
    image: 'attorneyFour',
    officeImage: 'consultation',
    email: 'a.benson@lexfordlaw.com',
    linkedin: 'https://www.linkedin.com',
    bio: [
      'Adaora heads the family and immigration practice. Her work often involves both at once: families with assets, children or residence rights spread across more than one country.',
      'She is known for settling matters that appear intractable, and for taking a firm line where a child’s welfare or a client’s safety requires it. She has appeared in relocation and jurisdiction disputes at appellate level.',
      'She trains junior practitioners in client care for vulnerable applicants and serves on a national family justice working group.',
    ],
    education: [
      { qualification: 'Juris Doctor', institution: 'Georgetown University Law Center', year: '2008' },
      { qualification: 'BSc International Relations', institution: 'London School of Economics', year: '2005' },
    ],
    practiceAreas: ['family-law', 'immigration-law', 'personal-injury'],
    admissions: ['New York State Bar', 'District of Columbia Bar'],
    languages: ['English', 'Igbo', 'Portuguese'],
    representativeMatters: [
      {
        title: 'International relocation',
        body: 'Secured permission for a parent to relocate with two children, with a contact structure that preserved the other parent’s relationship.',
      },
      {
        title: 'Financial remedy settlement',
        body: 'Resolved a nine-figure asset division at private financial dispute resolution, avoiding a contested final hearing entirely.',
      },
      {
        title: 'Refusal overturned on appeal',
        body: 'Overturned a settlement refusal at tribunal, establishing continuous residence on documentary evidence the applicant had been told was insufficient.',
      },
    ],
  },
  {
    slug: 'james-whitlock',
    name: 'James Whitlock',
    position: 'Partner',
    focus: 'Real Estate & Corporate Transactions',
    experience: '15 years at the bar',
    image: 'attorneyThree',
    officeImage: 'officeRoom',
    email: 'j.whitlock@lexfordlaw.com',
    linkedin: 'https://www.linkedin.com',
    bio: [
      'James leads the property practice, acting for developers, institutional investors and lenders on acquisition, development and secured lending across commercial and prime residential portfolios.',
      'He is a title specialist by training, which shapes how he negotiates: the clause most likely to cause a dispute in year seven is the one he spends time on at signing.',
      'He also advises on the property elements of corporate transactions, where site title frequently determines deal value.',
    ],
    education: [
      { qualification: 'LL.B. (Hons), First Class', institution: 'University of Edinburgh', year: '2010' },
      { qualification: 'Diploma in Professional Legal Practice', institution: 'University of Glasgow', year: '2011' },
    ],
    practiceAreas: ['real-estate-law', 'corporate-law', 'employment-law'],
    admissions: ['New York State Bar', 'Law Society of Scotland'],
    languages: ['English', 'German'],
    representativeMatters: [
      {
        title: 'Mixed-use site assembly',
        body: 'Assembled six titles for a mixed-use development, resolving two unregistered rights of way that had stalled the scheme for years.',
      },
      {
        title: 'Portfolio refinancing',
        body: 'Delivered certificates of title across a forty-two asset portfolio within a six-week lender deadline.',
      },
      {
        title: 'Dilapidations defence',
        body: 'Reduced a terminal dilapidations claim by more than seventy per cent through expert schedule analysis.',
      },
    ],
  },
  {
    slug: 'daniel-osei',
    name: 'Daniel Osei',
    position: 'Partner',
    focus: 'Personal Injury & Criminal Defense',
    experience: '13 years at the bar',
    image: 'attorneyFive',
    officeImage: 'lawyerComputer',
    email: 'd.osei@lexfordlaw.com',
    linkedin: 'https://www.linkedin.com',
    bio: [
      'Daniel leads the injury practice and appears regularly in the defence group. His catastrophic injury work involves lifetime care planning as much as litigation, and he instructs experts early so that rehabilitation begins long before a claim resolves.',
      'He has secured a series of substantial awards in spinal and brain injury claims, and is frequently instructed where liability is disputed outright.',
      'He is an accredited trial advocate and mentors the firm’s trainee advocates.',
    ],
    education: [
      { qualification: 'Juris Doctor', institution: 'University of Michigan Law School', year: '2012' },
      { qualification: 'BSc Biomedical Science', institution: 'King’s College London', year: '2009' },
    ],
    practiceAreas: ['personal-injury', 'criminal-defense', 'immigration-law'],
    admissions: ['New York State Bar', 'Eastern District of New York'],
    languages: ['English', 'Twi'],
    representativeMatters: [
      {
        title: 'Catastrophic spinal injury',
        body: 'Recovered a lifetime care settlement for a client injured at work, with interim payments funding home adaptation within four months.',
      },
      {
        title: 'Disputed liability trial',
        body: 'Won at trial on liability where the defendant insurer had denied fault for two years and made no offer.',
      },
      {
        title: 'Clinical negligence claim',
        body: 'Established causation on delayed diagnosis through independent expert review, resolving the claim before proceedings.',
      },
    ],
  },
  {
    slug: 'sofia-alvarez',
    name: 'Sofia Alvarez',
    position: 'Senior Associate',
    focus: 'Civil Litigation & Arbitration',
    experience: '11 years at the bar',
    image: 'attorneySix',
    officeImage: 'meetingRoomInterior',
    email: 's.alvarez@lexfordlaw.com',
    linkedin: 'https://www.linkedin.com',
    bio: [
      'Sofia acts in commercial disputes and international arbitration, with a focus on enforcement — the stage at which many successful claimants discover their judgment is worth less than they assumed.',
      'She has appeared in institutional arbitrations under three sets of rules and handles urgent injunctive applications for the litigation group.',
      'She writes the firm’s quarterly note on cross-border enforcement, read by in-house teams across four continents.',
    ],
    education: [
      { qualification: 'LL.M. International Dispute Resolution', institution: 'Queen Mary University of London', year: '2014' },
      { qualification: 'Licenciatura en Derecho', institution: 'Universidad de Salamanca', year: '2012' },
    ],
    practiceAreas: ['civil-litigation', 'corporate-law', 'real-estate-law'],
    admissions: ['New York State Bar', 'Madrid Bar Association'],
    languages: ['English', 'Spanish', 'Catalan'],
    representativeMatters: [
      {
        title: 'Award enforcement',
        body: 'Enforced an arbitral award across two jurisdictions after eighteen months of resisted execution.',
      },
      {
        title: 'Supply chain arbitration',
        body: 'Defended a manufacturer against a substantial termination claim, resolving it at a fraction of the sum pleaded.',
      },
      {
        title: 'Search order',
        body: 'Obtained and executed a search order preserving evidence in a trade secrets dispute.',
      },
    ],
  },
];

export function getAttorney(slug: string): Attorney | undefined {
  return attorneys.find((attorney) => attorney.slug === slug);
}
