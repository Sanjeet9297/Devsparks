import type { Metadata } from "next";
import ServiceLandingTemplate from "@/components/services/ServiceLandingTemplate";
import JsonLd from "@/components/seo/JsonLd";
import { SERVICE_PAGES } from "@/data/servicePages";
import { SITE_NAME, SITE_URL, buildPageMetadata, canonicalUrl } from "@/lib/seo";

const pageData = SERVICE_PAGES["mobile-app-development"];

export const metadata: Metadata = buildPageMetadata({
  title: pageData.seoTitle,
  description: pageData.seoDescription,
  path: `/services/${pageData.slug}`,
  keywords: pageData.keywords,
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
    {
      "@type": "ListItem",
      position: 2,
      name: "Services",
      item: canonicalUrl("/services"),
    },
    {
      "@type": "ListItem",
      position: 3,
      name: pageData.name,
      item: canonicalUrl(`/services/${pageData.slug}`),
    },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: pageData.name,
  provider: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  areaServed: ["India", "Worldwide"],
  url: canonicalUrl(`/services/${pageData.slug}`),
  description: pageData.seoDescription,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pageData.faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function MobileAppDevelopmentPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <ServiceLandingTemplate data={pageData} />
    </>
  );
}
