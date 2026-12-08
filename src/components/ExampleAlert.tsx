import type { LabExample } from "@/lib/lab";

/**
 * A static mock of the alert email a Lab product would send. Labelled as an
 * example on the card itself, so a screenshot of the page cannot pass it off
 * as real data.
 */
export default function ExampleAlert({ example }: { example: LabExample }) {
  return (
    <figure className="m-0 min-w-0">
      <div className="overflow-hidden rounded-lg border border-line-bright bg-background shadow-[0_12px_40px_-12px_rgba(13,27,42,0.18)]">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-surface px-5 py-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{example.subject}</p>
            <p className="mt-0.5 font-mono text-xs text-faint">From: {example.from}</p>
          </div>
          <span className="shrink-0 rounded-full border border-line-bright px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-faint uppercase">
            Example
          </span>
        </div>

        <div className="px-5 py-5">
          <p className="text-sm text-muted">{example.intro}</p>

          <ul className="mt-5 grid gap-4">
            {example.items.map((item) => (
              <li key={item.vendor} className="rounded-md border border-line p-4">
                <div className="flex min-w-0 items-baseline justify-between gap-3">
                  <p className="shrink-0 font-medium">{item.vendor}</p>
                  <p className="min-w-0 truncate font-mono text-xs text-faint">{item.plan}</p>
                </div>
                <dl className="mt-3 grid gap-2 text-sm">
                  {item.changes.map((change) => (
                    <div key={change.label} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <dt className="text-muted">{change.label}</dt>
                      <dd className="m-0 text-right font-mono text-[13px]">
                        {change.from ? (
                          <>
                            <s className="text-faint">{change.from}</s>
                            <span className="mx-1.5 text-faint" aria-label="changed to">
                              &rarr;
                            </span>
                          </>
                        ) : null}
                        <span className="font-medium text-accent">{change.to}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>

          <p className="mt-5 text-xs text-faint">{example.footer}</p>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-faint">
        What an alert looks like. Vendors and figures are made up.
      </figcaption>
    </figure>
  );
}
