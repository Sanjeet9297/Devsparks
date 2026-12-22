import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";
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
    <div className="pt-8 pb-16">
      <JsonLd data={breadcrumbSchema} />

      <Container className="mb-8">
        <div className="max-w-3xl">
          <span className="text-[#53f5dc] [html.light_&]:text-teal-700 text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-3">
            Portfolio &amp; Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-[#f5f7ff] [html.light_&]:text-slate-900 tracking-tight leading-[1.08] mb-6">
            Engineered solutions ready for{" "}
            <span className="text-gradient">real-world deployment.</span>
          </h1>
          <p className="text-base sm:text-lg text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed mb-6">
            Explore our live client builds, web applications, and custom
            software platforms crafted with clean UI and scalable architecture.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 [html.light_&]:border-slate-300 text-xs sm:text-sm font-semibold text-white [html.light_&]:text-slate-800 hover:bg-white/5"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </Container>

      <Portfolio />
    </div>
  );
}
