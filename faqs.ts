export interface Faq {
  question: string;
  answer: string;
}

export const generalFaqs: Faq[] = [
  {
    question: 'Is the first consultation genuinely free?',
    answer:
      'Yes. The initial consultation lasts up to forty-five minutes and carries no fee or obligation. Its purpose is to establish whether you have a matter worth pursuing and whether this firm is the right one to handle it. Where the answer to either is no, we will tell you at that meeting.',
  },
  {
    question: 'How are your fees structured?',
    answer:
      'Depending on the matter we work to fixed fees, staged fees, hourly rates or conditional fee arrangements. Whichever applies, you receive a written estimate before work begins and an updated figure at each stage. We do not issue an invoice containing work you were not told about in advance.',
  },
  {
    question: 'Who will actually handle my case?',
    answer:
      'A named partner or senior associate leads every matter and remains your point of contact throughout. Work is delegated where it is efficient to do so, but the person you meet at the first consultation is the person accountable for the outcome.',
  },
  {
    question: 'How quickly will I hear back?',
    answer:
      'Enquiries are answered within one business day, and urgent matters considerably sooner. Our emergency line is staffed around the clock for arrests, injunctions and applications that cannot wait.',
  },
  {
    question: 'Do you take matters outside your home jurisdiction?',
    answer:
      'Frequently. Our partners hold admissions across several jurisdictions and we maintain a working network of correspondent firms. Where local counsel is required we instruct and coordinate them, and you continue to deal with us.',
  },
  {
    question: 'Will my matter remain confidential?',
    answer:
      'Communications with the firm are privileged and our internal handling reflects that: restricted file access, secure document exchange and, where appropriate, code-named matters. Where publicity is unavoidable we address it as part of the strategy rather than as an afterthought.',
  },
];
