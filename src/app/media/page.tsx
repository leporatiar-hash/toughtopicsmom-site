import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SHOW_MEDIA_PAGE } from "@/lib/launch";
import CopyButton from "@/components/CopyButton";
import Reveal from "@/components/Reveal";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import {
  BARK_REEL_URL,
  INTERVIEW_REQUEST_MAILTO,
  PRESS_EMAIL,
  bios,
  bookCovers,
  headshots,
  interviewGroups,
  latestInterview,
  mediaTopics,
  type PressAsset,
} from "@/lib/media-kit";

export const metadata: Metadata = {
  title: "Media & Press Kit: Kimberly King, Child Body Safety Expert",
  description:
    "Interview Kimberly King on Roblox grooming, sleepovers, forced hugs, cousin boundaries, and toddler consent. Bios, headshots, book covers, and press contact.",
  alternates: { canonical: "/media" },
};

const quickFacts = [
  "Author of I Said No!, a Mom's Choice Gold Award winner",
  "Darkness to Light (D2L.org) Certified Stewards of Children Facilitator",
  "Sexual Assault Crisis Counselor, The Rowan Center",
  "Bark Technology Content Matter Expert",
  "Saprea Community Educator",
  "Prevent Together Alliance Member",
  "MS in Education, Wheelock College",
  "Kindergarten teacher, mom of three, survivor",
  "Serves parents of kids 2-13",
  "Instagram reel with Bark Technologies on COCSA: 1M+ views",
];

