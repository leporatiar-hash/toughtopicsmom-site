import { SHOW_MEDIA_PAGE } from "@/lib/launch";

export type NavLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Speaking", href: "/speaking" },
  { label: "Books", href: "/books" },
  { label: "Share Your Story", href: "/share-your-story" },
  { label: "Online Classes", href: "/online-classes" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// Extra links shown only in the footer (the header row is full at lg widths).
export const footerLinks: NavLink[] = SHOW_MEDIA_PAGE
  ? [{ label: "Media & Press Kit", href: "/media" }]
  : [];
