import type { Metadata } from "next";
import AboutPreview from "@/components/home/AboutPreview";
import JsonLd from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL, buildPageMetadata, canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About DevSparks | Founded by Sanjeet Kumar",
  description:
    "Learn about DevSparks and founder Sanjeet Kumar — a web, mobile app, AI automation, and custom software development agency in India serving startups and businesses globally.",
  path: "/about",
  keywords: [
    "Sanjeet Kumar",
    "Sanjeet Kumar DevSparks",
    "DevSparks Founder",
    "Website Development Company India",
    "Software Development Company India",
    "Custom Software Development India",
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

const founderSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanjeet Kumar",
  jobTitle: "Founder & Lead Developer",
  image: `${SITE_URL}/images/Sanjeet_founder.png`,
  url: canonicalUrl("/about"),
  email: "hello@devsparks.in",
  worksFor: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export default function AboutPage() {
  return (
    <div className="pt-2 pb-12">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={founderSchema} />
      <AboutPreview headingAs="h1" />
    </div>
  );
}
