import type { Metadata } from "next";
import FAQ from "@/components/home/FAQ";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, canonicalUrl } from "@/lib/seo";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";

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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: (DEFAULT_SITE_CONTENT.faqs || []).map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FAQPage() {
  return (
    <div className="pt-4 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />
      <FAQ headingAs="h1" />
    </div>
  );
}
