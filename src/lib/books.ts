export type BuyLink = {
  label: string;
  url: string | null;
  primary?: boolean;
};

export type Book = {
  slug: string;
  title: string;
  description: string;
  coverImage: string | null;
  ageRange?: string;
  badge?: string;
  bulkOrderNote?: string;
  featured?: boolean;
  /** Author line as printed on the cover, shown under the title. */
  byline?: string;
  /** Shown in place of an age range, for the grown-up book. */
  audience?: string;
  /** Printed format shown with the ISBN, e.g. "Hardcover". */
  format?: string;
  year?: string;
  /** ISBN-13 for schema.org. Leave "" until confirmed from the copyright page. */
  isbn?: string;
  publisher?: string;
  buyLinks: BuyLink[];
};

export const books: Book[] = [
  {
    slug: "i-said-no",
    title: "I Said No! A Kid-to-Kid Guide to Keeping Private Parts Private",
    description:
      "A Mom's Choice Awards® Gold Recipient, I Said No! was Amazon's number-one-selling book on sexual abuse prevention for many years. Written from a child's point of view, it helps kids learn how to set healthy boundaries for their private parts, using an easy-to-use system to rehearse and remember appropriate responses. The newest edition, published by Marble Press, includes updated illustrations and essential online safety content for today's world.",
    coverImage: "/images/books/book-i-said-no-cover.png",
    ageRange: "Ages 4–10",
    badge: "Mom's Choice Gold Award Winner",
    bulkOrderNote:
      "Bulk discounts available for educators, therapists, and advocates — reach out via Contact.",
    featured: true,
    byline: "By Zack & Kimberly King, illustrated by Susan Szecsi",
    format: "Hardcover",
    year: "2025",
    isbn: "9781958325391",
    publisher: "Marble Press",
    buyLinks: [
      {
        label: "Buy on Amazon",
        primary: true,
        url: "https://www.amazon.com/dp/1958325392?lv=shuf&linkCode=ml1&ascsubtag=srctok-4e3dea96c3277c1d&btn_type=ss&linkId=4a26737a2499f358266da3438ba036bf&gaOptInStatus=true&tag=kimberlykin0e-20&btn_ref=srctok-4e3dea96c3277c1d&channelId=704&ref_=cm_sw_r_as_gl_api_gl_i_3FFJ4K4SW2313TDEVMRQ&plpRedirect=mhFallback",
      },
    ],
  },
  {
    slug: "i-said-no-to-hugs",
    title: "I Said No to Hugs! A Kid-to-Kid Guide to Consent",
    description:
      "A companion to I Said No!, this kid-to-kid guide follows a young girl learning that hugs — and every kind of affection — are always her choice. A playful, age-appropriate introduction to consent and bodily autonomy, illustrated by Tanya Forys.",
    coverImage: "/images/books/book-i-said-no-to-hugs-cover.png",
    ageRange: "Ages 3–8",
    badge: "Bestseller",
    byline: "By Kimberly King, art by Tanya Forys",
    format: "Hardcover, also in softcover",
    year: "2025",
    isbn: "9798991116329",
    publisher: "Kind Cotton Publishing",
    buyLinks: [
      {
        label: "Buy on Amazon",
        url: "https://www.amazon.com/Said-Hugs-kid-guide-consent/dp/B0DY38D93G?tag=kimberlykin0e-20",
        primary: true,
      },
      {
        label: "Softcover at Kind Cotton",
        url: "https://kindcotton.com/products/i-said-no-to-hugs-book",
      },
    ],
  },
  {
    slug: "body-safety-for-young-children",
    title: "Body Safety for Young Children: Empowering Caring Adults",
    description:
      "The only book of its kind built to empower parents and teachers to protect children at home and at school — think \"What to Expect When You're Expecting\" for body safety education. An authentic, easy-to-read, and immediately implementable resource for anyone working to reduce the risk of child sexual abuse.",
    coverImage: "/images/books/book-body-safety-cover.jpg",
    byline: "By Kimberly King",
    audience: "For parents and teachers",
    format: "Paperback",
    year: "2023",
    isbn: "9781636501307",
    publisher: "Gryphon House",
    buyLinks: [
      {
        label: "Buy on Amazon",
        url: "https://www.amazon.com/Body-Safety-Young-Children-Empowering/dp/1636501303?tag=kimberlykin0e-20",
        primary: true,
      },
      {
        label: "Buy at Barnes & Noble",
        url: "https://www.barnesandnoble.com/w/body-safety-for-young-children-kimberly-king/1143446718",
      },
    ],
  },
];
