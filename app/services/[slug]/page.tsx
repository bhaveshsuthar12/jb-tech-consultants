import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  Wrench,
  FileText,
  BookmarkCheck,
  ChevronRight,
  Pickaxe,
  Gem,
  Layers3,
  Mountain,
  Sprout,
  FlaskConical,
  Search,
  Ruler,
  Droplets,
  Building2,
  Compass
} from "lucide-react";
import {
  servicesData,
  businessInfo,
  createWhatsAppUrl,
  type ServiceItem
} from "../../data/servicesData";
import { Navbar } from "../../components/Navbar";
import { Footer } from "../../components/Footer";
import { WhatsAppButton } from "../../components/WhatsAppButton";

const BASE_URL = "https://jbtechconsultants.com";

const iconMap: Record<string, React.ElementType> = {
  Pickaxe,
  Gem,
  Layers3,
  Mountain,
  Sprout,
  FlaskConical,
  Search,
  Ruler,
  Droplets,
  Building2,
  Compass
};

/* ── City list injected into every service page keyword set ─────── */
const TARGET_CITIES = [
  "Udaipur", "Jaipur", "Jodhpur", "Kota", "Ajmer",
  "Bhilwara", "Chittorgarh", "Rajsamand", "Nimbahera"
];

export async function generateStaticParams() {
  return servicesData.map((svc: ServiceItem) => ({
    slug: svc.slug
  }));
}

/* ═══════════════════════════════════════════════════════════════════
   PER-SERVICE METADATA  –  unique title, description & OG for every
   service page, targeting all Rajasthan cities naturally.
   ═══════════════════════════════════════════════════════════════════ */
