import type { PhotoKey } from './images';

export type CaseCategory =
  | 'Corporate'
  | 'Criminal'
  | 'Family'
  | 'Personal Injury'
  | 'Civil Litigation';

export const caseCategories: CaseCategory[] = [
  'Corporate',
  'Criminal',
  'Family',
  'Personal Injury',
  'Civil Litigation',
];

export interface CaseResult {
  id: string;
  category: CaseCategory;
  title: string;
  summary: string;
  outcome: string;
  headline: string;
  year: number;
  image: PhotoKey;
  detail: string[];
  attorney: string;
}

export const caseResults: CaseResult[] = [
  {
    id: 'logistics-acquisition',
    category: 'Corporate',
    title: 'Cross-border sale of a logistics group',
    summary:
      'Sell-side mandate for a family-owned logistics group approached by a European strategic buyer, with operations across four countries.',
    outcome: 'Completed eleven weeks from heads of terms',
    headline: 'Full exit secured',
    year: 2024,
    image: 'boardroom',
    detail: [
      'The group had grown by acquisition and had never consolidated its corporate records. Diligence would have taken months in that state, so we ran a pre-sale clean-up in parallel with the data room build.',
      'The buyer sought a substantial retention against employment liabilities in two jurisdictions. Evidence assembled during the clean-up reduced that retention to a fraction of the opening position.',
    ],
    attorney: 'helena-marchetti',
  },
  {
    id: 'series-b',
    category: 'Corporate',
    title: 'Growth financing for a founder team',
    summary:
      'Acted for founders on an oversubscribed growth round with competing term sheets from three institutional investors.',
    outcome: 'Round closed with founder board control preserved',
    headline: 'Governance retained',
    year: 2023,
    image: 'teamMeeting',
    detail: [
      'Two of the three term sheets carried consent rights that would have made ordinary operating decisions subject to investor veto.',
      'We modelled each package against the company’s three-year plan, which reframed the negotiation from headline valuation to control, and closed on the terms that left management able to run the business.',
    ],
    attorney: 'helena-marchetti',
  },
  {
    id: 'regulatory-investigation',
    category: 'Criminal',
    title: 'Multi-regulator investigation discontinued',
    summary:
      'Defence of a company director subject to a four-year investigation spanning three regulators and two jurisdictions.',
    outcome: 'All charges discontinued before trial',
    headline: 'No case to answer',
    year: 2024,
    image: 'detention',
    detail: [
      'The prosecution case rested on an inference drawn from partial financial records. We commissioned a full reconstruction of the transaction chain from primary banking data.',
      'The reconstruction demonstrated that the payments relied upon had a documented commercial basis. Following written representations, the proceedings were discontinued in full.',
    ],
    attorney: 'marcus-ellery',
  },
  {
    id: 'assault-acquittal',
    category: 'Criminal',
    title: 'Acquittal on contested identification evidence',
    summary:
      'Jury trial turning on identification from low-quality footage and a single disputed witness account.',
    outcome: 'Acquitted on all counts',
    headline: 'Verdict returned in under two hours',
    year: 2023,
    image: 'courtroomJudge',
    detail: [
      'Independent enhancement of the footage established that the identifying witness could not have seen what was described from their stated position.',
      'Cross-examination confined to that single point avoided distraction from weaker defence lines and left the jury a clear route to acquittal.',
    ],
    attorney: 'daniel-osei',
  },
  {
    id: 'relocation',
    category: 'Family',
    title: 'International relocation permitted',
    summary:
      'Application by a parent to relocate abroad with two school-age children, opposed throughout by the other parent.',
    outcome: 'Relocation permitted with a structured contact order',
    headline: 'Children’s welfare secured',
    year: 2024,
    image: 'consultation',
    detail: [
      'The application succeeded on the practical detail: schooling, housing, extended family support and a funded travel schedule set out before the hearing.',
      'The contact structure we proposed gave the remaining parent more direct time each year than the existing arrangement had delivered, which removed the central objection.',
    ],
    attorney: 'adaora-benson',
  },
  {
    id: 'financial-remedy',
    category: 'Family',
    title: 'Financial settlement resolved privately',
    summary:
      'Substantial asset division involving a trading business, international property and pension arrangements in two countries.',
    outcome: 'Settled at private FDR, no final hearing',
    headline: 'Resolved without trial',
    year: 2023,
    image: 'lawyerTalkingClients',
    detail: [
      'Business valuation was the point of disagreement. A single joint expert with defined instructions replaced two competing valuations and narrowed the gap immediately.',
      'The matter settled in a single day of private dispute resolution, avoiding a listed five-day hearing and the costs that came with it.',
    ],
    attorney: 'adaora-benson',
  },
  {
    id: 'spinal-injury',
    category: 'Personal Injury',
    title: 'Lifetime care award after workplace injury',
    summary:
      'Catastrophic spinal injury sustained through defective equipment, with liability denied for the first eighteen months.',
    outcome: 'Lifetime care and accommodation funded in full',
    headline: 'Care package secured',
    year: 2024,
    image: 'doctorPatient',
    detail: [
      'Interim payments obtained early funded home adaptation and a rehabilitation programme within four months of instruction.',
      'The final settlement was costed against a lifetime care plan prepared by an independent case manager rather than the insurer’s assessment.',
    ],
    attorney: 'daniel-osei',
  },
  {
    id: 'delayed-diagnosis',
    category: 'Personal Injury',
    title: 'Clinical negligence claim resolved pre-action',
    summary:
      'Delayed diagnosis claim where causation was disputed and the treating body had rejected the initial complaint.',
    outcome: 'Full settlement before proceedings issued',
    headline: 'Admission of liability obtained',
    year: 2023,
    image: 'readingDocuments',
    detail: [
      'Two independent experts addressed breach and causation separately, which isolated the point genuinely in dispute.',
      'The defendant admitted liability in response to the letter of claim, and the matter settled without proceedings being issued.',
    ],
    attorney: 'daniel-osei',
  },
  {
    id: 'freezing-order',
    category: 'Civil Litigation',
    title: 'Worldwide freezing order in eighteen hours',
    summary:
      'Emergency application to preserve assets being dissipated during a substantial commercial fraud claim.',
    outcome: 'Order granted; assets recovered in full',
    headline: 'Assets preserved',
    year: 2024,
    image: 'gavelDesk',
    detail: [
      'Instructions arrived on a Friday afternoon with evidence that funds were already moving. Application papers were prepared overnight.',
      'The order was granted the following morning and the frozen sum, ultimately recovered in full, exceeded the pleaded loss.',
    ],
    attorney: 'marcus-ellery',
  },
  {
    id: 'shareholder-trial',
    category: 'Civil Litigation',
    title: 'Deadlocked joint venture resolved at trial',
    summary:
      'Twelve-day trial arising from a joint venture in which the parties had been unable to agree any decision for two years.',
    outcome: 'Buy-out ordered above the pre-trial offer',
    headline: 'Valuation upheld',
    year: 2022,
    image: 'meetingRoomInterior',
    detail: [
      'The dispute turned on whether management charges paid to a connected company were properly incurred.',
      'A forensic accounting exercise conducted before disclosure closed established that they were not, which set the valuation basis the court ultimately adopted.',
    ],
    attorney: 'marcus-ellery',
  },
  {
    id: 'award-enforcement',
    category: 'Civil Litigation',
    title: 'Arbitral award enforced across two jurisdictions',
    summary:
      'Enforcement of an award resisted for eighteen months through parallel challenges in the seat and the enforcement court.',
    outcome: 'Award enforced; full recovery achieved',
    headline: 'Judgment realised',
    year: 2023,
    image: 'courthouseColumns',
    detail: [
      'Asset tracing carried out before enforcement identified the holding structure through which the debtor operated.',
      'Coordinated applications in both jurisdictions removed the tactical advantage of running challenges sequentially.',
    ],
    attorney: 'sofia-alvarez',
  },
  {
    id: 'site-assembly',
    category: 'Corporate',
    title: 'Mixed-use site assembly completed',
    summary:
      'Assembly of six separate titles for a mixed-use development stalled by historic rights of way.',
    outcome: 'Scheme unlocked; development consent secured',
    headline: 'Title cleared',
    year: 2022,
    image: 'propertyDocuments',
    detail: [
      'Two unregistered rights of way had defeated an earlier attempt to assemble the site.',
      'We negotiated releases with the benefiting owners and obtained defective title indemnity for a third right that could not be traced, which allowed funding to proceed.',
    ],
    attorney: 'james-whitlock',
  },
];

export function getCaseResult(id: string): CaseResult | undefined {
  return caseResults.find((result) => result.id === id);
}
