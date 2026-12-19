import JsonLd from "@/components/JsonLd";
import type { Faq } from "@/lib/faqs";
import { faqJsonLd } from "@/lib/structured-data";

// Visible FAQ accordion + matching FAQPage JSON-LD. Google only honors FAQ
// markup when the same Q&A text is on the page, so the two always travel
// together.
export default function FaqSection({
  faqs,
  eyebrow = "Parents Ask",
  heading = "Questions Parents Ask Me Most",
  className = "",
}: {
  faqs: Faq[];
  eyebrow?: string;
  heading?: string;
  className?: string;
}) {
  if (faqs.length === 0) return null;

  return (
    <section className={className} aria-labelledby="faq-heading">
      <JsonLd data={faqJsonLd(faqs)} />
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy-mid">
        {eyebrow}
      </p>
      <h2
        id="faq-heading"
        className="mt-2 font-serif text-3xl font-bold text-charcoal sm:text-4xl"
      >
        {heading}
      </h2>
      <div className="mt-8 divide-y divide-mist rounded-sm border border-mist bg-white">
        {faqs.map((faq) => (
          <details key={faq.question} className="group px-5 py-4 sm:px-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h3 className="font-serif text-lg text-charcoal">{faq.question}</h3>
              <span
                aria-hidden
                className="mt-1 shrink-0 text-xl leading-none text-navy-mid transition-transform duration-200 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-slate">{faq.answer}</p>
            {faq.link && (
              <a
                href={faq.link.href}
                {...(faq.link.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="mt-3 inline-block text-sm font-semibold text-navy underline underline-offset-4 hover:text-navy-mid"
              >
                {faq.link.label} &rarr;
              </a>
            )}
          </details>
        ))}
      </div>
    </section>
  );
}
