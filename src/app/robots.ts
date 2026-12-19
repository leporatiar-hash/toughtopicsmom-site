import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Search and AI-answer crawlers are named explicitly so it's unambiguous that
// they may index the site (and cite it). Training-only crawlers fall under
// the "*" rule; add a disallow for them here if Kimberly ever wants to opt out.
const NAMED_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...NAMED_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/studio", "/api/"],
      })),
      { userAgent: "*", allow: "/", disallow: ["/studio", "/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
