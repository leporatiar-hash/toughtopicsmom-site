// Shared schema.org JSON-LD so Google and AI search can connect Kimberly,
// her books and her posts. Rendered with <JsonLd> on Home, About, /books and
// every blog post.
import { books } from "@/lib/books";
import { SITE_URL } from "@/lib/site";
import { socialLinks } from "@/lib/socials";

export const PERSON_ID = `${SITE_URL}/#kimberly-king`;

// Only real profile URLs belong in sameAs; skip placeholders.
const profileUrls = [
  socialLinks.instagram,
  socialLinks.linkedin,
  socialLinks.substack,
].filter((url) => url && url !== "https://www.linkedin.com");

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Kimberly King",
  alternateName: "Tough Topics Mom",
  jobTitle: "Child Body Safety Educator, Author & Speaker",
  description:
    "Author, speaker and child body safety educator helping parents and educators prevent child sexual abuse.",
  url: `${SITE_URL}/about`,
  image: `${SITE_URL}/images/kimberly-headshot.png`,
  award: "Mom's Choice Awards Gold Recipient for I Said No!",
  hasCredential: "Darkness to Light (D2L.org) Certified Facilitator",
  sameAs: profileUrls,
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
      author: { "@type": "Person", "@id": PERSON_ID, name: "Kimberly King" },
      ...(book.coverImage && { image: `${SITE_URL}${book.coverImage}` }),
      ...(buyUrl && { url: buyUrl }),
      ...(book.ageRange && { typicalAgeRange: book.ageRange.replace(/^Ages\s*/, "").replace("–", "-") }),
      ...(book.slug === "i-said-no" && {
        award: "Mom's Choice Awards Gold Recipient",
      }),
    };
  }),
};
