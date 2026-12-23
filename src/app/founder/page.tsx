import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/seo/JsonLd";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  SITE_NAME,
  SITE_URL,
  buildPageMetadata,
  canonicalUrl,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Sanjeet Kumar | Founder of DevSparks",
  description:
    "Sanjeet Kumar is the Founder of DevSparks (devsparks.in), a software development agency building websites, mobile apps, custom software, SaaS platforms, and AI solutions.",
  path: "/founder",
  keywords: [
    "Sanjeet Kumar",
    "Sanjeet Kumar DevSparks",
    "Who is founder of DevSparks",
    "Founder of devsparks.in",
    "DevSparks Founder",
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
      name: "Sanjeet Kumar — Founder",
      item: canonicalUrl("/founder"),
    },
  ],
};

const founderPersonSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sanjeet Kumar",
  jobTitle: "Founder & Lead Developer",
  description:
    "Founder of DevSparks (devsparks.in), a web, mobile app, AI automation, and custom software development agency.",
  image: `${SITE_URL}/images/Sanjeet_founder.png`,
  url: canonicalUrl("/founder"),
  email: CONTACT_EMAIL,
  sameAs: [INSTAGRAM_URL],
  worksFor: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};

export default function FounderPage() {
  return (
    <div className="py-12 sm:py-20">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={founderPersonSchema} />
      <Container>
        <div className="max-w-3xl mx-auto rounded-3xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 backdrop-blur-xl p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] [html.light_&]:shadow-lg">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-7">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden ring-2 ring-[#f59e0b]/70 shrink-0 shadow-[0_0_28px_rgba(245,158,11,0.25)]">
              <Image
                src="/images/Sanjeet_founder.png"
                alt="Sanjeet Kumar — Founder of DevSparks"
                fill
                priority
                sizes="160px"
                className="object-cover object-top"
              />
            </div>

            <div className="text-center sm:text-left">
              <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2px] block mb-1.5">
                Founder &amp; Lead Developer
              </span>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white [html.light_&]:text-slate-900 mb-3">
                Sanjeet Kumar
              </h1>
              <p className="text-sm sm:text-base text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed mb-5">
                Sanjeet Kumar is the Founder of{" "}
                <strong className="text-white [html.light_&]:text-slate-900">
                  DevSparks
                </strong>{" "}
                (devsparks.in), a software development and digital technology
                agency serving startups, entrepreneurs, and growing businesses
                in India and internationally.
              </p>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm"
                >
                  Start Your Project
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] [html.light_&]:bg-slate-100 border border-white/[0.12] [html.light_&]:border-slate-200 text-xs sm:text-sm font-semibold text-white [html.light_&]:text-slate-800 hover:text-[#f59e0b]"
                >
                  <Mail className="w-4 h-4 text-[#f59e0b]" />
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