function AssetGrid({ assets, fit }: { assets: PressAsset[]; fit: "cover" | "contain" }) {
  return (
    <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {assets.map((asset) => (
        <li
          key={asset.src}
          className="flex flex-col overflow-hidden rounded-sm border border-mist bg-white shadow-sm"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-cream">
            <Image
              src={asset.src}
              alt={`Kimberly King press image: ${asset.label}`}
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
              className={fit === "cover" ? "object-cover object-top" : "object-contain p-4"}
              style={{
                ...(asset.cropY && { objectPosition: `50% ${asset.cropY}` }),
                ...(asset.zoom && {
                  transform: `scale(${asset.zoom.scale})`,
                  transformOrigin: asset.zoom.origin,
                }),
              }}
            />
          </div>
          <div className="flex flex-1 items-center justify-between gap-3 p-4">
            <div>
              <p className="font-serif text-charcoal">{asset.label}</p>
              <p className="text-xs text-slate">
                {asset.dimensions} px{asset.note ? ` · ${asset.note}` : ""}
              </p>
            </div>
            <a
              href={asset.src}
              download
              className="shrink-0 rounded-full bg-navy px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-charcoal"
            >
              Download
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function MediaPage() {
  if (!SHOW_MEDIA_PAGE) notFound();
  return (
    <div className="bg-cream">
      {/* Hero */}
      <section className="bg-navy px-6 py-16 text-white sm:px-10">
        <Reveal className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <span className="font-script text-xl text-navy-pale">✦ Media &amp; Press Kit</span>
            <h1 className="mt-2 font-serif text-4xl font-black leading-tight sm:text-5xl">
              Interview Kimberly King, the Tough Topics Mom
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
              Child body safety educator, author, and kindergarten teacher who
              turns the topics parents dread into calm, practical scripts. Available
              for TV, radio, podcasts, and print.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={INTERVIEW_REQUEST_MAILTO}
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:scale-105 hover:shadow-md"
              >
                Request an Interview
              </a>
              <a
                href="#downloads"
                className="rounded-full border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-white"
              >
                Download Headshots
              </a>
            </div>
          </div>
          <div className="relative mx-auto h-64 w-52 overflow-hidden rounded-sm shadow-lg md:h-80 md:w-64">
            <Image
              src="/images/kimberly-headshot.png"
              alt="Kimberly King, child body safety educator and author"
              fill
              priority
              sizes="256px"
              className="object-cover"
              style={{ objectPosition: "40% 15%" }}
            />
          </div>
        </Reveal>
      </section>

      {/* Latest interview */}
      <section className="bg-accent-dark px-6 py-12 text-white sm:px-10">
        <Reveal className="mx-auto grid max-w-6xl gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <p className="font-script text-2xl">✦ Just in! As seen on TV</p>
            <h2 className="mt-2 font-serif text-3xl font-black leading-tight sm:text-5xl">
              {latestInterview.title}
            </h2>
            <p className="mt-4 text-lg font-medium">
              {latestInterview.outlet} · {latestInterview.date}
            </p>
            <a
              href={latestInterview.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block rounded-full bg-white px-7 py-3 font-semibold text-charcoal transition-all duration-200 hover:scale-105 hover:shadow-md"
            >
              See the Story on FOX Rochester &rarr;
            </a>
          </div>
          <div className="rounded-sm bg-white p-6 text-charcoal shadow-lg sm:p-8">
            <p className="font-serif text-xl font-bold">
              Kimberly&rsquo;s 5 sleepover rules
            </p>
            <ol className="mt-4 space-y-3">
              {latestInterview.tips.map((tip, index) => (
                <li key={tip} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </section>

      {/* Quick facts */}
      <div className="bg-charcoal px-6 py-5 sm:px-10">
        <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-2">
          {quickFacts.map((fact) => (
            <li key={fact} className="text-sm text-white">
              <span className="text-white/60">✦ </span>
              {fact}
            </li>
          ))}
        </ul>
      </div>

      {/* Topics */}
      <section className="px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy-mid">
              Story Angles
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
              Topics Kimberly Speaks On
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mediaTopics.map((topic, index) => (
              <Reveal key={topic.title} delay={Math.min(index, 3) * 0.08}>
                <article className="h-full rounded-sm border-t-[3px] border-navy-mid bg-white p-6 shadow-sm">
                  <h3 className="font-serif text-xl text-charcoal">{topic.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate">{topic.angle}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate">
            See also{" "}
            <Link
              href="/speaking"
              className="font-semibold text-navy underline underline-offset-4 hover:text-navy-mid"
            >
              speaking topics
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Interviews */}
      <section id="interviews" className="bg-white px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy-mid">
              Watch, Listen &amp; Read
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
              Past Interviews &amp; Features
            </h2>
          </Reveal>
          <YouTubeEmbed
            videoId="hqB6RrR5HaI"
            title="Kimberly King on the Bark podcast: 9 Red Flags Every Parent Needs to Know About Grooming"
            className="mx-auto mt-10 max-w-3xl"
          />
          <p className="mt-6 text-center text-sm text-slate">
            <a
              href={BARK_REEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline underline-offset-4 hover:text-navy-mid"
            >
              Watch the Instagram reel on COCSA (1M+ views)
            </a>
          </p>
          <div className="mt-12 grid gap-10 lg:grid-cols-3">
            {interviewGroups.map((group) => (
              <div key={group.heading}>
                <h3 className="font-serif text-xl text-charcoal">{group.heading}</h3>
                <ul className="mt-4 divide-y divide-mist border-t border-mist">
                  {group.items.map((item) => (
                    <li key={item.url} className="py-4">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate">
                        {item.outlet} · {item.year}
                      </p>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 block font-semibold text-navy underline underline-offset-4 hover:text-navy-mid"
                      >
                        {item.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bios */}
      <section className="bg-navy-pale px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy-mid">
              Copy &amp; Paste
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
              Ready-to-Use Bios
            </h2>
          </Reveal>
          <div className="mt-8 space-y-5">
            {bios.map((bio) => (
              <Reveal key={bio.id}>
                <div className="rounded-sm bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-lg text-charcoal">{bio.label}</h3>
                    <CopyButton text={bio.text} label="Copy bio" />
                  </div>
                  <div className="mt-3 space-y-3 leading-relaxed text-slate">
                    {bio.text.split("\n\n").map((paragraph) => (
                      <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="px-6 py-16 sm:px-10">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-navy-mid">
              Downloads
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-charcoal sm:text-4xl">
              Headshots &amp; Book Covers
            </h2>
            <p className="mt-3 max-w-2xl text-slate">
              Free to use with editorial coverage of Kimberly King. Please credit
              &ldquo;Courtesy of Kimberly King.&rdquo;
            </p>
          </Reveal>
          <h3 className="mt-10 font-serif text-xl text-charcoal">Headshots &amp; Photos</h3>
          <AssetGrid assets={headshots} fit="cover" />
          <h3 className="mt-12 font-serif text-xl text-charcoal">Book Covers</h3>
          <AssetGrid assets={bookCovers} fit="contain" />
        </div>
      </section>

      {/* Press contact */}
      <section className="bg-navy px-6 py-12 sm:px-10">
        <Reveal className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              Press Contact
            </h2>
            <p className="mt-2 text-white/70">
              On deadline? Email{" "}
              <a
                href={`mailto:${PRESS_EMAIL}`}
                className="font-semibold text-white underline underline-offset-4"
              >
                {PRESS_EMAIL}
              </a>{" "}
              with your outlet, angle, and deadline.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap items-center justify-center gap-3">
            <a
              href={INTERVIEW_REQUEST_MAILTO}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-navy transition-all duration-200 hover:scale-105 hover:shadow-md"
            >
              Request an Interview
            </a>
            <CopyEmail />
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function CopyEmail() {
  return (
    <span className="rounded-full bg-white/10 p-1 [&_button]:border-white/40 [&_button]:text-white [&_button:hover]:bg-white [&_button:hover]:text-navy">
      <CopyButton text={PRESS_EMAIL} label="Copy email" />
    </span>
  );
}
