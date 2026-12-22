import type { Metadata } from "next";
import Container from "@/components/ui/Container";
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
    <div className="pt-8 pb-16">
      <JsonLd data={breadcrumbSchema} />
      <Container className="mb-6">
        <div className="max-w-2xl">
          <span className="text-[#53f5dc] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-3">
            Get in touch
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#f5f7ff] tracking-tight leading-[1.1] mb-4">
            Let&apos;s build something{" "}
            <span className="text-gradient">remarkable together.</span>
          </h1>
          <p className="text-sm sm:text-base text-[#a3adc8] leading-relaxed">
            Fill out the form below or email us directly. We respond to all inquiries with honest technical feedback and project scopes.
          </p>
        </div>
      </Container>

      <ContactCTA />
    </div>
  );
}

