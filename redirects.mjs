// MOVED_PAGES (below) are old addresses on toughtopicsmom.com itself.
//
// The rest are 301/308 redirects from the old Wix site
// (kimberlykingauthor.com) to this site. Those only fire when a request
// arrives on the OLD hostname, so they do nothing on toughtopicsmom.com itself.
//
// Old URLs were pulled from kimberlykingauthor.com/sitemap.xml on 2026-12-02.
// Order matters: Next.js uses the first match, so the catch-all is last.
// Keep these in place permanently (at minimum a year) — see the migration
// checklist in docs/wix-migration.md.

const NEW_SITE = "https://www.toughtopicsmom.com";
const oldSite = [{ type: "host", value: "(www\\.)?kimberlykingauthor\\.com" }];

// The 17 posts migrated into src/data/blog-posts.ts. Same slug on both sites.
const MIGRATED_POST_SLUGS = [
  "9-tactics-predators-use-to-groom-kids-red-flag-phrases-every-parent-needs-to-know",
  "protect-your-child-from-sexual-abuse-in-7-simple-steps",
  "top-10-best-sexual-abuse-prevention-books-for-kids",
  "books-for-now-10-great-books-to-educate-your-kids-on-diversity",
  "back-to-school-safety-checklist-the-daycare-and-school-body-safety-questions-every-parent-needs-to",
  "the-new-i-said-no-is-here-and-it-s-the-must-have-body-safety-book-for-every-parent-and-child",
  "marching-for-change-protecting-kids-from-predators-on-meta",
  "a-transformative-conversation-with-dr-shefali-navigating-parenting-and-mental-illness",
  "7-best-summer-camp-body-safety-tips-for-parents",
  "exploring-the-silence-why-kids-often-keep-sexual-abuse-a-secret",
  "what-is-body-boss-bootcamp-a-solution-to-starting-body-safety-education-for-families",
  "the-red-flag-phrases-every-parent-needs-to-know-to-identify-grooming-behavior-and-protect-their-kids",
  "back-to-school-safety-empowering-children-with-body-safety-skills-that-are-not-icky-or-scary",
  "how-to-parent-to-protect-your-child-s-special-needs-could-leave-them-more-vulnerable-to-abuse",
  "teach-your-kids-about-consent",
  "why-practicing-what-if-scenarios-are-so-important-in-sexual-abuse-prevention-for-kids",
  "trust-your-intuition-when-it-comes-to-sexual-abuse-prevention",
];

// old path -> new path. Comments give the old page's Wix title.
const PAGE_MAP = [
  ["/about-the-author", "/about"],
  ["/contact", "/contact"],
  ["/media", "/media"], // "Media" (press)
  ["/shop", "/books"],
  ["/sexual-abuse-prevention-books-for-kids", "/books"], // "I Said No! Book"
  ["/childrens-book-coping-with-divorce", "/books"], // "When Your Parents Divorce"
  ["/webinar-registration", "/books"], // "My New Book"
  ["/best-books-for-kids", "/blog/top-10-best-sexual-abuse-prevention-books-for-kids"], // "Resources"
  ["/product-page/:slug*", "/books"],
  ["/schools", "/speaking"],
  ["/camps", "/speaking"],
  ["/service-page/school-camp-trainings", "/speaking"],
  ["/event-details/:slug*", "/speaking"], // past 2024 workshops / book clubs
  ["/booking", "/contact"], // "Private Consultations"
  ["/service-page/:slug*", "/contact"], // family consult, author mentorship
  ["/parents", "/online-classes"],
  ["/challenges", "/online-classes"], // "Programs"
  ["/pricing-plans/:path*", "/online-classes"],
  ["/paywall", "/online-classes"],
  ["/blog", "/blog"],
  ["/blog/:path*", "/blog"], // Wix category + hashtag archives
];

// Old toughtopicsmom.com pages that were "not found". No host check, and listed
// first, so they work in one hop on either domain.
const MOVED_PAGES = [
  ["/i-said-no-book", "/books"],
  ["/book-for-adults", "/books"],
  ["/i-said-no-parenting-class", "/online-classes"],
  ["/body-boss-bootcamp", "/online-classes"],
  ["/the-body-safety-boss-bootcamp", "/online-classes"],
  ["/login", "/"],
  ["/share-your-story", "/"], // retired 2026-12-26
];

export const siteRedirects = [
  ...MOVED_PAGES.map(([source, path]) => ({
    source,
    destination: `${NEW_SITE}${path}`,
    statusCode: 301,
  })),
  {
    source: `/post/:slug(${MIGRATED_POST_SLUGS.join("|")})`,
    has: oldSite,
    destination: `${NEW_SITE}/blog/:slug`,
    permanent: true,
  },
  { source: "/post/:path*", has: oldSite, destination: `${NEW_SITE}/blog`, permanent: true },
  ...PAGE_MAP.map(([source, path]) => ({
    source,
    has: oldSite,
    destination: `${NEW_SITE}${path}`,
    permanent: true,
  })),
  // Catch-all LAST: homepage and anything unmapped.
  { source: "/:path*", has: oldSite, destination: `${NEW_SITE}/`, permanent: true },
];
