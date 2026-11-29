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

export const metadata: Metadata = {
  metadataBase: new URL("https://jbtechconsultants.com"),
  title: {
    default: "JB Tech Consultants | Soil Testing, Diamond Core Drilling & Surveys | Udaipur, Rajasthan",
    template: "%s | JB Tech Consultants"
  },
  description:
    "JB Tech Consultants – certified geotechnical investigations, soil & mineral testing, diamond core drilling, land surveys, and structural consultancy across Rajasthan. Office at Madri Industrial Area, Udaipur. Led by Niranjan Suthar.",
  keywords: [
    "soil testing udaipur",
    "soil testing rajasthan",
    "mineral testing lab udaipur",
    "mineral testing rajasthan",
    "diamond core drilling udaipur",
    "diamond core drilling rajasthan",
    "geotechnical surveys rajasthan",
    "geotechnical investigation udaipur",
    "mining exploration consultants rajasthan",
    "land surveys total station dgps rajasthan",
    "ground water surveys rajasthan",
    "structural consultancy udaipur",
    "material testing lab bhilwara udaipur chittorgarh",
    "rock drilling agency rajasthan",
    "JB Tech Consultants",
    "Niranjan Suthar engineer udaipur",
    "engineering consultancy madri industrial area udaipur"
  ],
  authors: [{ name: "Niranjan Suthar", url: businessInfo.waUrl }],
  creator: "JB Tech Consultants",
  publisher: "JB Tech Consultants",
  category: "Engineering & Technical Testing",
  openGraph: {
    title: "JB Tech Consultants | Precision Testing, Diamond Core Drilling & Surveys – Rajasthan",
    description:
      "Certified geotechnical analysis, mineral testing, diamond core drilling, and engineering surveying across Rajasthan. Led by Niranjan Suthar. Headquartered in Udaipur.",
    url: "https://jbtechconsultants.com",
    siteName: "JB Tech Consultants",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://jbtechconsultants.com/images/jb-tech-01.jpg",
        width: 1200,
        height: 630,
        alt: "JB Tech Consultants – Diamond Core Drilling & Soil Testing in Rajasthan"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "JB Tech Consultants | Engineering Testing & Surveys – Rajasthan",
    description:
      "Certified soil testing, mineral assays, diamond core drilling, and geotechnical surveys across Rajasthan. Contact Niranjan Suthar.",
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
    google: "add-your-google-search-console-token-here"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService", "EngineeringService"],
  name: "JB Tech Consultants",
  legalName: "JB Tech Consultants",
  image: "https://jbtechconsultants.com/images/jb-tech-01.jpg",
  telephone: businessInfo.phone,
  url: businessInfo.mapsUrl,
  sameAs: [
    businessInfo.waUrl,
    businessInfo.mapsUrl
  ],
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot 6, Arihant Colony, Road Number 3, Madri Industrial Area",
    addressLocality: "Udaipur",
    addressRegion: "Rajasthan",
    postalCode: "313003",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 24.5854,
    longitude: 73.7125
  },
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
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:00",
      closes: "19:30"
    }
  ],
  areaServed: [
    { "@type": "City", name: "Chittorgarh" },
    { "@type": "City", name: "Bhilwara" },
    { "@type": "City", name: "Udaipur" },
    { "@type": "City", name: "Kota" },
    { "@type": "AdministrativeArea", name: "Rajasthan" }
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Engineering & Testing Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Diamond Core Drilling Services" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Geotechnical Surveys" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Soil Testing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mineral Testing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mining Exploration" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Land Surveys" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Ground Water Surveys" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Raw Material Testing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Structural Consultancy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Food Testing" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Infrastructure & Agriculture Services" } }
    ]
  },
  description:
    "JB Tech Consultants provides certified geotechnical investigations, soil testing, diamond core drilling, mineral testing, land surveys, and structural consultancy across Rajasthan."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}