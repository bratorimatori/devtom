"use client";

import { useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";

const field =
  "w-full rounded-md border border-line bg-background px-4 py-3 text-base text-foreground placeholder:text-faint focus:border-accent focus:outline-none";

/** "Leave your number" for the owner. Calls are how trades do business here. */
export default function InterestForm({ slug }: { slug: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError(null);
    const data = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const response = await fetch("/api/preview-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, slug }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Nešto nije u redu. Pokušajte ponovo.");
      track("preview_interest", { slug });
      setState("sent");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Nešto nije u redu. Pokušajte ponovo.");
      setState("idle");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-lg border border-line bg-background p-6">
        <p className="text-lg font-semibold">Hvala, javljamo se uskoro.</p>
        <p className="mt-2 text-muted">Pozvaćemo vas na broj koji ste ostavili, obično isti ili sledeći radni dan.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Vaš broj telefona</span>
        <input name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="06x xxx xxxx" className={field} />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium">Ime (nije obavezno)</span>
        <input name="name" type="text" autoComplete="name" className={field} />
      </label>
      {/* Honeypot, hidden from people. */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full rounded-md bg-accent px-5 py-3.5 text-base font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "Šaljem..." : "Pozovite me"}
      </button>
    </form>
  );
}
