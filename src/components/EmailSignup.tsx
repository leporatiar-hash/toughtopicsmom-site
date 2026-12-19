"use client";

import { useId, useState, type FormEvent } from "react";
import { leadMagnet } from "@/lib/lead-magnet";

type Status = "idle" | "loading" | "success" | "error";

// Lead-magnet email signup. Posts to /api/subscribe, which forwards to
// MailerLite, Kit, Brevo or a webhook depending on env vars.
//   variant="light": cream card for page bodies (homepage, blog posts)
//   variant="dark":  for the charcoal footer
export default function EmailSignup({
  source,
  variant = "light",
  className = "",
}: {
  /** Where the signup happened, passed to the provider (e.g. "footer"). */
  source: string;
  variant?: "light" | "dark";
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const id = useId();
  const dark = variant === "dark";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("loading");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.get("email"),
          firstName: form.get("firstName"),
          company: form.get("company"),
          source,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  const input = `w-full rounded-full border px-4 py-3 text-sm transition-shadow focus:outline-none focus:ring-2 ${
    dark
      ? "border-white/20 bg-white/10 text-white placeholder:text-white/50 focus:ring-navy-light"
      : "border-mist bg-white text-charcoal placeholder:text-slate/60 focus:border-navy-mid focus:ring-navy-pale"
  }`;

  return (
    <div
      className={`grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-center md:gap-10 ${
        dark ? "" : "rounded-sm border border-mist bg-white p-6 shadow-sm sm:p-10"
      } ${className}`}
    >
      <div>
        <p
          className={`text-xs font-medium uppercase tracking-[0.2em] ${
            dark ? "text-navy-light" : "text-navy-mid"
          }`}
        >
          {leadMagnet.eyebrow}
        </p>
        <h2
          className={`mt-2 text-balance font-serif text-2xl font-bold leading-snug sm:text-3xl ${
            dark ? "text-white" : "text-charcoal"
          }`}
        >
          {leadMagnet.title}
        </h2>
        <p className={`mt-2 font-script text-xl ${dark ? "text-white/90" : "text-navy"}`}>
          {leadMagnet.subtitle}
        </p>
        <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-white/70" : "text-slate"}`}>
          {leadMagnet.description}
        </p>
      </div>

      <div aria-live="polite">
        {status === "success" ? (
          <p
            className={`rounded-sm p-5 text-sm leading-relaxed ${
              dark ? "bg-white/10 text-white" : "bg-navy-pale text-charcoal"
            }`}
          >
            <span className="mr-1">✦</span>
            {leadMagnet.successMessage}
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <label htmlFor={`${id}-name`} className="sr-only">
                First name
              </label>
              <input
                id={`${id}-name`}
                name="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="First name"
                className={input}
              />
              <label htmlFor={`${id}-email`} className="sr-only">
                Email address
              </label>
              <input
                id={`${id}-email`}
                name="email"
                type="email"
                required
                autoComplete="email"
                inputMode="email"
                placeholder="Email address"
                className={input}
              />
            </div>
            {/* Honeypot: hidden from people and screen readers. */}
            <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <input name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] hover:shadow-md disabled:cursor-wait disabled:opacity-70 disabled:hover:scale-100 ${
                dark ? "bg-white text-navy" : "bg-navy text-white hover:bg-charcoal"
              }`}
            >
              {status === "loading" && (
                <span
                  aria-hidden
                  className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                />
              )}
              {status === "loading" ? "Sending…" : leadMagnet.buttonLabel}
            </button>
            {status === "error" && (
              <p role="alert" className={`text-sm ${dark ? "text-[#FF9A8C]" : "text-accent-dark"}`}>
                {error}
              </p>
            )}
            <p className={`text-xs ${dark ? "text-white/50" : "text-slate/80"}`}>
              {leadMagnet.privacyNote}
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
