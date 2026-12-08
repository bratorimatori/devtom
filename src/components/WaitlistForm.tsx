"use client";

import { useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import type { LabIntent } from "@/lib/lab";

const field =
  "w-full rounded-md border border-line bg-background px-4 py-3 text-sm text-foreground placeholder:text-faint transition-colors focus:border-accent focus:outline-none";

interface WaitlistFormProps {
  experiment: string;
  intents: LabIntent[];
  detailPrompt?: string;
}

/** Attribution from the landing URL. Read at submit time, client-side only. */
function attribution() {
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get("utm_source") ?? params.get("ref") ?? "",
    medium: params.get("utm_medium") ?? "",
    campaign: params.get("utm_campaign") ?? "",
    referrer: document.referrer,
  };
}

export default function WaitlistForm({ experiment, intents, detailPrompt }: WaitlistFormProps) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError(null);

    const data = Object.fromEntries(new FormData(event.currentTarget));
    const origin = attribution();

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...origin, experiment }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Something went wrong.");
      // Counted in Vercel Web Analytics next to the page views, so the
      // conversion rate per source is readable in one place.
      track("waitlist_signup", {
        experiment,
        intent: String(data.intent ?? ""),
        source: origin.source || "direct",
      });
      setState("sent");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Something went wrong.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-lg border border-line bg-surface p-8">
        <p className="font-mono text-xs tracking-[0.14em] text-accent uppercase">
          On the list
        </p>
        <h3 className="mt-4 text-xl font-medium tracking-tight">Thanks, you&apos;re in.</h3>
        <p className="mt-3 leading-relaxed text-muted">
          You&apos;ll get one email if this gets built, and one if it doesn&apos;t. Nothing
          else.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-line bg-surface p-8"
      noValidate
    >
      <div aria-hidden="true" className="absolute left-[-9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <fieldset>
        <legend className="mb-3 text-sm text-muted">Honestly, which is closest? *</legend>
        <div className="grid gap-2">
          {/* Nothing pre-selected: a default answer would be counted as intent. */}
          {intents.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-md border border-line bg-background px-4 py-3 text-sm transition-colors has-[:checked]:border-accent"
            >
              <input
                type="radio"
                name="intent"
                value={option.value}
                required
                className="h-4 w-4 accent-[var(--accent)]"
              />
              {option.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className="mb-2 block text-sm text-muted">Email *</span>
        <input
          name="email"
          type="email"
          required
          className={field}
          placeholder="you@company.com"
        />
      </label>

      {detailPrompt ? (
        <label className="mt-4 block">
          <span className="mb-2 block text-sm text-muted">{detailPrompt}</span>
          <textarea name="detail" rows={3} className={`${field} resize-y`} />
        </label>
      ) : null}

      {error ? (
        <p role="alert" className="mt-5 text-sm text-accent-soft">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-background transition-all hover:gap-3 hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-60"
      >
        {state === "sending" ? "Saving…" : "Join the waitlist"}
        {state === "sending" ? null : <span aria-hidden="true">&rarr;</span>}
      </button>

      <p className="mt-4 text-xs leading-relaxed text-faint">
        Your email is used only to tell you whether this gets built. No newsletter, no
        sharing. See the{" "}
        <a
          href="/privacy"
          className="text-muted underline underline-offset-2 transition-colors hover:text-accent"
        >
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
