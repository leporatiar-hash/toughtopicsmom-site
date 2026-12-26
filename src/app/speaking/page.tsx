import type { Metadata } from "next";
import Image from "next/image";
import Card from "@/components/Card";
import ContactForm from "@/components/ContactForm";
import LogoStrip from "@/components/LogoStrip";
import Reveal from "@/components/Reveal";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import { BARK_REEL_URL } from "@/lib/media-kit";
import { speakingPressMentions, spokenAtMentions } from "@/lib/press";
import { bookingOptions } from "@/lib/speaking-booking-options";
import { speakingTopics } from "@/lib/speaking-topics";

// Booking options come as {title, priceLabel} only — the photos are fixed
// per card position (Keynote, Workshop & Staff Training, Panelist).
const bookingOptionVisuals: {
  src: string;
  alt: string;
  ratio: "4/5" | "4/3";
  fit?: "cover" | "contain";
  position: string;
}[] = [
  {
    // Near-square promo graphic with baked-in text — contain instead of
    // cover so the text overlay isn't cropped at the edges.
    src: "/images/kimberly-keynote-graphic.jpg",
    alt: "Kimberly King presenting a keynote on stage",
    ratio: "4/5",
    fit: "contain",
    position: "center",
  },
  {
    src: "/images/kimberly-workshop.jpg",
    alt: "Three teachers holding Kimberly King's body safety books at a staff training workshop",
    ratio: "4/5",
    position: "top",
  },
  {
    src: "/images/kimberly-panelist.jpg",
    alt: "Kimberly King on a panel with five other authors and educators holding children's safety books",
    ratio: "4/3",
    position: "top",
  },
];

export const metadata: Metadata = {
  title: "Book Kimberly King: Child Abuse Prevention Speaker & Trainer",
  description:
    "Keynotes, staff trainings, and panels on body safety, grooming red flags, child-on-child abuse, and daycare policies for schools, conferences, and parents.",
  alternates: { canonical: "/speaking" },
};

