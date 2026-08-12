/**
 * Central registry of the photography used across the site.
 *
 * Every entry is a real photograph hosted on Pexels and served straight from the
 * Pexels CDN, which lets us request exactly the width each layout needs instead
 * of shipping oversized assets. Photos are free for commercial use under the
 * Pexels licence; the people pictured are models and do not endorse the firm.
 */

export interface Photo {
  /** Pexels photo id — also the CDN filename. */
  id: number;
  /** Descriptive alt text. Kept meaningful, never "image of ...". */
  alt: string;
  /** Photographer credit, shown on the credits list in the footer legal page. */
  credit: string;
  /** Focal bias for cinematic cropping. */
  position?: string;
}

const CDN = 'https://images.pexels.com/photos';

/** Builds a compressed, correctly sized Pexels CDN URL. */
export function photoUrl(id: number, width = 1280, height?: number): string {
  const params = new URLSearchParams({
    auto: 'compress',
    cs: 'tinysrgb',
    w: String(width),
  });
  if (height) {
    params.set('h', String(height));
    params.set('fit', 'crop');
  }
  return `${CDN}/${id}/pexels-photo-${id}.jpeg?${params.toString()}`;
}

/** Widths we offer the browser, so it can pick the cheapest sufficient file. */
export const SRCSET_WIDTHS = [480, 768, 1080, 1440, 1920] as const;

export function photoSrcSet(id: number, widths: readonly number[] = SRCSET_WIDTHS): string {
  return widths.map((w) => `${photoUrl(id, w)} ${w}w`).join(', ');
}

/** Low-cost blurred placeholder used while the real photo streams in. */
export function photoPlaceholder(id: number): string {
  return photoUrl(id, 24);
}

