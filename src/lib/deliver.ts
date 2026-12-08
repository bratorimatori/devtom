/**
 * Delivers a form submission to the DevTom inbox through whichever provider is
 * configured: Resend if RESEND_API_KEY is set, otherwise Formspree. Shared by
 * the enquiry form and the lab waitlists so both fail the same readable way.
 */

export const INBOX = process.env.INQUIRY_TO ?? "hello@devtom.co";

export type DeliveryResult = "sent" | "misconfigured" | "failed" | "unconfigured";

interface Delivery {
  subject: string;
  replyTo: string;
  /** Plain-text body for Resend. */
  text: string;
  /** Structured fields for Formspree, which renders them as a table. */
  fields: Record<string, unknown>;
}

export async function deliver({ subject, replyTo, text, fields }: Delivery): Promise<DeliveryResult> {
  const resendKey = process.env.RESEND_API_KEY;
  const formspree = process.env.FORMSPREE_ENDPOINT;

  // Misconfiguration should name itself. Handing an email address to fetch()
  // throws ERR_INVALID_URL deep in the stack, which tells an operator nothing.
  if (formspree && !URL.canParse(formspree)) {
    console.error(
      `FORMSPREE_ENDPOINT is not a URL. Expected https://formspree.io/f/xxxxxxxx ` +
        `(the endpoint from the form's Integration tab), got: ${formspree}. ` +
        `The destination email address is configured inside Formspree, not here.`,
    );
    return "misconfigured";
  }
  if (resendKey && !resendKey.startsWith("re_")) {
    console.error(`RESEND_API_KEY does not look like a Resend key (expected a re_ prefix).`);
    return "misconfigured";
  }

  try {
    if (resendKey) {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.INQUIRY_FROM ?? "DevTom site <onboarding@resend.dev>",
          to: [INBOX],
          reply_to: replyTo,
          subject,
          text,
        }),
      });
      if (!response.ok) throw new Error(await response.text());
      return "sent";
    }

    if (formspree) {
      const response = await fetch(formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        // _subject and _replyto are Formspree conventions: they set the
        // notification's subject line and make Reply go to the sender rather
        // than to Formspree. Without them every submission arrives looking alike.
        body: JSON.stringify({ _subject: subject, _replyto: replyTo, ...fields }),
      });
      if (!response.ok) throw new Error(await response.text());
      return "sent";
    }
  } catch (error) {
    console.error("Delivery failed:", error);
    return "failed";
  }

  // No provider configured: say so plainly rather than pretending it sent.
  console.error(
    "Submission received but no delivery provider is configured. " +
      "Set RESEND_API_KEY or FORMSPREE_ENDPOINT. Payload:\n" + text,
  );
  return "unconfigured";
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
