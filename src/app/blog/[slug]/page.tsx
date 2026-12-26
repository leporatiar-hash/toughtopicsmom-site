import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import EmailSignup from "@/components/EmailSignup";
import FaqSection from "@/components/FaqSection";
import { blogAnswers } from "@/data/blog-answers";
import { blogPosts, getBlogPost } from "@/data/blog-posts";
import { formatPostDate } from "@/lib/format-date";
import { SHOW_EMAIL_SIGNUP } from "@/lib/launch";
import { SITE_URL } from "@/lib/site";
import { ORG_ID, PERSON_ID } from "@/lib/structured-data";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

// Many migrated Wix descriptions are the first ~500 characters of the post
// body. Fall back to the Quick Answer, clipped to what Google shows.
function metaDescription(slug: string, description: string) {
  if (description.length <= 165) return description;
  const source = blogAnswers[slug]?.quickAnswer ?? description;
  if (source.length <= 160) return source;
  return `${source.slice(0, 155).replace(/\s+\S*$/, "")}…`;
}

export function generateMetadata({ params }: Props): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  const path = `/blog/${post.slug}`;
  const description = metaDescription(post.slug, post.description);
  return {
    title: post.seoTitle ? { absolute: post.seoTitle } : `${post.title} | Tough Topics Mom`,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description,
      publishedTime: post.date,
      ...(post.updatedDate && { modifiedTime: post.updatedDate }),
      authors: ["Kimberly King"],
      ...(post.heroImage && { images: [post.heroImage.src] }),
    },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();
  const answers = blogAnswers[post.slug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: answers?.quickAnswer ?? post.description,
    datePublished: post.date,
    ...(post.updatedDate && { dateModified: post.updatedDate }),
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Kimberly King",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Tough Topics Mom",
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo-mark.png` },
    },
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
        {post.updatedDate && (
          <>
            {" "}&middot; Updated{" "}
            <time dateTime={post.updatedDate}>
              {new Date(`${post.updatedDate}T00:00:00Z`).toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </>
        )}
      </p>

      {answers?.quickAnswer && (
        <aside
          aria-label="Quick answer"
          className="mt-6 rounded-sm border-l-[3px] border-navy-mid bg-navy-pale/60 px-5 py-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-navy-mid">
            Quick Answer
          </p>
          <p className="mt-2 leading-relaxed text-charcoal">{answers.quickAnswer}</p>
        </aside>
      )}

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

      {answers?.faqs && answers.faqs.length > 0 && (
        <FaqSection
          faqs={answers.faqs}
          eyebrow="Quick Questions"
          heading="Parents Also Ask"
          className="mt-14"
        />
      )}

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

      {SHOW_EMAIL_SIGNUP && (
        <EmailSignup source={`blog:${post.slug}`} className="mt-16" />
      )}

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
