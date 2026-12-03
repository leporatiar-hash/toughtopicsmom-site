import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { SITE_URL } from "@/lib/site";

const STATIC_PAGES = [
  "",
  "/about",
  "/speaking",
  "/books",
  "/online-classes",
  "/share-your-story",
  "/contact",
  "/blog",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...STATIC_PAGES.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...blogPosts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: post.date,
    })),
  ];
}
