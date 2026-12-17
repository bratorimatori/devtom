import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InterestForm from "@/components/preview/InterestForm";
import TradeIcon from "@/components/preview/TradeIcon";
import { businesses, defaultAreas, dialable, getPreview, offer, trades } from "@/lib/previews";

export const dynamicParams = false;

export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({ params }: PageProps<"/p/[slug]">): Promise<Metadata> {
  const business = getPreview((await params).slug);
  if (!business) return {};
  return {
    title: `${business.name}: ${trades[business.trade].label}, ${business.city} (primer sajta)`,
    description: trades[business.trade].subhead(business.city),
    alternates: { canonical: null },
  };
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-500" aria-hidden="true">
      {"★★★★★".slice(0, Math.round(rating))}
      <span className="text-black/15">{"★★★★★".slice(Math.round(rating))}</span>
    </span>
  );
}

export default async function PreviewPage({ params }: PageProps<"/p/[slug]">) {
  const business = getPreview((await params).slug);
  if (!business) notFound();

  const trade = trades[business.trade];
  const areas = business.areas ?? defaultAreas[business.city] ?? [business.city];
  const tel = `tel:${dialable(business.phone)}`;
  const viber = business.viber === false ? null : `viber://chat?number=${encodeURIComponent(dialable(business.phone))}`;
  const mapsQuery = encodeURIComponent([business.name, business.address ?? business.city].join(", "));
  const year = new Date().getFullYear();

  const callButton =
    "inline-flex items-center justify-center gap-2 rounded-md bg-[var(--t-accent)] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[var(--t-accent-strong)]";
  const viberButton =
    "inline-flex items-center justify-center gap-2 rounded-md border border-[#7360f2] px-6 py-3.5 text-base font-semibold text-[#59267c] transition-colors hover:bg-[#7360f2]/10";

  return (
    <div className={`${trade.themeClass} flex flex-1 flex-col text-[var(--t-ink)]`}>
      {/* The proposal notice. Never removed on a preview: it is what keeps a
          customer from mistaking this for the firm's own site. */}
      <div className="bg-[#0d1b2a] px-5 py-2.5 text-center text-[13px] leading-snug text-white/85">
        <strong className="font-semibold text-white">Primer sajta.</strong>{" "}
        {business.sample
          ? "Izmišljena firma, za prikaz kako sajt izgleda."
          : `Ovaj sajt je DevTom napravio kao predlog za ${business.name}. Nije zvanični sajt firme.`}{" "}
        <a href="#ponuda" className="font-semibold text-white underline underline-offset-2">
          Šta dobijate
        </a>
      </div>

      <header className="border-b border-black/10 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[var(--t-accent)] font-display text-lg font-bold text-white">
              {initials(business.name)}
            </span>
            <span className="min-w-0">
              <span className="block truncate font-display text-lg font-bold leading-tight">{business.name}</span>
              <span className="block truncate text-sm text-black/55">
                {trade.label} · {business.city}
              </span>
            </span>
          </div>
          <a href={tel} className="hidden shrink-0 font-semibold text-[var(--t-accent)] sm:block">
            {business.phone}
          </a>
        </div>
      </header>

      <main className="flex-1 bg-white">
        {/* Hero */}
        <section className="bg-[var(--t-tint)]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-14 md:grid-cols-[1fr_minmax(0,360px)] md:py-20">
            <div className="min-w-0">
              <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                {trade.headline(business.city)}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-black/70">{trade.subhead(business.city)}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={tel} className={callButton}>
                  Pozovite {business.phone}
                </a>
                {viber && (
                  <a href={viber} className={viberButton}>
                    Pišite na Viber
                  </a>
                )}
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-black/70">
                {business.rating && (
                  <li className="flex items-center gap-1.5">
                    <Stars rating={business.rating} />
                    <span>
                      <strong className="text-[var(--t-ink)]">{business.rating.toFixed(1).replace(".", ",")}</strong>
                      {business.reviews ? ` (${business.reviews} Google recenzija)` : " na Google-u"}
                    </span>
                  </li>
                )}
                {business.since && <li>Radimo od {business.since}.</li>}
                <li>{business.city} i okolina</li>
              </ul>
            </div>

            <aside className="min-w-0 rounded-xl bg-white p-6 shadow-sm ring-1 ring-black/5">
              <p className="text-sm font-semibold uppercase tracking-wider text-black/50">Kontakt</p>
              <a href={tel} className="mt-3 block font-display text-2xl font-bold text-[var(--t-accent)]">
                {business.phone}
              </a>
              <dl className="mt-5 space-y-4 text-sm">
                {business.hours && (
                  <div>
                    <dt className="text-black/50">Radno vreme</dt>
                    <dd className="mt-0.5 font-medium">{business.hours}</dd>
                  </div>
                )}
                {business.address && (
                  <div>
                    <dt className="text-black/50">Adresa</dt>
                    <dd className="mt-0.5 font-medium">{business.address}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-black/50">Dolazimo u</dt>
                  <dd className="mt-0.5 font-medium">{areas.join(", ")}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>

        {/* Services */}
        <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">Usluge</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trade.services.map((service) => (
              <div key={service.title} className="rounded-xl border border-black/10 p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--t-tint)] text-[var(--t-accent)]">
                  <TradeIcon name={service.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{service.title}</h3>
                <p className="mt-2 leading-relaxed text-black/65">{service.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Process */}
        <section className="bg-[#f6f7f9]">
          <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
            <h2 className="font-display text-3xl font-bold tracking-tight">Kako radimo</h2>
            <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {trade.process.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--t-accent)] font-bold text-white">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-lg font-semibold">{step.title}</span>
                    <span className="mt-1 block leading-relaxed text-black/65">{step.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight">Česta pitanja</h2>
          <div className="mt-8 divide-y divide-black/10 border-y border-black/10">
            {trade.faq.map((item) => (
              <details key={item.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                  {item.q}
                  <span className="text-2xl leading-none text-[var(--t-accent)] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 leading-relaxed text-black/65">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="bg-[var(--t-accent)] text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-3xl font-bold tracking-tight">Pozovite nas</h2>
              <p className="mt-2 text-white/80">
                {business.hours ? `${business.hours}. ` : ""}
                <a href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`} className="underline underline-offset-2" target="_blank" rel="noopener">
                  Pogledajte nas na mapi
                </a>
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={tel} className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3.5 text-base font-semibold text-[var(--t-accent)]">
                {business.phone}
              </a>
              {viber && (
                <a href={viber} className="inline-flex items-center justify-center rounded-md border border-white/60 px-6 py-3.5 text-base font-semibold text-white">
                  Viber
                </a>
              )}
            </div>
          </div>
        </section>

        <footer className="border-b border-black/10 px-5 py-6 text-center text-sm text-black/50">
          © {year} {business.name} · {trade.label} · {business.city}
        </footer>

        {/* The offer, in DevTom's own colours so it reads as separate from the site. */}
        <section id="ponuda" className="scroll-mt-4 bg-surface px-5 py-16 text-foreground md:py-20">
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-[1fr_minmax(0,360px)]">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">Predlog od DevTom-a</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">
                {business.sample ? "Ovako bi izgledao sajt vaše firme." : `Sajt za ${business.name} je spreman.`}
              </h2>
              <p className="mt-4 max-w-xl leading-relaxed text-muted">
                Kada vas neko traži na Google-u, ovaj sajt mu kaže čime se bavite, gde radite i kako da vas pozove. Sve gore
                je već popunjeno, a pre objavljivanja ubacujemo vaše fotografije i menjamo šta god želite.
              </p>
              <p className="mt-8 font-display text-4xl font-semibold">{offer.price}</p>
              <p className="mt-1 text-muted">
                {offer.priceNote}. Posle toga {offer.renewal}.
              </p>
              <ul className="mt-6 space-y-2.5">
                {offer.includes.map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed">
                    <span className="mt-0.5 text-accent">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="min-w-0 rounded-lg border border-line bg-background p-6">
              <p className="text-lg font-semibold">Zainteresovani ste?</p>
              <p className="mb-5 mt-1 text-sm text-muted">Ostavite broj i pozvaćemo vas. Bez obaveze.</p>
              <InterestForm slug={business.slug} />
            </div>
          </div>
        </section>
      </main>

      {/* Mobile: call and Viber always within reach. */}
      <div className="sticky bottom-0 z-40 flex gap-2 border-t border-black/10 bg-white/95 p-3 backdrop-blur sm:hidden">
        <a href={tel} className={`${callButton} flex-1 px-4 py-3`}>
          Pozovite
        </a>
        {viber && (
          <a href={viber} className={`${viberButton} flex-1 px-4 py-3`}>
            Viber
          </a>
        )}
      </div>
    </div>
  );
}
