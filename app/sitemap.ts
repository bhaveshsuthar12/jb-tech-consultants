import type { MetadataRoute } from "next";
import { servicesData } from "./data/servicesData";

const BASE_URL = "https://jbtechconsultants.com";

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

type SitemapEntry = {
  url: string;
  lastModified: Date;
  changeFrequency: ChangeFreq;
  priority: number;
};

/*
  Service priority map – high-search-volume services get higher priority
  so Google allocates crawl budget accordingly.
*/
const SERVICE_PRIORITY: Record<string, number> = {
  "mining-exploration":             0.95,
  "soil-testing":                   0.95,
  "diamond-core-drilling-services": 0.95,
  "geotechnical-surveys":           0.90,
  "mineral-testing":                0.90,
  "ground-water-surveys":           0.85,
  "land-surveys":                   0.85,
  "structural-consultancy":         0.85,
  "raw-material-testing":           0.80,
  "infrastructure-agriculture":     0.80,
  "food-testing":                   0.75
};

/* Use a fixed date so the sitemap is stable between builds */
const LAST_UPDATED = new Date("2026-11-29T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  /* ── Homepage (highest priority) ─────────────────────────────── */
  const homeRoute: SitemapEntry[] = [
    {
      url: BASE_URL,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0
    }
  ];

  /* ── Core homepage sections ───────────────────────────────────── */
  const sectionRoutes: SitemapEntry[] = [
    { url: `${BASE_URL}/#services`,   priority: 0.90, changeFrequency: "weekly",  lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#quote`,      priority: 0.85, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#location`,   priority: 0.80, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#about`,      priority: 0.75, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#reviews`,    priority: 0.70, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#industries`, priority: 0.65, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#why-us`,     priority: 0.65, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#process`,    priority: 0.60, changeFrequency: "monthly", lastModified: LAST_UPDATED },
    { url: `${BASE_URL}/#gallery`,    priority: 0.55, changeFrequency: "monthly", lastModified: LAST_UPDATED }
  ];

  /* ── Service detail pages (dynamic) ──────────────────────────── */
  const serviceRoutes: SitemapEntry[] = servicesData.map((svc) => ({
    url: `${BASE_URL}/services/${svc.slug}`,
    lastModified: LAST_UPDATED,
    changeFrequency: "monthly" as ChangeFreq,
    priority: SERVICE_PRIORITY[svc.slug] ?? 0.80
  }));

  return [...homeRoute, ...sectionRoutes, ...serviceRoutes];
}