export async function generateMetadata({
  params
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const service = servicesData.find((s: ServiceItem) => s.slug === params.slug);
  if (!service) {
    return { title: "Service Not Found | JB Tech Consultants" };
  }

  const canonicalUrl = `${BASE_URL}/services/${service.slug}`;
  const title = `${service.title} in Rajasthan | JB Tech Consultants – Udaipur`;

  /* ~155-character description targeting intent + city */
  const description =
    `Professional ${service.title.toLowerCase()} services across Rajasthan – ` +
    `Udaipur, Jaipur, Jodhpur, Kota & more. Certified lab & field testing by JB Tech Consultants. ` +
    `Contact Niranjan Suthar.`;

  /* City + service keyword matrix */
  const cityKeywords = TARGET_CITIES.flatMap((city) => [
    `${service.title.toLowerCase()} in ${city}`,
    `${service.title.toLowerCase()} ${city}`
  ]);

  return {
    title,
    description,
    keywords: [
      /* Primary */
      `${service.title} Rajasthan`,
      `${service.title.toLowerCase()} services India`,
      `best ${service.title.toLowerCase()} in Rajasthan`,
      `${service.title.toLowerCase()} near me`,
      /* Category */
      service.category.toLowerCase(),
      /* City matrix */
      ...cityKeywords,
      /* Brand */
      "JB Tech Consultants",
      "Niranjan Suthar",
      "mining consultants Rajasthan"
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "JB Tech Consultants",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: `${BASE_URL}/images/jb-tech-01.jpg`,
          width: 1200,
          height: 630,
          alt: `${service.title} – JB Tech Consultants Rajasthan`
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}/images/jb-tech-01.jpg`]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 }
    }
  };
}

/* ═══════════════════════════════════════════════════════════════════
   SERVICE PAGE COMPONENT
   ═══════════════════════════════════════════════════════════════════ */
export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = servicesData.find((s: ServiceItem) => s.slug === params.slug);
  if (!service) { notFound(); }

  const Icon = iconMap[service.iconName] || ShieldCheck;
  const relatedServices: ServiceItem[] = servicesData
    .filter((s: ServiceItem) => s.slug !== service.slug)
    .slice(0, 3);

  const pageUrl = `${BASE_URL}/services/${service.slug}`;

  /* ── 1. Service schema ─────────────────────────────────────────── */
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.title,
    serviceType: service.title,
    url: pageUrl,
    description: service.shortDesc,
    provider: {
      "@type": "LocalBusiness",
      "@id": `${BASE_URL}/#localbusiness`,
      name: "JB Tech Consultants",
      telephone: businessInfo.phone,
      url: BASE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "1, Maharana Pratap Setu Marg, Basant Nagar, mp, Krishna Colony",
        addressLocality: "Chittorgarh",
        addressRegion: "Rajasthan",
        postalCode: "312001",
        addressCountry: "IN"
      }
    },
    areaServed: TARGET_CITIES.map((city) => ({
      "@type": "City",
      name: city
    })).concat([{ "@type": "AdministrativeArea", name: "Rajasthan" } as any]),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
      seller: { "@type": "Organization", name: "JB Tech Consultants" }
    }
  };

  /* ── 2. BreadcrumbList schema ──────────────────────────────────── */
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: `${BASE_URL}/#services`
      },
      {
        "@type": "ListItem",
        position: 3,
        name: service.title,
        item: pageUrl
      }
    ]
  };

  /* ── 3. WebPage schema ─────────────────────────────────────────── */
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `${service.title} in Rajasthan | JB Tech Consultants`,
    description: service.shortDesc,
    isPartOf: { "@id": `${BASE_URL}/#website` },
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    inLanguage: "en-IN",
    dateModified: "2026-11-29"
  };

  /* ── 4. FAQ schema built from deliverables & parameters ─────────── */
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What does ${service.title} include?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: service.fullDesc
        }
      },
      {
        "@type": "Question",
        name: `What deliverables will I receive from ${service.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: service.deliverables.join("; ")
        }
      },
      {
        "@type": "Question",
        name: `Which standards are followed for ${service.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `JB Tech Consultants follows: ${service.standards}`
        }
      },
      {
        "@type": "Question",
        name: `Which cities in Rajasthan does JB Tech Consultants serve for ${service.title}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: `JB Tech Consultants provides ${service.title} services across Rajasthan including ${TARGET_CITIES.join(", ")} and surrounding regions.`
        }
      }
    ]
  };

  return (
    <>
      {/* Inject all 4 schemas */}
      {[serviceSchema, breadcrumbSchema, webPageSchema, faqSchema].map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <Navbar />

      <main className="service-detail-page">
        {/* Breadcrumb strip */}
        <div className="breadcrumb-strip">
          <div className="section-container">
            <nav aria-label="Breadcrumb" className="breadcrumbs-nav">
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <Link href="/#services">Services</Link>
              <ChevronRight size={13} />
              <span className="current">{service.title}</span>
            </nav>
          </div>
        </div>

        {/* Service Hero Banner */}
        <section className="service-hero-section">
          <div className="section-container">
            <div className="service-hero-grid">
              <div>
                <span className="service-cat-pill">
                  <Icon size={14} /> {service.category}
                </span>
                {/* H1 – unique, keyword-rich per service */}
                <h1 className="service-hero-title">{service.title} in Rajasthan</h1>
                <p className="service-hero-lead">{service.fullDesc}</p>

                <div className="service-hero-badges">
                  {service.keyHighlights.map((hl: string, idx: number) => (
                    <span className="hero-hl-chip" key={idx}>
                      <CheckCircle2 size={14} /> {hl}
                    </span>
                  ))}
                </div>

                <div className="service-cta-row">
                  <a
                    href={createWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary-quote"
                    aria-label={`Enquire about ${service.title} on WhatsApp`}
                  >
                    <MessageCircle size={17} />
                    <span>Enquire on WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="btn-outline-wa"
                    aria-label="Call JB Tech Consultants"
                  >
                    <Phone size={16} />
                    <span>Call +91 7728053323</span>
                  </a>
                </div>
              </div>

              {/* Quick Specification Card */}
              <div className="service-summary-card">
                <div className="service-card-header">
                  <Icon size={32} className="text-gold" aria-hidden="true" />
                  <div>
                    <h2 style={{ fontSize: "1rem", margin: 0 }}>{service.title}</h2>
                    <small>Technical Discipline Specification</small>
                  </div>
                </div>

                <div className="service-spec-list">
                  <div className="spec-row">
                    <BookmarkCheck size={16} className="text-gold" />
                    <div>
                      <strong>Technical Standards:</strong>
                      <p>{service.standards}</p>
                    </div>
                  </div>
                  <div className="spec-row">
                    <MapPin size={16} className="text-gold" />
                    <div>
                      <strong>Deployment Region:</strong>
                      <p>Udaipur, Jaipur, Jodhpur, Kota, Ajmer &amp; All Rajasthan</p>
                    </div>
                  </div>
                  <div className="spec-row">
                    <ShieldCheck size={16} className="text-gold" />
                    <div>
                      <strong>Technical Lead:</strong>
                      <p>{businessInfo.leadPerson} ({businessInfo.role})</p>
                    </div>
                  </div>
                </div>

                <div className="service-card-footer-cta">
                  <Link href="/#quote" className="btn-card-quote">
                    Request an Official Proposal <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Scope & Parameters Section */}
        <section className="section-container service-content-body">
          <div className="service-details-layout">
            <div className="service-main-col">

              {/* Testing Parameters */}
              <div className="service-detail-card">
                <div className="card-heading-icon">
                  <FileText size={22} className="text-gold" />
                  <h2>Testing Parameters &amp; Investigation Scope</h2>
                </div>
                <p className="section-note">
                  All field and laboratory tests are conducted in accordance with national
                  specifications and standard engineering practices.
                </p>
                <div className="parameters-grid">
                  {service.parameters.map((param: string, i: number) => (
                    <div className="parameter-item" key={i}>
                      <span className="param-bullet">0{i + 1}</span>
                      <span>{param}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Equipment */}
              <div className="service-detail-card">
                <div className="card-heading-icon">
                  <Wrench size={22} className="text-gold" />
                  <h2>Specialized Equipment &amp; Instrumentation</h2>
                </div>
                <p className="section-note">
                  Company-owned drilling units, calibrated test rigs, and laboratory testing
                  instrumentation operated by experienced technicians.
                </p>
                <div className="equipment-tags-wrap">
                  {service.equipment.map((eq: string, i: number) => (
                    <span className="equipment-chip" key={i}>
                      <Wrench size={13} /> {eq}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="service-detail-card">
                <div className="card-heading-icon">
                  <BookmarkCheck size={22} className="text-gold" />
                  <h2>Deliverables &amp; Engineering Reports</h2>
                </div>
                <p className="section-note">
                  Every project concludes with certified documentation signed by qualified
                  technical specialists, ready for structural design, regulatory approvals,
                  or commercial audits.
                </p>
                <ul className="deliverables-list">
                  {service.deliverables.map((deliv: string, i: number) => (
                    <li key={i}>
                      <CheckCircle2 size={16} className="text-gold" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Coverage – local SEO content block */}
              <div className="service-detail-card">
                <div className="card-heading-icon">
                  <MapPin size={22} className="text-gold" />
                  <h2>{service.title} – Service Coverage Across Rajasthan</h2>
                </div>
                <p className="section-note">
                  JB Tech Consultants provides professional <strong>{service.title}</strong> services
                  throughout Rajasthan. Our field teams and laboratory facilities are available for
                  projects in <strong>Udaipur</strong>, <strong>Jaipur</strong>, <strong>Jodhpur</strong>,{" "}
                  <strong>Kota</strong>, <strong>Ajmer</strong>, <strong>Bhilwara</strong>,{" "}
                  <strong>Chittorgarh</strong>, <strong>Rajsamand</strong>, and all surrounding districts.
                  Contact Technical Director Niranjan Suthar for rapid mobilization and competitive quotations.
                </p>
              </div>
            </div>

            {/* Sidebar Column */}
            <aside className="service-sidebar-col" aria-label="Quick contact and related services">
              {/* Quick Consultant Card */}
              <div className="sidebar-contact-card">
                <div className="consultant-avatar">
                  <span>NS</span>
                </div>
                <h3 style={{ fontSize: "1rem", margin: "8px 0 4px" }}>{businessInfo.leadPerson}</h3>
                <p className="consultant-title">{businessInfo.role}</p>
                <p className="consultant-desc">
                  Have a specific technical requirement for {service.title}? Call or WhatsApp
                  directly to discuss site conditions and schedule mobilization.
                </p>

                <div className="sidebar-buttons">
                  <a
                    href={createWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noreferrer"
                    className="sidebar-btn-wa"
                    aria-label={`WhatsApp enquiry for ${service.title}`}
                  >
                    <MessageCircle size={16} /> WhatsApp Enquiry
                  </a>
                  <a
                    href={`tel:${businessInfo.phone}`}
                    className="sidebar-btn-call"
                    aria-label="Call JB Tech Consultants"
                  >
                    <Phone size={15} /> Call {businessInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Related Services */}
              <div className="sidebar-related-card">
                <h3 style={{ fontSize: "1rem", margin: "0 0 12px" }}>Related Disciplines</h3>
                <div className="related-links-list">
                  {relatedServices.map((rel: ServiceItem) => {
                    const RelIcon = iconMap[rel.iconName] || ShieldCheck;
                    return (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        className="related-service-item"
                        aria-label={`Learn about ${rel.title}`}
                      >
                        <RelIcon size={16} className="text-gold" />
                        <div>
                          <strong>{rel.title}</strong>
                          <small>{rel.category}</small>
                        </div>
                        <ArrowRight size={13} className="rel-arrow" />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Location Card */}
              <div className="sidebar-location-card">
                <h3 style={{ fontSize: "1rem", margin: "0 0 8px" }}>Laboratory &amp; Office</h3>
                <address style={{ fontStyle: "normal" }}>
                  <p>{businessInfo.address}</p>
                  <small>{businessInfo.landmark}</small>
                </address>
                <a
                  href={businessInfo.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="sidebar-map-link"
                  aria-label="Get directions to JB Tech Consultants on Google Maps"
                >
                  Get Directions on Google Maps ↗
                </a>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
