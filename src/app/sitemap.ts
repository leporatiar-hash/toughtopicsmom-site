import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { SHOW_MEDIA_PAGE } from "@/lib/launch";
import { SITE_URL } from "@/lib/site";

// Rebuilt on every deploy: new blog posts in src/data/blog-posts.ts and new
// pages listed below show up automatically.
const STATIC_PAGES: {
  path: string;
  changeFrequency: "weekly" | "monthly" | "yearly";
  priority: number;
}[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/books", changeFrequency: "monthly", priority: 0.9 },
  { path: "/online-classes", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/speaking", changeFrequency: "monthly", priority: 0.8 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/media", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/share-your-story", changeFrequency: "yearly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = blogPosts.reduce(
    (latest, post) => {
      const date = post.updatedDate ?? post.date;
      return date > latest ? date : latest;
    },
    "",
  );

  return [
    ...STATIC_PAGES.filter((p) => SHOW_MEDIA_PAGE || p.path !== "/media").map(({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path}`,
      // Only pages whose content tracks the blog get a lastmod; a fake
      // per-deploy date would teach Google to ignore the field.
      ...((path === "" || path === "/blog") && { lastModified: latestPost }),
      changeFrequency,
      priority,
    })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.updatedDate ?? post.date,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
