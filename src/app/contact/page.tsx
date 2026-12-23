import type { Metadata } from "next";
import ContactCTA from "@/components/home/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact DevSparks | Get a Free Project Quote",
  description:
    "Contact DevSparks for website development, mobile app development, AI automation, or custom software quotes in India and worldwide.",
  path: "/contact",
  keywords: [
    "Contact DevSparks",
    "Website Development Quote India",
    "Hire Next.js Developer",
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
      name: "Contact",
      item: canonicalUrl("/contact"),
    },
  ],
};

export default function ContactPage() {
  return (
    <div className="pt-2 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <ContactCTA headingAs="h1" />
    </div>
  );
}

