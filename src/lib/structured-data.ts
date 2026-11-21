import { siteConfig, absoluteUrl } from "./site";
import { services, type ServiceDetail } from "@/content/services";
import { servicePath, servicePages } from "@/content/service-pages";

const orgId = `${siteConfig.url}/#organization`;

export function organizationSchema() {
  const { email, linkedin } = siteConfig.contact;
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/logo.svg"),
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    ...(email && { email, contactPoint: { "@type": "ContactPoint", contactType: "sales", email } }),
    ...(linkedin && { sameAs: [linkedin] }),
    areaServed: ["United States", "United Kingdom", "Canada", "Australia", "Europe"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software engineering services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.eyebrow.replace(/^\d+\s—\s/, ""), url: absoluteUrl(servicePath(s.id)) },
      })),
    },
    knowsAbout: [
      "Production readiness for AI-generated applications",
      "Application security",
      "Automated testing and CI/CD",
      "Custom software development",
      "SaaS development",
      "AI agents",
      "Retrieval-augmented generation",
      "Software maintenance",
    ],
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": orgId },
  };
}

export function serviceSchema(service: ServiceDetail) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.eyebrow.replace(/^\d+\s—\s/, ""),
    description: servicePages[service.id]?.seoDescription ?? service.summary,
    url: absoluteUrl(servicePath(service.id)),
    provider: { "@id": orgId },
    areaServed: ["US", "GB", "CA", "AU", "EU"],
  };
}

export function servicesSchema() {
  return services.map(serviceSchema);
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(a: { title: string; description: string; path: string; published: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    url: absoluteUrl(a.path),
    mainEntityOfPage: absoluteUrl(a.path),
    datePublished: a.published,
    dateModified: a.updated,
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    image: absoluteUrl("/opengraph-image"),
  };
}
