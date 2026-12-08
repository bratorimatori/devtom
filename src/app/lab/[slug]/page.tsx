import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ExampleAlert from "@/components/ExampleAlert";
import WaitlistForm from "@/components/WaitlistForm";
import { experiments, getExperiment } from "@/lib/lab";

export const dynamicParams = false;

export function generateStaticParams() {
  return experiments.map((experiment) => ({ slug: experiment.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/lab/[slug]">): Promise<Metadata> {
  const experiment = getExperiment((await params).slug);
  if (!experiment) return {};
  const url = `https://devtom.co/lab/${experiment.slug}`;
  return {
    title: experiment.seoTitle,
    description: experiment.seoDescription,
    alternates: { canonical: url },
    openGraph: { title: experiment.seoTitle, description: experiment.seoDescription, url },
  };
}

export default async function ExperimentPage({ params }: PageProps<"/lab/[slug]">) {
  const experiment = getExperiment((await params).slug);
  if (!experiment) notFound();

  return (
    <article className="mx-auto max-w-5xl">
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-[1fr_minmax(0,420px)]">
        <div className="min-w-0">
          <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-faint uppercase">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {experiment.name} &middot; {experiment.status}
          </p>
          <h1 className="mt-6 text-4xl leading-[1.1] font-medium tracking-tight text-balance sm:text-5xl">
            {experiment.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{experiment.subhead}</p>
          {/* The form sits below the hero and the copy; give every width a way down. */}
          <a
            href="#waitlist"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-background transition-all hover:gap-3 hover:bg-accent-soft"
          >
            Join the waitlist <span aria-hidden="true">&darr;</span>
          </a>
        </div>
        {experiment.example ? <ExampleAlert example={experiment.example} /> : null}
      </div>

      <div className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-[1fr_minmax(0,380px)]">
        <div>
          <section>
            <h2 className="text-xl font-medium tracking-tight">The problem</h2>
            {experiment.problem.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-medium tracking-tight">How it works</h2>
            <ol className="mt-6 grid gap-6">
              {experiment.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="font-mono text-sm text-accent">0{index + 1}</span>
                  <div>
                    <h3 className="font-medium">{step.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-12">
            <h2 className="text-xl font-medium tracking-tight">Who it is for</h2>
            <ul className="mt-4 grid gap-2 text-muted">
              {experiment.audience.map((who) => (
                <li key={who} className="flex gap-3">
                  <span className="text-accent" aria-hidden="true">&ndash;</span>
                  {who}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 rounded-lg border border-line-bright p-6">
            <p className="font-mono text-xs tracking-[0.14em] text-faint uppercase">
              Status, honestly
            </p>
            <p className="mt-3 leading-relaxed text-muted">{experiment.notYet}</p>
          </section>
        </div>

        <aside id="waitlist" className="scroll-mt-24 md:sticky md:top-24 md:self-start">
          <div className="mb-4">
            <p className="text-3xl font-medium tracking-tight">
              {experiment.price.amount}{" "}
              <span className="text-base font-normal text-muted">{experiment.price.period}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{experiment.price.includes}</p>
          </div>
          <WaitlistForm
            experiment={experiment.slug}
            intents={experiment.intents}
            detailPrompt={experiment.detailPrompt}
          />
        </aside>
      </div>
    </article>
  );
}
