import { NextResponse } from "next/server";

// Server-side email signup for <EmailSignup>. Keeps the provider API key off
// the client and avoids CORS. Pick a provider with env vars (see
// .env.example):
//
//   EMAIL_PROVIDER = mailerlite | kit | brevo | webhook
//   EMAIL_API_KEY  = provider API key/token        (mailerlite, kit, brevo)
//   EMAIL_LIST_ID  = MailerLite group ID / Kit form ID / Brevo list ID
//   EMAIL_WEBHOOK_URL = any URL that accepts a JSON POST (webhook mode, e.g.
//                       Zapier/Make, or a provider's form endpoint)

type Signup = { email: string; firstName: string; source: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function subscribe({ email, firstName, source }: Signup): Promise<Response> {
  const provider = process.env.EMAIL_PROVIDER?.toLowerCase();
  const apiKey = process.env.EMAIL_API_KEY ?? "";
  const listId = process.env.EMAIL_LIST_ID ?? "";
  const json = { "Content-Type": "application/json", Accept: "application/json" };

  switch (provider) {
    case "mailerlite":
      return fetch("https://connect.mailerlite.com/api/subscribers", {
        method: "POST",
        headers: { ...json, Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          email,
          fields: { name: firstName || undefined },
          groups: listId ? [listId] : undefined,
        }),
      });

    case "kit": {
      // Kit v4: create (or update) the subscriber, then add them to the form
      // so the form's incentive email / sequence fires.
      const headers = { ...json, "X-Kit-Api-Key": apiKey };
      const created = await fetch("https://api.kit.com/v4/subscribers", {
        method: "POST",
        headers,
        body: JSON.stringify({ email_address: email, first_name: firstName || undefined }),
      });
      if (!created.ok || !listId) return created;
      return fetch(`https://api.kit.com/v4/forms/${listId}/subscribers`, {
        method: "POST",
        headers,
        body: JSON.stringify({ email_address: email, referrer: source }),
      });
    }

    case "brevo":
      return fetch("https://api.brevo.com/v3/contacts", {
        method: "POST",
        headers: { ...json, "api-key": apiKey },
        body: JSON.stringify({
          email,
          attributes: firstName ? { FIRSTNAME: firstName } : undefined,
          listIds: listId ? [Number(listId)] : undefined,
          updateEnabled: true,
        }),
      });

    case "webhook":
      return fetch(process.env.EMAIL_WEBHOOK_URL ?? "", {
        method: "POST",
        headers: json,
        body: JSON.stringify({ email, firstName, source }),
      });

    default:
      throw new Error("not-configured");
  }
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real people never fill the hidden "company" field. Pretend it
  // worked so bots don't retry.
  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: true });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const firstName = String(body.firstName ?? "").trim().slice(0, 80);
  const source = String(body.source ?? "website").slice(0, 80);

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  try {
    const res = await subscribe({ email, firstName, source });
    if (!res.ok) {
      console.error(
        `[subscribe] ${process.env.EMAIL_PROVIDER} responded ${res.status}: ${await res.text()}`,
      );
      return NextResponse.json(
        { error: "Something went wrong on our end. Please try again." },
        { status: 502 },
      );
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    const notConfigured = error instanceof Error && error.message === "not-configured";
    console.error("[subscribe]", notConfigured ? "EMAIL_PROVIDER is not set" : error);
    return NextResponse.json(
      {
        error: notConfigured
          ? "Signups aren't open just yet. Please check back soon."
          : "Something went wrong on our end. Please try again.",
      },
      { status: notConfigured ? 503 : 502 },
    );
  }
}
