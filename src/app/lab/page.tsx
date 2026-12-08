import type { Metadata } from "next";
import Link from "next/link";
import { experiments } from "@/lib/lab";

export const metadata: Metadata = {
  title: "DevTom Lab - small products, tested before they are built",
  description:
    "Small software products from DevTom. Each one starts as a page and a waitlist, and only gets built if enough people want it.",
  alternates: { canonical: "https://devtom.co/lab" },
};

export default function LabIndex() {
  return (
    <div className="mx-auto max-w-4xl">
      <p className="font-mono text-xs tracking-[0.18em] text-faint uppercase">Lab</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight text-balance sm:text-5xl">
        Small products, tested before they are built.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        Each idea starts as a page and a waitlist. If enough people say they would use it,
        it gets built in weeks, not months. If not, the page says so.
      </p>

      <ul className="mt-12 grid gap-4">
        {experiments.map((experiment) => (
          <li key={experiment.slug}>
            <Link
              href={`/lab/${experiment.slug}`}
              className="block rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-medium tracking-tight">{experiment.name}</h2>
                <span className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
                  {experiment.status}
                </span>
              </div>
              <p className="mt-2 text-muted">{experiment.headline}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