export default function SpeakingPage() {
  return (
    <div>
      <section className="bg-gradient-to-b from-brand-light/40 to-white px-4 py-16 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-10 lg:flex-row lg:items-center">
          <Reveal className="flex-1">
            <h1 className="text-4xl font-bold text-brand-dark sm:text-5xl">
              Child Sexual Abuse Prevention Speaker and Educator
            </h1>
            <p className="mt-4 text-xl font-medium text-gray-700">
              Training for schools, parents and organizations in Fairfield
              County, Connecticut, and beyond
            </p>
            <p className="mt-4 text-xl font-semibold italic text-brand-dark">
              Empowered Adults. Protected Kids.
            </p>
            <p className="mt-4 text-lg font-medium text-gray-700">
              Body safety and sexual abuse prevention are possible when
              safe adults are empowered to reduce risk, implement real
              strategies, and protect the children in their care.
            </p>
            <p className="mt-4 text-gray-600">
              Kimberly King helps parents, caregivers, early childhood
              educators, and program directors move from fear to
              preparedness — building the policies, training, and
              everyday practices that keep kids safer, at home and in
              the programs that serve them.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto w-full max-w-sm flex-1">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl shadow-sm">
              <Image
                src="/images/kimberly-red-shirt-stage.jpg"
                alt="Kimberly King on stage speaking to an audience"
                fill
                style={{ objectPosition: "top" }}
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-brand-dark sm:text-4xl">
            Speaking Topics That Drive Impact
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {speakingTopics.map((topic, index) => (
            <Reveal key={topic.title} delay={(index % 3) * 0.1}>
              <div className="h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                <h3 className="font-bold text-brand-dark">{topic.title}</h3>
                <p className="mt-2 text-sm text-gray-600">
                  {topic.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-gray-600">
          Each session is customized to your audience — parents,
          educators, clinicians, or mixed groups — so attendees leave
          with clear, actionable steps.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-brand-dark sm:text-4xl">
            Workshops in Action
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-center text-gray-600">
            From preschools and daycares to elementary schools — anywhere
            young children are in someone else&rsquo;s care — Kimberly&rsquo;s
            staff workshops open up an honest, non-taboo conversation
            with teachers and caregivers: how often abuse happens, how
            to recognize the warning signs, and how to respond. Programs
            leave with real policies and everyday practices, not just a
            one-time training.
          </p>
        </Reveal>
        <Reveal
          delay={0.1}
          className="mt-10 flex flex-col items-center gap-8 lg:flex-row"
        >
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-sm lg:w-1/2">
            <Image
              src="/images/kimberly-preschool-workshop.jpg"
              alt="Kimberly King leading a body safety workshop with preschool teachers gathered around a table"
              fill
              className="object-cover"
            />
          </div>
          <blockquote className="lg:w-1/2">
            <p className="text-lg text-gray-700">
              &ldquo;You did an amazing job! The workshop did exactly what
              I anticipated…Open up a dialogue with the teachers. Not
              treating this as taboo. And educating them on how frequent
              this happens and how serious it is. You covered all of
              that. There were a lot of conversations that happened
              after you left and the next day. Even at our CPR training
              yesterday, teachers were still talking about it. I want to
              thank you again for such an incredible, eye-opening,
              imperative workshop! I can&rsquo;t thank you enough!&rdquo;
            </p>
            <footer className="mt-4 text-sm font-semibold text-brand-dark">
              Maria Hillman
              <span className="font-normal text-gray-500">
                {" "}
                — Director, Saint Aloysius Catholic Preschool
              </span>
            </footer>
          </blockquote>
        </Reveal>
      </section>

      <section className="bg-gradient-to-b from-brand-light/40 to-white px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center text-3xl font-bold text-brand-dark sm:text-4xl">
              Book Kimberly For Your Event
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {bookingOptions.map((option, index) => {
              const visual = bookingOptionVisuals[index] ?? bookingOptionVisuals[0];
              return (
                <Reveal key={option.title} delay={index * 0.1}>
                  <Card
                    image={visual.src}
                    imageAlt={visual.alt}
                    imageRatio={visual.ratio}
                    imageFit={visual.fit}
                    imagePosition={visual.position}
                    title={option.title}
                    price={option.priceLabel}
                    cta={{ label: "Inquire", href: "#contact" }}
                  />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <Reveal>
          <h2 className="text-center text-3xl font-bold text-brand-dark sm:text-4xl">
            Watch Kimberly In Action
          </h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            The Bark Technologies Podcast: 9 Red Flags Every Parent Needs to
            Know About Grooming
          </p>
          <YouTubeEmbed
            videoId="hqB6RrR5HaI"
            title="Kimberly King on the Bark Technologies Podcast: 9 Red Flags Every Parent Needs to Know About Grooming"
            className="mx-auto mt-10 max-w-3xl"
          />
          <p className="mt-6 text-center text-sm text-gray-500">
            <a
              href={BARK_REEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand-dark underline hover:text-accent"
            >
              Watch the Instagram reel on COCSA (1M+ views)
            </a>
          </p>
        </Reveal>
      </section>

      <section className="px-4 py-16 sm:px-6">
        <Reveal className="mx-auto max-w-5xl space-y-12">
          <LogoStrip heading="As Seen On" mentions={speakingPressMentions} />
          <LogoStrip heading="Kimberly Has Spoken At" mentions={spokenAtMentions} />
        </Reveal>
      </section>

      <section id="contact" className="bg-gradient-to-b from-brand-light/40 to-white px-4 py-16 sm:px-6">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="text-center text-3xl font-bold text-brand-dark sm:text-4xl">
            Let&rsquo;s Bring This Conversation to Your Organization
          </h2>
          <p className="mt-4 text-center text-gray-600">
            Fill out the form below and Kimberly will follow up to
            discuss your event, audience, and how she can help.
          </p>
          <div className="mt-10 rounded-2xl bg-white p-6 shadow-md sm:p-8">
            <ContactForm showEventType />
          </div>
        </Reveal>
      </section>

      <div className="bg-gradient-to-br from-brand to-brand-dark px-4 py-10 text-center sm:px-6">
        <p className="text-lg font-semibold italic text-white">
          Empowered Adults. Protected Kids.
        </p>
      </div>
    </div>
  );
}
