// "Quick Answer" boxes (2–3 sentences shown under each post's <h1>) and
// optional per-post FAQs, keyed by blog slug. Short direct answers are what
// Google snippets and AI assistants quote and cite.
//
// Empty until Kimberly writes/approves them; posts without an entry simply
// show no box. Draft copy lives in /drafts (gitignored).
//
// Example entry:
//   "should-kids-have-to-hug-relatives-holiday-body-safety": {
//     quickAnswer: "2–3 sentence direct answer.",
//     faqs: [{ question: "...", answer: "...", link: { label: "...", href: "/books" } }],
//   },
import type { Faq } from "@/lib/faqs";

export type BlogAnswers = {
  quickAnswer: string;
  faqs?: Faq[];
};

export const blogAnswers: Record<string, BlogAnswers> = {};
