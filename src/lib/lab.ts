/**
 * DevTom Lab: small products tested with a landing page and a waitlist before
 * any of them is built. Each entry is one experiment; adding a product is
 * adding an entry here. Copy must stay honest - say what is not built yet.
 */

export interface LabIntent {
  /** Sent with the signup; what the reader chose. */
  value: string;
  label: string;
}

/** One line in an example alert: a field that moved, or a new/removed item. */
export interface LabExampleChange {
  label: string;
  from?: string;
  to: string;
}

/**
 * A mock of what the product delivers, shown in the hero so the page shows a
 * thing rather than describing one. Always rendered with an "Example" label;
 * vendor names must be fictional.
 */
export interface LabExample {
  from: string;
  subject: string;
  intro: string;
  items: { vendor: string; plan: string; changes: LabExampleChange[] }[];
  footer: string;
}

export interface LabExperiment {
  slug: string;
  name: string;
  /** Status label shown on the page. */
  status: "Waitlist" | "Building" | "Closed";
  started: string;
  headline: string;
  subhead: string;
  problem: string[];
  steps: { title: string; body: string }[];
  audience: string[];
  price: { amount: string; period: string; includes: string };
  /** What is honestly not built yet. Shown on the page. */
  notYet: string;
  example?: LabExample;
  /** Asked on the form. The answer is the real signal, not the email. */
  intents: LabIntent[];
  /** Optional free-text prompt on the form. */
  detailPrompt?: string;
  seoTitle: string;
  seoDescription: string;
}

export const experiments: LabExperiment[] = [
  {
    slug: "pricewatch",
    name: "Pricewatch",
    status: "Waitlist",
    started: "2026-12-08",
    headline: "Know when a competitor changes its pricing.",
    subhead:
      "Pricewatch reads your competitors' pricing pages every week and emails you a plain-English note when a plan, price or limit changes.",
    problem: [
      "Competitors change prices quietly. A new tier appears, a free plan loses a limit, an annual discount grows. You find out from a lost deal or a customer email, weeks later.",
      "Checking by hand means remembering ten URLs, flipping monthly and annual toggles, and comparing against what you saw last time. Nobody keeps that up.",
    ],
    steps: [
      {
        title: "Add the pages",
        body: "Paste up to ten competitor pricing URLs. No integrations, no browser extension.",
      },
      {
        title: "We read them weekly",
        body: "Each page is captured in a US locale with the monthly toggle selected, then read into plans, prices and limits, so a currency or billing-period switch is not reported as a price change.",
      },
      {
        title: "You get the diff",
        body: "One email when something moved: which plan, old price, new price, the date, and a screenshot of the page as evidence. Nothing when nothing changed.",
      },
    ],
    audience: [
      "SaaS founders who set their own pricing",
      "Product marketers keeping a competitive sheet current",
      "Anyone who has been surprised by a competitor's new plan",
    ],
    price: {
      amount: "$19",
      period: "per month",
      includes: "10 competitor pages, checked weekly, unlimited alerts",
    },
    notYet:
      "Pricewatch is not built yet. The reading pipeline exists: it already tracks verified pricing for 1,500+ AI tools on intelligenttools.co. If enough people want it as a product, it ships within a month and the waitlist gets it first.",
    example: {
      from: "Pricewatch",
      subject: "2 competitors changed their pricing this week",
      intro: "Checked 10 pages on Monday 8 December. 2 changed since last week.",
      items: [
        {
          vendor: "Acme AI",
          plan: "acme.example/pricing",
          changes: [
            { label: "Pro", from: "$20/mo", to: "$25/mo" },
            { label: "Free plan", from: "50 credits", to: "20 credits" },
          ],
        },
        {
          vendor: "Quillbase",
          plan: "quillbase.example/pricing",
          changes: [
            { label: "New plan", to: "Team, $49/mo per 5 seats" },
            { label: "Annual discount", from: "15%", to: "25%" },
          ],
        },
      ],
      footer: "Screenshots of both pages, before and after, are attached.",
    },
    intents: [
      { value: "pay-19", label: "I would pay $19/month for this today" },
      { value: "pay-less", label: "Useful, but only at a lower price" },
      { value: "free-only", label: "I would use a free version" },
      { value: "curious", label: "Just curious" },
    ],
    detailPrompt: "Which competitors would you watch? (optional)",
    seoTitle: "Pricewatch - competitor pricing change alerts | DevTom Lab",
    seoDescription:
      "Get an email when a competitor changes its pricing page: plan, old price, new price and a screenshot. Weekly checks for up to 10 pages. Join the waitlist.",
  },
];

export function getExperiment(slug: string) {
  return experiments.find((experiment) => experiment.slug === slug);
}