export const photos = {
  heroTeam: {
    id: 4427430,
    alt: 'Three attorneys in dark suits standing together in a law office',
    credit: 'August de Richelieu',
    position: '50% 35%',
  },
  consultation: {
    id: 8112159,
    alt: 'Lawyer reviewing paperwork with a client across a desk',
    credit: 'Pavel Danilyuk',
  },
  handshakeClient: {
    id: 8111895,
    alt: 'Lawyer and client shaking hands after concluding a meeting',
    credit: 'Pavel Danilyuk',
  },
  handshakeClose: {
    id: 17682883,
    alt: 'Close view of two people shaking hands over a signed contract',
    credit: 'Wolrider Yurtseven',
  },
  handshakeDeal: {
    id: 8428059,
    alt: 'Two business people shaking hands across a boardroom table',
    credit: 'Kindel Media',
  },
  handshakeFirm: {
    id: 5716053,
    alt: 'Firm handshake between two professionals in tailored suits',
    credit: 'Sora Shimazaki',
  },
  handshakeDocuments: {
    id: 7979604,
    alt: 'Professionals shaking hands with contract documents on the table',
    credit: 'Kindel Media',
  },
  lawyerClientHandshake: {
    id: 8152751,
    alt: 'Attorney greeting a client with a handshake in a private office',
    credit: 'Pavel Danilyuk',
  },
  lawyerAtDesk: {
    id: 7876093,
    alt: 'Attorney working behind a desk stacked with case files',
    credit: 'Sora Shimazaki',
  },
  lawyerTalkingClients: {
    id: 7876191,
    alt: 'Attorney explaining case strategy to a seated couple',
    credit: 'Sora Shimazaki',
  },
  lawyerLaptop: {
    id: 8112112,
    alt: 'Legal professional working at a laptop beside a statue of Lady Justice',
    credit: 'Pavel Danilyuk',
  },
  lawyerComputer: {
    id: 4427542,
    alt: 'Lawyer researching case law on a computer in a quiet office',
    credit: 'August de Richelieu',
  },
  lawyerDocuments: {
    id: 8439654,
    alt: 'Lawyer walking a client through documents on a laptop screen',
    credit: 'Kampus Production',
  },
  readingDocuments: {
    id: 7875863,
    alt: 'Attorney reading through legal papers at an office desk',
    credit: 'Sora Shimazaki',
  },
  courtroomJudge: {
    id: 34817075,
    alt: 'Judge seated in a courtroom with a gavel and case documents',
    credit: 'Pexels',
  },
  gavelDesk: {
    id: 33678872,
    alt: 'Judicial gavel resting on a courtroom desk',
    credit: 'Pexels',
  },
  scalesOffice: {
    id: 5669602,
    alt: 'Brass scales of justice and a gavel on a judge’s desk',
    credit: 'Sora Shimazaki',
  },
  scalesDesk: {
    id: 5669619,
    alt: 'Scales of justice beside a gavel on a polished wooden desk',
    credit: 'Sora Shimazaki',
  },
  scalesGavel: {
    id: 5668882,
    alt: 'Scales of justice and gavel arranged on a wooden surface',
    credit: 'Sora Shimazaki',
  },
  gavelTable: {
    id: 6077326,
    alt: 'Wooden gavel on a dark polished table',
    credit: 'Ekaterina Bolovtsova',
  },
  ladyJustice: {
    id: 30483129,
    alt: 'Statue of Lady Justice holding balanced scales',
    credit: 'Deep Bhullar',
  },
  ladyJusticeClose: {
    id: 30483132,
    alt: 'Close view of a Lady Justice statue against a dark background',
    credit: 'dp singh Bhullar',
  },
  ladyJusticeStatuette: {
    id: 8112203,
    alt: 'Bronze statuette of Lady Justice on an attorney’s desk',
    credit: 'Pavel Danilyuk',
  },
  courthouseColumns: {
    id: 14212986,
    alt: 'Neoclassical stone columns at the entrance of a courthouse',
    credit: 'White Noiise',
  },
  lawBook: {
    id: 8730785,
    alt: 'Open law book resting on a wooden podium',
    credit: 'Ekaterina Bolovtsova',
  },
  boardroom: {
    id: 7046168,
    alt: 'Spacious conference room in a modern corporate office',
    credit: 'Max Vakhtbovycn',
  },
  officeRoom: {
    id: 7534216,
    alt: 'Wood-panelled boardroom with warm interior lighting',
    credit: 'Max Vakhtbovycn',
  },
  officeInterior: {
    id: 8606292,
    alt: 'Modern office interior with glass-walled meeting rooms',
    credit: 'Ryan Pilato',
  },
  meetingRoom: {
    id: 3747299,
    alt: 'Minimal meeting room with a round table and soft daylight',
    credit: 'Pixabay',
  },
  meetingRoomInterior: {
    id: 5511124,
    alt: 'Interior of a quiet meeting room with linear architecture',
    credit: 'Max Vakhtbovycn',
  },
  teamMeeting: {
    id: 3183183,
    alt: 'Colleagues reviewing documents together around a wooden table',
    credit: 'fauxels',
  },
  teamMeetingOffice: {
    id: 7652046,
    alt: 'Group of professionals in discussion around an office table',
    credit: 'Mikhail Nilov',
  },
  businessMeeting: {
    id: 6340621,
    alt: 'Business meeting in progress in a bright corporate room',
    credit: 'Yan Krukau',
  },
  businessDiscussion: {
    id: 4344114,
    alt: 'Professionals in a strategy discussion at a long table',
    credit: 'Mikhail Nilov',
  },
  skyscraper: {
    id: 15297703,
    alt: 'Glass skyscraper reflecting clouds against an open sky',
    credit: 'Nuzha Basheer',
  },
  glassTower: {
    id: 162539,
    alt: 'Facade of a glass office tower seen from street level',
    credit: 'Pixabay',
  },
  blackGlassBuilding: {
    id: 1478273,
    alt: 'Dark glass office tower photographed from below',
    credit: 'Iván Rivero',
  },
  corporateTower: {
    id: 8704354,
    alt: 'Modern commercial skyscraper with a geometric glass facade',
    credit: 'John Lee',
  },
  towerFog: {
    id: 8118238,
    alt: 'Glass office building rising into low fog',
    credit: 'Incusion',
  },
  cityGlass: {
    id: 13899243,
    alt: 'Glass and steel office buildings in a city financial district',
    credit: 'Victor Armas',
  },
  buildingAngle: {
    id: 15529904,
    alt: 'Angled view of a blue glass business tower',
    credit: 'Pexels',
  },
  handcuffs: {
    id: 7785048,
    alt: 'Open handcuffs held in front of prison bars',
    credit: 'Kindel Media',
  },
  detention: {
    id: 10475170,
    alt: 'Handcuffed hands resting against a cell door',
    credit: 'Ron Lach',
  },
  arrest: {
    id: 7714892,
    alt: 'Close view of handcuffed hands in dramatic low light',
    credit: 'Kindel Media',
  },
  doctorPatient: {
    id: 7659873,
    alt: 'Doctor consulting a patient during a medical assessment',
    credit: 'Pavel Danilyuk',
  },
  keysHandover: {
    id: 8815915,
    alt: 'Property agent handing over a set of house keys',
    credit: 'RDNE Stock project',
  },
  keysBuyer: {
    id: 7642008,
    alt: 'Keys being passed to a buyer after a property completion',
    credit: 'RDNE Stock project',
  },
  propertyDocuments: {
    id: 34135038,
    alt: 'Property keys and title documents laid out on a desk',
    credit: 'Pexels',
  },
  application: {
    id: 1389082,
    alt: 'Person completing an official application form with a pen',
    credit: 'Pixabay',
  },
  attorneyOne: {
    id: 34762357,
    alt: 'Portrait of a senior attorney seated in a dark tailored suit',
    credit: 'Murat Işık',
    position: '50% 25%',
  },
  attorneyTwo: {
    id: 4428045,
    alt: 'Portrait of an attorney standing in a tailored blazer',
    credit: 'August de Richelieu',
    position: '50% 22%',
  },
  attorneyThree: {
    id: 32844861,
    alt: 'Portrait of an attorney with arms folded against a plain backdrop',
    credit: 'Tran Nhu Tuan',
    position: '50% 25%',
  },
  attorneyFour: {
    id: 4427610,
    alt: 'Portrait of an attorney standing in a classic office',
    credit: 'August de Richelieu',
    position: '50% 25%',
  },
  attorneyFive: {
    id: 30033723,
    alt: 'Portrait of an attorney in a formal black suit',
    credit: 'Mustapha Damilola',
    position: '50% 25%',
  },
  attorneySix: {
    id: 7959820,
    alt: 'Portrait of a senior attorney in a dark suit',
    credit: 'Darina Belonogova',
    position: '50% 25%',
  },
  clientOne: {
    id: 34381970,
    alt: 'Portrait of a smiling professional in formal attire',
    credit: 'Zoe Galarza',
  },
  clientTwo: {
    id: 28446973,
    alt: 'Portrait of a professional in a grey suit',
    credit: 'Augusto Carneiro Junior',
  },
  clientThree: {
    id: 18809829,
    alt: 'Portrait of a smiling person against a soft background',
    credit: 'Pexels',
  },
  clientFour: {
    id: 37148342,
    alt: 'Portrait of a professional in a blue suit and tie',
    credit: 'Vincent Santamaria',
  },
  clientFive: {
    id: 26692095,
    alt: 'Professional seated at a desk in a corporate office',
    credit: 'Alwyn Dias',
  },
  clientSix: {
    id: 28441026,
    alt: 'Portrait of a smiling professional in a tailored jacket',
    credit: 'Artepixel Prostudio',
  },
  clientSeven: {
    id: 50855,
    alt: 'Portrait of a professional in a black suit jacket',
    credit: 'Joelson Melo',
  },
  conferenceWoman: {
    id: 5717560,
    alt: 'Professional in a blazer standing in a conference room',
    credit: 'Sora Shimazaki',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Widened accessor — `satisfies` keeps the keys literal but narrows each value. */
export function getPhoto(key: PhotoKey): Photo {
  return photos[key];
}

/** Photographer credits, surfaced on the credits page. */
export const photoCredits = Object.values(photos)
  .map((photo) => photo.credit)
  .filter((credit, index, all) => all.indexOf(credit) === index)
  .sort();
