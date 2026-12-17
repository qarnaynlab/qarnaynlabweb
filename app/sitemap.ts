import type { MetadataRoute } from "next";
import { SITE_URL } from "./_site/seo";

// Last content change of each page.
const UPDATED = new Date("2026-11-28");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: UPDATED, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/smartverify`, lastModified: UPDATED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/harvestvalue`, lastModified: new Date("2026-12-17"), changeFrequency: "monthly", priority: 0.8 },
  ];
}
