import { NextResponse } from "next/server";
import { deliver } from "@/lib/deliver";
import { getPreview, trades } from "@/lib/previews";

const clip = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

/** An owner asked to be called about the preview site we built for them. */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Neispravan zahtev." }, { status: 400 });
  }

  if (body.website) return NextResponse.json({ ok: true });

  const business = getPreview(clip(body.slug, 80));
  if (!business) return NextResponse.json({ error: "Nepoznat sajt." }, { status: 404 });

  const phone = clip(body.phone, 40);
  if (phone.replace(/\D/g, "").length < 6) {
    return NextResponse.json({ error: "Unesite broj telefona." }, { status: 400 });
  }
  const name = clip(body.name, 120);

  const result = await deliver({
    subject: `[sajt:${business.slug}] zeli sajt - ${phone}`,
    replyTo: "hello@devtom.co",
    text: [
      `Firma: ${business.name} (${trades[business.trade].label}, ${business.city})`,
      `Preview: https://devtom.co/p/${business.slug}`,
      `Telefon: ${phone}`,
      `Ime: ${name || "-"}`,
      `Broj firme sa listinga: ${business.phone}`,
    ].join("\n"),
    fields: { firma: business.name, slug: business.slug, telefon: phone, ime: name },
  });

  if (result !== "sent") {
    return NextResponse.json(
      { error: "Slanje nije uspelo. Pozovite nas ili pokušajte ponovo kasnije." },
      { status: 502 },
    );
  }
  return NextResponse.json({ ok: true });
}
