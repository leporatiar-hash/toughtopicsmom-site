export const socialLinks = {
  instagram: "https://www.instagram.com/toughtopicsmom/",
  linkedin: "https://www.linkedin.com/in/toughtopicsmom/",
  substack: "https://kimberlykingauthor.substack.com",
  // TODO: paste Kimberly's Amazon Author Central page URL
  // (e.g. https://www.amazon.com/stores/author/XXXXXXXX). Empty strings are
  // skipped, so nothing breaks until it's filled in.
  amazonAuthor: "",
  // TODO: paste Kimberly's own YouTube channel URL, if she has one.
  youtube: "",
};

/** Profile URLs for schema.org `sameAs` — empty placeholders are dropped. */
export const profileUrls: string[] = Object.values(socialLinks).filter(Boolean);
