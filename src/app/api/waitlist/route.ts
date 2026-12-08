import { NextResponse } from "next/server";
import { deliver, isEmail } from "@/lib/deliver";
import { getExperiment } from "@/lib/lab";

interface Payload {
  experiment?: string;
  email?: string;
  intent?: string;
  detail?: string;
  /** Attribution, read client-side from the landing URL and referrer. */
  source?: string;
  medium?: string;
  campaign?: string;
  referrer?: string;
  /** Honeypot: real people never fill this in. */
  website?: string;
}

const clip = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true });

  const experiment = getExperiment(clip(body.experiment, 60));
  if (!experiment || experiment.status === "Closed") {
    return NextResponse.json({ error: "That waitlist is not open." }, { status: 404 });
  }

  const email = clip(body.email, 200);
  if (!isEmail(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }

  const intentValue = clip(body.intent, 40);
  const intent = experiment.intents.find((option) => option.value === intentValue);
  if (!intent) {
    return NextResponse.json(
      { error: "Pick the option closest to how you feel about it." },
      { status: 400 },
    );
  }

  const detail = clip(body.detail, 2000);
  const source = clip(body.source, 80) || "direct";
  const medium = clip(body.medium, 80);
  const campaign = clip(body.campaign, 80);
  const referrer = clip(body.referrer, 300);

  // One line per field so the inbox can be tallied by eye or by a filter.
  const text = [
    `Experiment: ${experiment.slug}`,
    `Email:      ${email}`,
    `Intent:     ${intent.value} (${intent.label})`,
    `Source:     ${source}${medium ? ` / ${medium}` : ""}${campaign ? ` / ${campaign}` : ""}`,
    `Referrer:   ${referrer || "-"}`,
    "",
    detail || "(no detail)",
  ].join("\n");

  const result = await deliver({
    subject: `[lab:${experiment.slug}] ${intent.value} - ${email} (${source})`,
    replyTo: email,
    text,
    fields: {
      experiment: experiment.slug,
      email,
      intent: intent.value,
      source,
      medium,
      campaign,
      referrer,
      detail,
    },
  });

  if (result === "sent") return NextResponse.json({ ok: true });
  return NextResponse.json(
    { error: "Couldn't save that. Please email hello@devtom.co instead." },
    { status: result === "failed" ? 502 : 503 },
  );
}
