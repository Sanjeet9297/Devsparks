import type { Metadata } from "next";
import FAQ from "@/components/home/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about DevSparks website development, mobile app pricing, timelines, tech stack, and post-launch support.",
  path: "/faq",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
    { "@type": "ListItem", position: 2, name: "FAQ", item: canonicalUrl("/faq") },
  ],
};

export default function FAQPage() {
  return (
    <div className="pt-4 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <FAQ />
    </div>
  );
}
