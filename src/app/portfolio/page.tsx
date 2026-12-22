import type { Metadata } from "next";
import Portfolio from "@/components/home/Portfolio";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Our Development Projects & Portfolio",
  description:
    "Explore live web applications, mobile products, SaaS dashboards, and custom software solutions built by DevSparks using React, Next.js, Node.js, and MongoDB.",
  path: "/portfolio",
  keywords: [
    "Web Application Development",
    "React and Next.js Development Agency",
    "Custom Software Solutions",
    "DevSparks Portfolio",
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
      name: "Portfolio",
      item: canonicalUrl("/portfolio"),
    },
  ],
};

export default function PortfolioPage() {
  return (
    <div className="pt-2 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <Portfolio />
    </div>
  );
}
