import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      /* ── Allow all public crawlers ──────────────────────────── */
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",
          "/admin/",
          "/private/",
          "/*.json$"   /* avoid exposing raw data endpoints */
        ]
      },
      /* ── Googlebot – explicit full access ───────────────────── */
      {
        userAgent: "Googlebot",
        allow: ["/", "/_next/static/", "/images/"],
        disallow: ["/api/", "/admin/"]
      },
      /* ── Bingbot ────────────────────────────────────────────── */
      {
        userAgent: "Bingbot",
        allow: "/",
        disallow: ["/api/", "/admin/"]
      }
    ],
    sitemap: "https://jbtechconsultants.com/sitemap.xml",
    host: "https://jbtechconsultants.com"
  };
}
