import type { Metadata } from "next";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import OnlineClassCard from "@/components/OnlineClassCard";
import { classes } from "@/data/classes";
import { classesFaqs } from "@/lib/faqs";
import { coursesJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Online Body Safety Classes for Parents & Kids | Tough Topics Mom",
  description:
    "Not sure what to say about private parts, playing doctor, or cousins? Start with Kimberly King's free body safety class for parents, then classes for kids.",
  alternates: { canonical: "/online-classes" },
};

export default function OnlineClassesPage() {
  const publishedClasses = classes.filter((classItem) => classItem.published);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
      <JsonLd data={coursesJsonLd} />
      <Reveal>
        <h1 className="text-center text-4xl font-bold text-brand-dark sm:text-5xl">
          Online Body Safety Classes
        </h1>
        <p className="mt-4 text-center text-gray-600">
          Self-paced body safety education for parents, kids, and families.
          Start with the free class.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {publishedClasses.map((classItem, index) => (
          <Reveal key={classItem.slug} delay={index * 0.1}>
            <div id={classItem.slug} className="h-full">
              <OnlineClassCard classItem={classItem} />
            </div>
          </Reveal>
        ))}
      </div>

      {classesFaqs.length > 0 && (
        <Reveal className="mx-auto mt-20 max-w-3xl">
          <FaqSection faqs={classesFaqs} />
        </Reveal>
      )}
    </div>
  );
}
