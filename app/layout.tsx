import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { businessInfo } from "./data/servicesData";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

export const viewport: Viewport = {
  themeColor: "#081220",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

/* ═══════════════════════════════════════════════════════════════════
   ROOT METADATA  –  targets all priority Rajasthan cities + national
   ═══════════════════════════════════════════════════════════════════ */
export const metadata: Metadata = {
  metadataBase: new URL("https://jbtechconsultants.com"),
  title: {
    default:
      "JB Tech Consultants | Mining, Soil Testing & Core Drilling Services | Rajasthan, India",
    template: "%s | JB Tech Consultants"
  },
  description:
    "JB Tech Consultants – certified mining consultancy, soil testing, diamond core drilling, geotechnical investigations & geological surveys across Rajasthan (Chittorgarh, Udaipur, Jaipur, Jodhpur, Kota, Ajmer, Bhilwara). Led by Niranjan Suthar.",
  keywords: [
    /* ── National / primary ───────────────────────────── */
    "best mining consultants in India",
    "mining consultancy services India",
    "soil testing laboratory India",
    "diamond core drilling India",
    "geotechnical investigation services India",
    "geological investigation India",
    /* ── State-level ──────────────────────────────────── */
    "mining consultants in Rajasthan",
    "soil testing services Rajasthan",
    "soil testing laboratory Rajasthan",
    "core testing services Rajasthan",
    "geological consultants Rajasthan",
    "geotechnical investigation Rajasthan",
    "mining survey services Rajasthan",
    "soil investigation services Rajasthan",
    "ground water surveys Rajasthan",
    "structural consultancy Rajasthan",
    "land surveys DGPS Rajasthan",
    "mineral testing lab Rajasthan",
    "raw material testing Rajasthan",
    /* ── City-level – Udaipur (HQ) ────────────────────── */
    "mining consultants in Udaipur",
    "soil testing in Udaipur",
    "soil testing laboratory Udaipur",
    "diamond core drilling Udaipur",
    "geotechnical surveys Udaipur",
    "geological investigation Udaipur",
    "structural consultancy Udaipur",
    "mineral testing Udaipur",
    "JB Tech Consultants Udaipur",
    "engineering consultancy Madri Industrial Area Udaipur",
    /* ── City-level – Jaipur ──────────────────────────── */
    "mining consultants in Jaipur",
    "soil testing services Jaipur",
    "soil testing laboratory Jaipur",
    "core testing services Jaipur",
    "geotechnical investigation Jaipur",
    /* ── City-level – Jodhpur ─────────────────────────── */
    "mining consultants Jodhpur",
    "soil testing Jodhpur",
    "geological consultants Jodhpur",
    /* ── City-level – Kota ────────────────────────────── */
    "mining consultants Kota",
    "soil testing Kota",
    "core drilling services Kota",
    /* ── City-level – Ajmer ───────────────────────────── */
    "mining consultants Ajmer",
    "soil testing Ajmer",
    "geotechnical surveys Ajmer",
    /* ── City-level – Bhilwara / Chittorgarh ─────────── */
    "soil testing Bhilwara",
    "mining consultants Chittorgarh",
    "mineral testing Chittorgarh",
    /* ── Long-tail & intent ───────────────────────────── */
    "best mining consultants near me",
    "soil testing near me",
    "soil testing laboratory near me",
    "core testing services near me",
    "mining survey services near me",
    "geotechnical investigation near me",
    "Niranjan Suthar mining consultant",
    "JB Tech Consultants"
  ],
  authors: [{ name: "Niranjan Suthar", url: businessInfo.waUrl }],
  creator: "JB Tech Consultants",
  publisher: "JB Tech Consultants",
  category: "Engineering, Mining & Technical Testing Services",
  openGraph: {
    title:
      "JB Tech Consultants | Mining Consultancy, Soil Testing & Core Drilling – Rajasthan",
    description:
      "Certified mining consultancy, soil & mineral testing, diamond core drilling, geotechnical surveys, and geological investigations across Rajasthan. Office at Chittorgarh. Contact Niranjan Suthar.",
    url: "https://jbtechconsultants.com",
    siteName: "JB Tech Consultants",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://jbtechconsultants.com/images/jb-tech-01.jpg",
        width: 1200,
        height: 630,
        alt: "JB Tech Consultants – Mining Consultancy, Diamond Core Drilling & Soil Testing in Rajasthan"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "JB Tech Consultants | Mining & Engineering Testing – Rajasthan, India",
    description:
      "Mining consultancy, soil testing, core drilling, geotechnical surveys & geological investigations across Rajasthan. Contact Niranjan Suthar.",
    images: ["https://jbtechconsultants.com/images/jb-tech-01.jpg"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  alternates: {
    canonical: "https://jbtechconsultants.com"
  },
  verification: {
    /* Replace with your Google Search Console HTML-tag value */
    google: "add-your-google-search-console-token-here"
  }
};

/* ═══════════════════════════════════════════════════════════════════
   STRUCTURED DATA  –  multi-schema JSON-LD array
   ═══════════════════════════════════════════════════════════════════ */
const jsonLdSchemas = [

  /* 1. WebSite schema – enables Sitelinks Search Box in Google */
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://jbtechconsultants.com/#website",
    name: "JB Tech Consultants",
    url: "https://jbtechconsultants.com",
    description:
      "Mining consultancy, soil testing, diamond core drilling, and geotechnical investigation services across Rajasthan, India.",
    inLanguage: "en-IN",
    publisher: {
      "@id": "https://jbtechconsultants.com/#organization"
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://jbtechconsultants.com/?s={search_term_string}"
      },
      "query-input": "required name=search_term_string"
    }
  },

  /* 2. Organization schema */
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://jbtechconsultants.com/#organization",
    name: "JB Tech Consultants",
    legalName: "JB Tech Consultants",
    url: "https://jbtechconsultants.com",
    logo: {
      "@type": "ImageObject",
      url: "https://jbtechconsultants.com/images/jb-tech-01.jpg",
      width: 512,
      height: 512
    },
    image: "https://jbtechconsultants.com/images/jb-tech-01.jpg",
    telephone: businessInfo.phone,
    sameAs: [businessInfo.waUrl, businessInfo.mapsUrl],
    founder: {
      "@type": "Person",
      name: "Niranjan Suthar",
      jobTitle: "Technical Director & Lead Consultant"
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "1, Maharana Pratap Setu Marg, Basant Nagar, mp, Krishna Colony",
      addressLocality: "Chittorgarh",
      addressRegion: "Rajasthan",
      postalCode: "312001",
      addressCountry: "IN"
    },
    areaServed: [
      { "@type": "City", name: "Udaipur" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "City", name: "Jodhpur" },
      { "@type": "City", name: "Kota" },
      { "@type": "City", name: "Ajmer" },
      { "@type": "City", name: "Bhilwara" },
      { "@type": "City", name: "Chittorgarh" },
      { "@type": "City", name: "Rajsamand" },
      { "@type": "City", name: "Nimbahera" },
      { "@type": "AdministrativeArea", name: "Rajasthan" },
      { "@type": "Country", name: "India" }
    ]
  },

  /* 3. LocalBusiness + ProfessionalService schema (NAP) */
  {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService", "EngineeringService"],
    "@id": "https://jbtechconsultants.com/#localbusiness",
    name: "JB Tech Consultants",
    legalName: "JB Tech Consultants",
    image: "https://jbtechconsultants.com/images/jb-tech-01.jpg",
    url: "https://jbtechconsultants.com",
    telephone: businessInfo.phone,
    priceRange: "₹₹",
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, Bank Transfer, UPI",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1, Maharana Pratap Setu Marg, Basant Nagar, mp, Krishna Colony",
      addressLocality: "Chittorgarh",
      addressRegion: "Rajasthan",
      postalCode: "312001",
      addressCountry: "IN"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.8887,
      longitude: 74.6269
    },
    hasMap: businessInfo.mapsUrl,
    sameAs: [businessInfo.waUrl, businessInfo.mapsUrl],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:30"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        description: "By appointment only"
      }
    ],
    founder: {
      "@type": "Person",
      name: "Niranjan Suthar",
      jobTitle: "Technical Director & Lead Consultant"
    },
    employee: {
      "@type": "Person",
      name: "Niranjan Suthar",
      jobTitle: "Lead Consultant & Technical Director"
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: businessInfo.phone,
      contactType: "technical support",
      areaServed: "IN",
      availableLanguage: ["Hindi", "English"]
    },
    areaServed: [
      { "@type": "City", name: "Udaipur" },
      { "@type": "City", name: "Jaipur" },
      { "@type": "City", name: "Jodhpur" },
      { "@type": "City", name: "Kota" },
      { "@type": "City", name: "Ajmer" },
      { "@type": "City", name: "Bhilwara" },
      { "@type": "City", name: "Chittorgarh" },
      { "@type": "City", name: "Rajsamand" },
      { "@type": "AdministrativeArea", name: "Rajasthan" }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering, Mining & Testing Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mining Exploration & Consultancy", url: "https://jbtechconsultants.com/services/mining-exploration" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mineral Testing", url: "https://jbtechconsultants.com/services/mineral-testing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Diamond Core Drilling Services", url: "https://jbtechconsultants.com/services/diamond-core-drilling-services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Geotechnical Surveys", url: "https://jbtechconsultants.com/services/geotechnical-surveys" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Soil Testing", url: "https://jbtechconsultants.com/services/soil-testing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ground Water Surveys", url: "https://jbtechconsultants.com/services/ground-water-surveys" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Land Surveys", url: "https://jbtechconsultants.com/services/land-surveys" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Raw Material Testing", url: "https://jbtechconsultants.com/services/raw-material-testing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Structural Consultancy", url: "https://jbtechconsultants.com/services/structural-consultancy" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Food Testing", url: "https://jbtechconsultants.com/services/food-testing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Infrastructure & Agriculture Services", url: "https://jbtechconsultants.com/services/infrastructure-agriculture" } }
      ]
    },
    description:
      "JB Tech Consultants provides certified mining consultancy, geotechnical investigations, soil & mineral testing, diamond core drilling, land surveys, and structural consultancy across Rajasthan, India."
  }
];

/* ═══════════════════════════════════════════════════════════════════
   ROOT LAYOUT
   ═══════════════════════════════════════════════════════════════════ */
export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {jsonLdSchemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body>{children}</body>
    </html>
  );
}
