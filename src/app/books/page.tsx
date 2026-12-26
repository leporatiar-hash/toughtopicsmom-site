import type { Metadata } from "next";
import Link from "next/link";
import BookCard from "@/components/BookCard";
import LogoStrip from "@/components/LogoStrip";
import TestimonialSection from "@/components/TestimonialSection";
import { books } from "@/lib/books";
import { sitePressMentions } from "@/lib/press";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import { booksJsonLd } from "@/lib/structured-data";
import FaqSection from "@/components/FaqSection";
import { booksFaqs } from "@/lib/faqs";

export const metadata: Metadata = {
  title: {
    absolute:
      "Body Safety Books for Kids: I Said No! & I Said No to Hugs!",
  },
  description:
    "Award-winning picture books that teach kids consent, private parts rules, and secrets vs. surprises without scaring them, plus a guide for parents and teachers.",
  alternates: { canonical: "/books" },
};

export default function BooksPage() {
  const [featuredBook, ...otherBooks] = books;

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <JsonLd data={booksJsonLd} />
      <Reveal>
        <h1 className="text-center text-4xl font-bold text-brand-dark sm:text-5xl">
          Body Safety Books for Kids &amp; Grown-Ups
        </h1>
      </Reveal>

      <Reveal className="mt-12">
        <div id={featuredBook.slug}>
          <BookCard book={featuredBook} />
        </div>
      </Reveal>

      <Reveal className="mt-16">
        <TestimonialSection limit={3} />
      </Reveal>

      <div className="mt-16 flex flex-col gap-8">
        {otherBooks.map((book, index) => (
          <Reveal key={book.slug} delay={index * 0.1}>
            <div id={book.slug}>
              <BookCard book={book} />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-gray-200 bg-cream p-6 text-center">
        <h2 className="text-xl font-bold text-brand-dark">Bulk Discounts</h2>
        <p className="mx-auto mt-2 max-w-2xl text-gray-600">
          When you order more than 25 copies of <em>I Said No!</em>, you
          qualify for 40% off your order, plus shipping. Contact me at{" "}
          <a
            href="mailto:kimberly@toughtopicsmom.com"
            className="font-medium text-brand-dark underline hover:text-accent"
          >
            kimberly@toughtopicsmom.com
          </a>{" "}
          for more information about bulk sales, discounts, and donations.
        </p>
      </div>

      <p className="mt-8 text-center text-sm italic text-slate">
        Please NOTE: As an Amazon Associate, I earn from qualifying purchases.
      </p>

      {booksFaqs.length > 0 && (
        <Reveal className="mt-16">
          <FaqSection faqs={booksFaqs} heading="Questions About the Books" />
        </Reveal>
      )}

      <Reveal className="mt-16 rounded-2xl bg-gradient-to-br from-brand to-brand-dark px-6 py-12 text-center text-white shadow-lg">
        <h2 className="text-2xl font-bold">Want to share your story?</h2>
        <p className="mx-auto mt-4 max-w-xl text-brand-light">
          I&apos;m writing my next book with Gryphon House on keeping kids
          safe online, and I want it built on real stories from real
          parents. Fill out the form and share your story to be considered.
        </p>
        <Link
          href="/share-your-story"
          className="mt-6 inline-block rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-accent-dark hover:shadow-md"
        >
          Share Your Story &rarr;
        </Link>
      </Reveal>

      <Reveal className="mt-16 border-t border-gray-200 pt-12">
        <LogoStrip heading="As Seen On" mentions={sitePressMentions} />
      </Reveal>
    </div>
  );
}
