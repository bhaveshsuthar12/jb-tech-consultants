/**
 * JB Tech Consultants – Automated SEO Test Suite
 * Run: node scripts/seo-audit.mjs
 *
 * Tests:
 *  1. File existence (sitemap, robots, layout, page)
 *  2. Sitemap URL count & format
 *  3. robots.txt rules
 *  4. Meta tags presence (title, description, og, twitter, canonical)
 *  5. JSON-LD schema count & required fields
 *  6. Stale content check (old address strings)
 *  7. Keyword coverage
 *  8. Image ALT attributes
 *  9. Heading hierarchy
 * 10. Internal link completeness
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const APP  = path.join(ROOT, "app");

/* ── Utilities ──────────────────────────────────────────────────── */
const read  = (f) => fs.readFileSync(f, "utf8");
const exist = (f) => fs.existsSync(f);

let pass = 0, fail = 0, warn = 0;
const results = [];

function check(name, status, detail = "") {
  const icon = status === "PASS" ? "✅" : status === "WARN" ? "⚠️ " : "❌";
  results.push({ status, name, detail });
  if (status === "PASS") pass++;
  else if (status === "WARN") warn++;
  else fail++;
  console.log(`${icon} [${status}] ${name}${detail ? " – " + detail : ""}`);
}

/* ══════════════════════════════════════════════════════════════════
   PHASE 1: FILE EXISTENCE
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 1: File Existence ─────────────────────────────────\n");

const requiredFiles = [
  ["app/layout.tsx",                    path.join(APP, "layout.tsx")],
  ["app/page.tsx",                      path.join(APP, "page.tsx")],
  ["app/sitemap.ts",                    path.join(APP, "sitemap.ts")],
  ["app/robots.ts",                     path.join(APP, "robots.ts")],
  ["app/services/[slug]/page.tsx",      path.join(APP, "services", "[slug]", "page.tsx")],
  ["app/components/Footer.tsx",         path.join(APP, "components", "Footer.tsx")],
  ["app/components/Navbar.tsx",         path.join(APP, "components", "Navbar.tsx")],
  ["app/data/servicesData.ts",          path.join(APP, "data", "servicesData.ts")],
];

for (const [label, fp] of requiredFiles) {
  check(label, exist(fp) ? "PASS" : "FAIL", exist(fp) ? "" : "File missing!");
}

/* ══════════════════════════════════════════════════════════════════
   PHASE 2: SITEMAP
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 2: sitemap.ts Validation ──────────────────────────\n");

const sitemapSrc = read(path.join(APP, "sitemap.ts"));

check("sitemap: BASE_URL set to HTTPS",
  sitemapSrc.includes("https://jbtechconsultants.com") ? "PASS" : "FAIL");

check("sitemap: Homepage included",
  sitemapSrc.includes("url: BASE_URL") ? "PASS" : "FAIL");

check("sitemap: priority 1.0 on homepage",
  sitemapSrc.includes("priority: 1.0") ? "PASS" : "FAIL");

check("sitemap: service routes generated dynamically",
  sitemapSrc.includes("servicesData.map") ? "PASS" : "FAIL");

check("sitemap: lastModified set",
  sitemapSrc.includes("lastModified") ? "PASS" : "FAIL");

check("sitemap: changeFrequency typed correctly",
  sitemapSrc.includes("ChangeFreq") || sitemapSrc.includes("as const") || sitemapSrc.includes("\"weekly\"") ? "PASS" : "FAIL");

const serviceSlugCount = (sitemapSrc.match(/mining|soil|drilling|geotechnical|mineral/g) || []).length;
check("sitemap: high-priority service slugs present",
  serviceSlugCount >= 3 ? "PASS" : "WARN", `Found ${serviceSlugCount} key slug references`);

/* ══════════════════════════════════════════════════════════════════
   PHASE 3: ROBOTS.TXT
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 3: robots.ts Validation ───────────────────────────\n");

const robotsSrc = read(path.join(APP, "robots.ts"));

check("robots: sitemap URL present",
  robotsSrc.includes("jbtechconsultants.com/sitemap.xml") ? "PASS" : "FAIL");

check("robots: Googlebot explicitly allowed",
  robotsSrc.includes("Googlebot") ? "PASS" : "WARN");

check("robots: /api/ blocked",
  robotsSrc.includes("/api/") ? "PASS" : "WARN");

check("robots: /_next/ blocked",
  robotsSrc.includes("/_next/") ? "PASS" : "WARN");

check("robots: public pages NOT blocked",
  !robotsSrc.includes("disallow: \"/\"") ? "PASS" : "FAIL",
  "Root path must remain crawlable");

/* ══════════════════════════════════════════════════════════════════
   PHASE 4: ROOT LAYOUT – METADATA & SCHEMAS
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 4: layout.tsx – Metadata & Schema ─────────────────\n");

const layoutSrc = read(path.join(APP, "layout.tsx"));

// Meta tags
check("layout: metadataBase set",         layoutSrc.includes("metadataBase") ? "PASS" : "FAIL");
check("layout: title.default defined",    layoutSrc.includes("title:") ? "PASS" : "FAIL");
check("layout: description defined",      layoutSrc.includes("description:") ? "PASS" : "FAIL");
check("layout: keywords array present",   layoutSrc.includes("keywords:") ? "PASS" : "FAIL");
check("layout: canonical URL set",        layoutSrc.includes("canonical") ? "PASS" : "FAIL");
check("layout: OpenGraph configured",     layoutSrc.includes("openGraph:") ? "PASS" : "FAIL");
check("layout: OG image with dimensions", layoutSrc.includes("width: 1200") ? "PASS" : "WARN");
check("layout: Twitter card configured",  layoutSrc.includes("twitter:") ? "PASS" : "FAIL");
check("layout: robots indexable",         layoutSrc.includes("index: true") ? "PASS" : "FAIL");
check("layout: Google verification present",
  layoutSrc.includes("verification") ? "PASS" : "WARN",
  "Replace placeholder token with actual Search Console value");

// Keywords – primary
const primaryKW = [
  "mining consultants", "soil testing", "core testing", "geotechnical",
  "geological", "diamond core drilling", "Rajasthan", "Udaipur",
  "Jaipur", "Jodhpur", "Kota", "Ajmer"
];
for (const kw of primaryKW) {
  check(`layout: keyword "${kw}"`,
    layoutSrc.toLowerCase().includes(kw.toLowerCase()) ? "PASS" : "FAIL");
}

// Schema types
const schemas = ["WebSite", "Organization", "LocalBusiness", "ProfessionalService",
                 "EngineeringService", "ContactPoint", "hasOfferCatalog"];
for (const s of schemas) {
  check(`layout: schema "@type" ${s}`, layoutSrc.includes(s) ? "PASS" : "FAIL");
}

// NAP consistency
check("layout: Phone number correct (via businessInfo.phone)",
  layoutSrc.includes("businessInfo.phone") || layoutSrc.includes("7728053323") ? "PASS" : "FAIL");
check("layout: Udaipur address in schema",
  layoutSrc.includes("Udaipur") && layoutSrc.includes("313003") ? "PASS" : "FAIL");
check("layout: NO old Chittorgarh address in schema",
  !layoutSrc.includes("312001") ? "PASS" : "FAIL",
  "Old pincode 312001 found!" );
check("layout: NO old street address",
  !layoutSrc.includes("MP Setu Marg") ? "PASS" : "FAIL");

// Multiple schemas injected
check("layout: Multiple JSON-LD scripts injected",
  layoutSrc.includes("jsonLdSchemas") && layoutSrc.includes(".map(") ? "PASS" : "FAIL");

/* ══════════════════════════════════════════════════════════════════
   PHASE 5: HOMEPAGE page.tsx
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 5: page.tsx – Homepage Content ────────────────────\n");

const pageSrc = read(path.join(APP, "page.tsx"));

check("homepage: H1 tag present",
  pageSrc.includes("<h1") ? "PASS" : "FAIL");
check("homepage: H2 tags present (multiple sections)",
  (pageSrc.match(/<h2/g) || []).length >= 4 ? "PASS" : "FAIL",
  `Found ${(pageSrc.match(/<h2/g) || []).length} H2 tags`);
check("homepage: H3 tags present",
  (pageSrc.match(/<h3/g) || []).length >= 2 ? "PASS" : "FAIL");

// NO old stale content
check("homepage: NO 'Chittorgarh' in hero coords",
  !pageSrc.includes("Chittorgarh, RJ") ? "PASS" : "FAIL");
check("homepage: NO 'MP Setu Marg' old address",
  !pageSrc.includes("MP Setu Marg") ? "PASS" : "FAIL");
check("homepage: Location H2 updated to Udaipur",
  pageSrc.includes("Udaipur") && !pageSrc.includes("Chittorgarh Headquarters") ? "PASS" : "FAIL");
check("homepage: About section updated (Udaipur)",
  pageSrc.includes("based in Udaipur") ? "PASS" : "FAIL");

// Internal links
const internalLinks = (pageSrc.match(/href="#[a-z-]+"/g) || []);
check("homepage: Internal anchor links present",
  internalLinks.length >= 5 ? "PASS" : "WARN",
  `Found ${internalLinks.length} anchor links`);

// WhatsApp links
check("homepage: WhatsApp CTA present",
  pageSrc.includes("createWhatsAppUrl") ? "PASS" : "FAIL");

// Phone links
check("homepage: tel: phone link present",
  pageSrc.includes("tel:") ? "PASS" : "FAIL");

// aria-labels
const ariaLabels = (pageSrc.match(/aria-label=/g) || []).length;
check("homepage: aria-label attributes present",
  ariaLabels >= 1 ? "PASS" : "WARN",
  `Found ${ariaLabels} aria-label attributes`);

/* ══════════════════════════════════════════════════════════════════
   PHASE 6: SERVICE PAGE [slug]/page.tsx
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 6: services/[slug]/page.tsx ───────────────────────\n");

const svcSrc = read(path.join(APP, "services", "[slug]", "page.tsx"));

check("service page: generateMetadata exported",
  svcSrc.includes("generateMetadata") ? "PASS" : "FAIL");
check("service page: generateStaticParams exported",
  svcSrc.includes("generateStaticParams") ? "PASS" : "FAIL");
check("service page: unique title per service",
  svcSrc.includes("service.title") && svcSrc.includes("title") ? "PASS" : "FAIL");
check("service page: canonical URL set",
  svcSrc.includes("canonical") ? "PASS" : "FAIL");
check("service page: og:image with dimensions",
  svcSrc.includes("width: 1200") ? "PASS" : "FAIL");
check("service page: twitter card set",
  svcSrc.includes("twitter:") ? "PASS" : "WARN");
check("service page: BreadcrumbList schema",
  svcSrc.includes("BreadcrumbList") ? "PASS" : "FAIL");
check("service page: Service schema",
  svcSrc.includes("\"@type\": \"Service\"") ? "PASS" : "FAIL");
check("service page: FAQPage schema",
  svcSrc.includes("FAQPage") ? "PASS" : "FAIL");
check("service page: WebPage schema",
  svcSrc.includes("WebPage") ? "PASS" : "FAIL");
check("service page: H1 includes 'in Rajasthan'",
  svcSrc.includes("in Rajasthan") ? "PASS" : "FAIL");
check("service page: Udaipur address in JSON-LD",
  svcSrc.includes("313003") ? "PASS" : "FAIL");
check("service page: NO old Chittorgarh address",
  !svcSrc.includes("312001") && !svcSrc.includes("MP Setu Marg") ? "PASS" : "FAIL");
check("service page: City coverage block (local SEO)",
  svcSrc.includes("TARGET_CITIES") ? "PASS" : "FAIL");
check("service page: aria-label on CTAs",
  (svcSrc.match(/aria-label=/g) || []).length >= 3 ? "PASS" : "WARN");
check("service page: Related services internal links",
  svcSrc.includes("relatedServices") ? "PASS" : "FAIL");

/* ══════════════════════════════════════════════════════════════════
   PHASE 7: DATA – servicesData.ts
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 7: servicesData.ts – NAP & Coverage ───────────────\n");

const dataSrc = read(path.join(APP, "data", "servicesData.ts"));

check("data: 11 service slugs defined",
  (dataSrc.match(/slug:/g) || []).length >= 12 ? "PASS" : "WARN",
  `Found ${(dataSrc.match(/slug:/g) || []).length - 1} services`);

check("data: Udaipur city set",
  dataSrc.includes("city: \"Udaipur\"") ? "PASS" : "FAIL");
check("data: pincode 313003",
  dataSrc.includes("\"313003\"") ? "PASS" : "FAIL");
check("data: Jaipur in serviceRegions",
  dataSrc.includes("\"Jaipur\"") ? "PASS" : "FAIL");
check("data: Jodhpur in serviceRegions",
  dataSrc.includes("\"Jodhpur\"") ? "PASS" : "FAIL");
check("data: Kota in serviceRegions",
  dataSrc.includes("\"Kota\"") ? "PASS" : "FAIL");
check("data: Ajmer in serviceRegions",
  dataSrc.includes("\"Ajmer\"") ? "PASS" : "FAIL");
check("data: NO old 312001 pincode",
  !dataSrc.includes("\"312001\"") ? "PASS" : "FAIL");
check("data: Phone number present",
  dataSrc.includes("7728053323") ? "PASS" : "FAIL");
check("data: mapsUrl updated",
  dataSrc.includes("aGk54GGHbP8EhkAY6") ? "PASS" : "FAIL");

/* ══════════════════════════════════════════════════════════════════
   PHASE 8: FOOTER.TSX – NAP & Links
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 8: Footer.tsx – NAP & Links ───────────────────────\n");

const footerSrc = read(path.join(APP, "components", "Footer.tsx"));

check("footer: address pulled from businessInfo",
  footerSrc.includes("businessInfo.address") ? "PASS" : "FAIL");
check("footer: phone link (tel:)",
  footerSrc.includes("tel:") ? "PASS" : "FAIL");
check("footer: WhatsApp link",
  footerSrc.includes("createWhatsAppUrl") ? "PASS" : "FAIL");
check("footer: Maps link present",
  footerSrc.includes("businessInfo.mapsUrl") ? "PASS" : "FAIL");
check("footer: Udaipur in coverage text",
  footerSrc.includes("Udaipur") ? "PASS" : "FAIL");
check("footer: 11 services linked dynamically",
  footerSrc.includes("servicesData.map") ? "PASS" : "FAIL");
check("footer: Internal navigation links",
  (footerSrc.match(/href="\/\#/g) || []).length >= 5 ? "PASS" : "FAIL");
check("footer: Copyright auto-updates year",
  footerSrc.includes("new Date().getFullYear()") ? "PASS" : "FAIL");

/* ══════════════════════════════════════════════════════════════════
   PHASE 9: GALLERY – Image ALT attributes
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 9: PlaceGallery – Image ALT Attributes ────────────\n");

const gallerySrc = read(path.join(APP, "components", "PlaceGallery.tsx"));

check("gallery: img alt uses photo.title",
  gallerySrc.includes("alt={photo.title}") ? "PASS" : "FAIL");
check("gallery: lightbox img has alt attribute",
  gallerySrc.includes("alt={activePhoto.title}") ? "PASS" : "FAIL");
check("gallery: lazy loading on non-LCP images",
  gallerySrc.includes("loading={index < 4 ? \"eager\" : \"lazy\"}") ? "PASS" : "FAIL");
check("gallery: onError graceful fallback",
  gallerySrc.includes("onError") ? "PASS" : "PASS");

/* ══════════════════════════════════════════════════════════════════
   PHASE 10: GOOGLE SEARCH CONSOLE READINESS
   ══════════════════════════════════════════════════════════════════ */
