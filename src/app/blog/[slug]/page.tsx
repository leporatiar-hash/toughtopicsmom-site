import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import { blogPosts, getBlogPost } from "@/data/blog-posts";
import { formatPostDate } from "@/lib/format-date";
import { SITE_URL } from "@/lib/site";
import { PERSON_ID } from "@/lib/structured-data";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  return {
    title: post.seoTitle ? { absolute: post.seoTitle } : `${post.title} | Tough Topics Mom`,
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ["Kimberly King"],
      ...(post.heroImage && { images: [post.heroImage.src] }),
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Kimberly King",
      url: `${SITE_URL}/about`,
    },
    publisher: { "@type": "Person", "@id": PERSON_ID, name: "Kimberly King" },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    ...(post.heroImage && { image: `${SITE_URL}${post.heroImage.src}` }),
  };

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link href="/blog" className="text-sm font-medium text-brand-dark hover:text-accent">
        &larr; All posts
      </Link>
      <h1 className="mt-6 text-3xl font-bold leading-tight text-brand-dark sm:text-4xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-slate">
        By Kimberly King &middot;{" "}
        <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      </p>

      {post.heroImage && (
        <Image
          src={post.heroImage.src}
          alt={post.heroImage.alt ?? post.title}
          width={post.heroImage.width}
          height={post.heroImage.height}
          sizes="(min-width: 768px) 720px, 100vw"
          className="mt-8 w-full rounded-2xl"
          priority
        />
      )}

      {/* Body is sanitized at import time (whitelisted tags, no attributes
          besides href/src/alt/size) — see src/data/blog-posts.ts. */}
      <div className="blog-body mt-10" dangerouslySetInnerHTML={{ __html: post.body }} />

      <aside className="mt-14 flex items-center gap-5 rounded-2xl border border-gray-200 bg-cream p-6">
        <Image
          src="/images/kimberly-headshot.png"
          alt="Kimberly King"
          width={80}
          height={80}
          className="h-20 w-20 shrink-0 rounded-full object-cover"
        />
        <div>
          <p className="font-bold text-brand-dark">About Kimberly King</p>
          <p className="mt-1 text-sm text-slate">
            Author of the Mom&apos;s Choice Gold Award&ndash;winning <em>I Said No!</em>,
            a Darkness to Light certified facilitator, and a sexual assault crisis
            counselor with The Rowan Center.
          </p>
          <Link
            href="/about"
            className="mt-2 inline-block text-sm font-semibold text-brand-dark hover:text-accent"
          >
            More about Kimberly &rarr;
          </Link>
        </div>
      </aside>

      <div className="mt-16">
        <CtaBand
          heading="Want body safety help for your family?"
          buttonLabel="Explore Online Classes"
          href="/online-classes"
        />
      </div>
    </article>
  );
}
