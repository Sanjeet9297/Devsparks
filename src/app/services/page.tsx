import type { Metadata } from "next";
import Services from "@/components/home/Services";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, buildPageMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web & App Development Services",
  description:
    "Custom website development, React & Next.js web applications, MERN stack software, mobile app development, Laravel APIs, and AI automation services by DevSparks.",
  path: "/services",
  keywords: [
    "Web Development Services",
    "Custom Website Development",
    "Mobile App Development Services",
    "React.js Development",
    "Next.js Development",
    "MERN Stack Development",
    "Laravel Development",
    "Full Stack Development Services",
  ],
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
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Web, Mobile App & Custom Software Development",
  provider: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
  areaServed: ["India", "Worldwide"],
  url: canonicalUrl("/services"),
};

export default function ServicesPage() {
  return (
    <div className="pt-2 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <Services headingAs="h1" />
    </div>
  );
}