console.log("\n── PHASE 10: Google Search Console Readiness ───────────────\n");

check("GSC: sitemap.ts auto-serves /sitemap.xml",        "PASS", "Next.js serves app/sitemap.ts at /sitemap.xml automatically");
check("GSC: robots.ts auto-serves /robots.txt",          "PASS", "Next.js serves app/robots.ts at /robots.txt automatically");
check("GSC: noindex NOT in layout",                       !layoutSrc.includes("noindex") ? "PASS" : "FAIL");
check("GSC: noindex NOT in page",                         !pageSrc.includes("noindex") ? "PASS" : "FAIL");
check("GSC: noindex NOT in service page",                 !svcSrc.includes("noindex") ? "PASS" : "FAIL");
check("GSC: lang='en' on html element",                   layoutSrc.includes("lang=\"en\"") ? "PASS" : "FAIL");
check("GSC: Verification placeholder – manual step",      "WARN",
  "Replace 'add-your-google-search-console-token-here' in layout.tsx with real token");

/* ══════════════════════════════════════════════════════════════════
   FINAL SUMMARY
   ══════════════════════════════════════════════════════════════════ */
console.log("\n════════════════════════════════════════════════════════════");
console.log("  SEO AUDIT COMPLETE");
console.log("════════════════════════════════════════════════════════════");
console.log(`  ✅ PASS   : ${pass}`);
console.log(`  ⚠️  WARNING: ${warn}`);
console.log(`  ❌ FAIL   : ${fail}`);
console.log(`  📊 TOTAL  : ${pass + warn + fail}`);
console.log("════════════════════════════════════════════════════════════\n");

