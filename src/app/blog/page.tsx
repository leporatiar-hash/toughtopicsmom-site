import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";
import { blogPosts } from "@/data/blog-posts";
import { formatPostDate } from "@/lib/format-date";
import { socialLinks } from "@/lib/socials";

export const metadata: Metadata = {
  title: "Blog | Tough Topics Mom",
  description:
    "Body safety and child sexual abuse prevention articles for parents from Kimberly King, the Tough Topics Mom.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <Reveal>
        <h1 className="text-center text-4xl font-bold text-brand-dark sm:text-5xl">
          Blog
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-gray-600">
          Practical body safety and prevention guidance for parents.
        </p>
      </Reveal>

      <Reveal className="mt-10">
        <a
          href={socialLinks.substack}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col items-center gap-4 rounded-2xl bg-gradient-to-br from-brand to-brand-dark px-6 py-8 text-center text-white shadow-lg sm:flex-row sm:justify-between sm:px-8 sm:text-left"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-brand-light">
              New writing on Substack
            </p>
            <h2 className="mt-1 text-2xl font-bold">The Blind Spot</h2>
            <p className="mt-2 max-w-md text-brand-light">
              Kimberly&apos;s newsletter on keeping kids safe. Subscribe to get
              new posts in your inbox.
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-accent px-6 py-3 font-semibold transition-all duration-200 group-hover:scale-105 group-hover:bg-accent-dark">
            Read The Blind Spot &rarr;
          </span>
        </a>
      </Reveal>

      <h2 className="mt-14 text-2xl font-bold text-brand-dark">From the archive</h2>

      <ul className="mt-6 grid gap-8 sm:grid-cols-2">
        {blogPosts.map((post, index) => (
          <li key={post.slug}>
            <Reveal delay={Math.min(index, 4) * 0.05} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                {post.heroImage && (
                  <div className="relative aspect-[16/9] overflow-hidden bg-cream">
                    <Image
                      src={post.heroImage.src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 430px, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <time dateTime={post.date} className="text-xs uppercase tracking-wide text-slate">
                    {formatPostDate(post.date)}
                  </time>
                  <h2 className="mt-2 text-xl font-bold text-brand-dark group-hover:text-accent">
                    {post.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm text-gray-600">
                    {post.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
