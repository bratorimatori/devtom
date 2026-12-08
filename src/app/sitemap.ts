import type { MetadataRoute } from "next";
import { experiments } from "@/lib/lab";

const SITE = "https://devtom.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE, lastModified, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${SITE}/lab`, lastModified, changeFrequency: "weekly", priority: 0.5 },
    ...experiments
      .filter((experiment) => experiment.status !== "Closed")
      .map((experiment) => ({
        url: `${SITE}/lab/${experiment.slug}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      })),
  ];
}