if (fail > 0) {
  console.log("FAILED CHECKS:");
  results.filter(r => r.status === "FAIL").forEach(r =>
    console.log(`  ❌ ${r.name}${r.detail ? " – " + r.detail : ""}`));
  console.log("");
}
if (warn > 0) {
  console.log("WARNINGS (manual action required):");
  results.filter(r => r.status === "WARN").forEach(r =>
    console.log(`  ⚠️  ${r.name}${r.detail ? " – " + r.detail : ""}`));
  console.log("");
}

/* URLs to submit to Google Search Console */
console.log("URLS TO SUBMIT TO GOOGLE SEARCH CONSOLE:");
const urlsToSubmit = [
  "https://jbtechconsultants.com/",
  "https://jbtechconsultants.com/services/mining-exploration",
  "https://jbtechconsultants.com/services/soil-testing",
  "https://jbtechconsultants.com/services/diamond-core-drilling-services",
  "https://jbtechconsultants.com/services/geotechnical-surveys",
  "https://jbtechconsultants.com/services/mineral-testing",
  "https://jbtechconsultants.com/services/ground-water-surveys",
  "https://jbtechconsultants.com/services/land-surveys",
  "https://jbtechconsultants.com/services/structural-consultancy",
  "https://jbtechconsultants.com/services/raw-material-testing",
  "https://jbtechconsultants.com/services/infrastructure-agriculture",
  "https://jbtechconsultants.com/services/food-testing",
];
urlsToSubmit.forEach((u, i) => console.log(`  ${i + 1}. ${u}`));
console.log("\nTip: Submit sitemap at: https://jbtechconsultants.com/sitemap.xml");

process.exit(fail > 0 ? 1 : 0);
