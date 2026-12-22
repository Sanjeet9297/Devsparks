import type { Metadata } from "next";
import AboutPreview from "@/components/home/AboutPreview";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About DevSparks | Web & Software Development Experts",
  description:
    "Learn about DevSparks — an independent web, mobile app, and custom software development agency in India helping startups and businesses scale globally.",
  path: "/about",
  keywords: [
    "Website Development Company India",
    "Software Development Company India",
    "Custom Software Development India",
    "Freelance Web Developer",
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
      name: "About",
      item: canonicalUrl("/about"),
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="pt-2 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <AboutPreview />
    </div>
  );
}
