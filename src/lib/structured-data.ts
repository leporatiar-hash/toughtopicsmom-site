// Shared schema.org JSON-LD so Google and AI search (ChatGPT, Claude,
// Perplexity) can connect Kimberly, Tough Topics Mom, her books, classes and
// posts. `siteJsonLd` is rendered once in the root layout; pages add their
// own nodes and point back at these @ids.
import { classes } from "@/data/classes";
import { books } from "@/lib/books";
import type { Faq } from "@/lib/faqs";
import { BARK_INTERVIEW_URL, PRESS_EMAIL } from "@/lib/media-kit";
import { SHOW_MEDIA_PAGE } from "@/lib/launch";
import { featuredPress } from "@/lib/press";
import { SITE_URL } from "@/lib/site";
import { profileUrls } from "@/lib/socials";

export const PERSON_ID = `${SITE_URL}/#kimberly-king`;
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const personRef = { "@type": "Person", "@id": PERSON_ID, name: "Kimberly King" };
const orgRef = { "@type": "Organization", "@id": ORG_ID, name: "Tough Topics Mom" };

const amazonUrl = (slug: string) =>
  books.find((b) => b.slug === slug)?.buyLinks.find((l) => l.url)?.url;

const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Kimberly King",
  alternateName: "Tough Topics Mom",
  jobTitle: "Author, Speaker & Child Body Safety Educator",
  description:
    "Kimberly King, the Tough Topics Mom, is an author, speaker, kindergarten teacher and child body safety educator. She wrote the Mom's Choice Gold Award–winning I Said No!, is a Darkness to Light certified facilitator and a sexual assault crisis counselor with The Rowan Center, and has been featured on ABC, NBC, FOX and Forbes and recommended by Harvard Graduate School of Education and Mayo Clinic.",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/kimberly-headshot.png`,
  worksFor: orgRef,
  award: [
    "Mom's Choice Awards Gold Recipient — I Said No! A Kid-to-Kid Guide to Keeping Private Parts Private",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Darkness to Light Certified Facilitator (Stewards of Children)",
      credentialCategory: "certification",
      recognizedBy: {
        "@type": "Organization",
        name: "Darkness to Light",
        url: "https://www.d2l.org",
      },
    },
  ],
  hasOccupation: [
    { "@type": "Occupation", name: "Child Body Safety Educator" },
    { "@type": "Occupation", name: "Author" },
    { "@type": "Occupation", name: "Public Speaker" },
    {
      "@type": "Occupation",
      name: "Sexual Assault Crisis Counselor, The Rowan Center",
    },
  ],
  affiliation: [{ "@type": "Organization", name: "The Rowan Center" }],
  knowsAbout: [
    "Child sexual abuse prevention",
    "Body safety for kids",
    "Teaching children consent",
    "Grooming warning signs",
    "Child-on-child sexual abuse (COCSA)",
    "Online safety for kids",
    "Daycare and preschool safety policies",
    "Erin's Law",
  ],
  subjectOf: [
    // PodcastEpisode, not VideoObject: this graph is on every page, and
    // Google reports a VideoObject on pages where the video can't be watched.
    {
      "@type": "PodcastEpisode",
      name: "Kimberly King on the Bark Technologies Podcast: 9 Red Flags Every Parent Needs to Know About Grooming",
      url: BARK_INTERVIEW_URL,
      datePublished: "2025-12-17",
    },
    {
      "@type": "Article",
      headline: featuredPress.title,
      url: featuredPress.url,
      publisher: { "@type": "Organization", name: featuredPress.publication },
    },
  ],
  sameAs: [...profileUrls, amazonUrl("i-said-no")].filter(Boolean),
};

const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "Tough Topics Mom",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-mark.png`,
  slogan: "Empowered Adults. Protected Kids.",
  description:
    "Body safety and child sexual abuse prevention education for parents, caregivers and early childhood educators: books, online classes, speaking and consultations.",
  founder: personRef,
  sameAs: profileUrls,
  contactPoint: [
    ...(SHOW_MEDIA_PAGE
      ? [
          {
            "@type": "ContactPoint",
            contactType: "media relations",
            email: PRESS_EMAIL,
            url: `${SITE_URL}/media`,
          },
        ]
      : []),
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${SITE_URL}/contact`,
    },
  ],
};

const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE_URL,
  name: "Tough Topics Mom",
  inLanguage: "en-US",
  publisher: orgRef,
};

/** Site-wide graph: Person + Organization + WebSite. Rendered in layout.tsx. */
export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [person, organization, website],
};

export const aboutPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: `${SITE_URL}/about`,
  mainEntity: personRef,
};

export const booksJsonLd = {
  "@context": "https://schema.org",
  "@graph": books.map((book) => {
    const buyUrl =
      book.buyLinks.find((link) => link.primary && link.url)?.url ??
      book.buyLinks.find((link) => link.url)?.url;
    return {
      "@type": "Book",
      "@id": `${SITE_URL}/books#${book.slug}`,
      name: book.title,
      description: book.description,
      author: personRef,
      inLanguage: "en",
      ...(book.isbn && { isbn: book.isbn }),
      ...(book.publisher && {
        publisher: { "@type": "Organization", name: book.publisher },
      }),
      ...(book.coverImage && { image: `${SITE_URL}${book.coverImage}` }),
      url: `${SITE_URL}/books#${book.slug}`,
      ...(buyUrl && { sameAs: buyUrl }),
      ...(book.ageRange && {
        typicalAgeRange: book.ageRange.replace(/^Ages\s*/, "").replace("–", "-"),
      }),
      ...(book.slug === "i-said-no" && {
        award: "Mom's Choice Awards Gold Recipient",
      }),
    };
  }),
};

const parsePrice = (price: string) =>
  /free/i.test(price) ? "0" : price.replace(/[^0-9.]/g, "");

export const coursesJsonLd = {
  "@context": "https://schema.org",
  "@graph": classes
    .filter((c) => c.published)
    .map((c) => ({
      "@type": "Course",
      "@id": `${SITE_URL}/online-classes#${c.slug}`,
      name: c.title.replace(/^Take My FREE /i, "Free ").replace(/ Today!$/, ""),
      description: c.description,
      url: c.url,
      image: `${SITE_URL}${c.coverSrc}`,
      inLanguage: "en",
      provider: orgRef,
      creator: personRef,
      audience: { "@type": "Audience", audienceType: c.audience },
      isAccessibleForFree: parsePrice(c.price) === "0",
      offers: {
        "@type": "Offer",
        category: parsePrice(c.price) === "0" ? "Free" : "Paid",
        price: parsePrice(c.price),
        priceCurrency: "USD",
        url: c.url,
        availability: "https://schema.org/InStock",
      },
      hasCourseInstance: {
        "@type": "CourseInstance",
        courseMode: "Online",
        // TODO: add courseWorkload (e.g. "PT2H") once each class's length is known.
        instructor: personRef,
      },
    })),
};

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}
