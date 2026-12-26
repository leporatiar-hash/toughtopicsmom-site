import Image from "next/image";
import type { Book } from "@/lib/books";

export default function BookCard({ book }: { book: Book }) {
  // Only show buy buttons that have a real URL — buyLinks without one (e.g.
  // Bookshop.org, Signed Copy, Retail before those links exist) stay hidden.
  const buyLinks = book.buyLinks.filter((link) => !!link.url);
  const primaryLink = buyLinks.find((link) => link.primary) ?? buyLinks[0];
  const secondaryLinks = buyLinks.filter((link) => link !== primaryLink);

  const details = [
    book.ageRange ?? book.audience,
    book.format,
    [book.publisher, book.year].filter(Boolean).join(", "),
    book.isbn && `ISBN ${book.isbn}`,
  ].filter(Boolean);

  return (
    <article
      className={`flex flex-col gap-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg sm:flex-row ${
        book.featured ? "sm:p-10" : ""
      }`}
    >
      <div className="relative mx-auto shrink-0 sm:mx-0">
        <div
          className={`relative aspect-[2/3] overflow-hidden rounded-lg bg-brand-light/40 ${
            book.featured ? "w-52" : "w-40"
          }`}
        >
          {book.coverImage ? (
            <Image
              src={book.coverImage}
              alt={book.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-center text-sm text-brand-dark">
              Cover coming soon
            </div>
          )}
        </div>
        {book.badge && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow">
            {book.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col">
        <h2
          className={`font-bold text-brand-dark ${
            book.featured ? "text-2xl sm:text-3xl" : "text-xl"
          }`}
        >
          {book.title}
        </h2>
        {book.byline && (
          <p className="mt-1 font-medium text-gray-700">{book.byline}</p>
        )}
        {details.length > 0 && (
          <p className="mt-1 text-sm text-gray-500">{details.join(" · ")}</p>
        )}
        <p className="mt-3 flex-1 text-gray-600">{book.description}</p>

        {book.bulkOrderNote && (
          <p className="mt-3 text-sm text-gray-500">{book.bulkOrderNote}</p>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-4">
          {primaryLink && (
            <a
              href={primaryLink.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-white transition-all duration-200 hover:scale-105 hover:bg-accent-dark hover:shadow-md"
            >
              {primaryLink.label}
            </a>
          )}
          {secondaryLinks.map((link) => (
            <a
              key={link.label}
              href={link.url ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-brand-dark underline hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
