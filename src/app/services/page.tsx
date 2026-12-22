import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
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
    <div className="pt-8 pb-16">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />

      <Container className="mb-8">
        <div className="max-w-3xl">
          <span className="text-[#53f5dc] [html.light_&]:text-teal-700 text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-3">
            Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f5f7ff] [html.light_&]:text-slate-900 tracking-tight leading-[1.08] mb-6">
            Comprehensive services for{" "}
            <span className="text-gradient">modern digital products.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed mb-6">
            From custom website development and Next.js web applications to
            mobile apps, Laravel backends, and AI workflows, we deliver
            full-cycle software development for startups and growing businesses.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm"
            >
              Get a Free Project Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 [html.light_&]:border-slate-300 text-xs sm:text-sm font-semibold text-white [html.light_&]:text-slate-800 hover:bg-white/5"
            >
              View Our Portfolio
            </Link>
          </div>
        </div>
      </Container>

      <Services />
    </div>
  );
}
