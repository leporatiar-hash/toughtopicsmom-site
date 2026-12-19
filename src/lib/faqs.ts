// Parent-question FAQs, rendered visibly by <FaqSection> and as FAQPage
// JSON-LD. Empty until Kimberly writes/approves the answers; a section with
// no FAQs renders nothing. Draft copy lives in /drafts (gitignored).
export type Faq = {
  question: string;
  /** Plain text: also used verbatim in structured data. */
  answer: string;
  link?: { label: string; href: string };
};

export const homeFaqs: Faq[] = [];
export const booksFaqs: Faq[] = [];
export const classesFaqs: Faq[] = [];
