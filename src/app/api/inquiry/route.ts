import { NextResponse } from "next/server";
import { deliver, isEmail } from "@/lib/deliver";

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  budget?: string;
  message?: string;
  nda?: boolean;
  /** Honeypot: real people never fill this in. */
  website?: string;
};

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Silently accept bot submissions so they don't retry with a real-looking one.
  if (body.website) return NextResponse.json({ ok: true });

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const message = body.message?.trim() ?? "";
  const company = body.company?.trim() ?? "";
  const budget = body.budget?.trim() ?? "";

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Name, email and a description are all required." },
      { status: 400 },
    );
  }
  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }
  if (message.length > 5000) {
    return NextResponse.json(
      { error: "That description is too long — 5000 characters max." },
      { status: 400 },
    );
  }

  const text = [
    `Name:     ${name}`,
    `Email:    ${email}`,
    `Company:  ${company || "—"}`,
    `Budget:   ${budget || "—"}`,
    `NDA:      ${body.nda ? "requested" : "no"}`,
    "",
    message,
  ].join("\n");

  const result = await deliver({
    subject: `New enquiry — ${name}${company ? ` (${company})` : ""}`,
    replyTo: email,
    text,
    fields: { name, email, company, budget, nda: body.nda, message },
  });

  if (result === "sent") return NextResponse.json({ ok: true });
  if (result === "misconfigured") {
    return NextResponse.json(
      { error: "The contact form is misconfigured. Please email hello@devtom.co." },
      { status: 503 },
    );
  }
  if (result === "failed") {
    return NextResponse.json(
      { error: "Couldn't send that. Please email hello@devtom.co directly." },
      { status: 502 },
    );
  }

  // No provider configured: deliver() has logged the payload.
  return NextResponse.json(
    { error: "The contact form isn't connected yet. Please email hello@devtom.co." },
    { status: 503 },
  );
}
