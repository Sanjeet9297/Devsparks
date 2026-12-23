import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Technologies from "@/components/home/Technologies";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import FinalCTA from "@/components/home/FinalCTA";
import ContactCTA from "@/components/home/ContactCTA";
import MotionSection from "@/components/ui/MotionSection";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata, canonicalUrl } from "@/lib/seo";
import { DEFAULT_SITE_CONTENT } from "@/lib/siteContent";
import { servicesData } from "@/data/services";

export const metadata: Metadata = buildPageMetadata({
  title: "DevSparks | Software, Web & Mobile App Development Company",
  description:
    "DevSparks builds custom websites, mobile apps, SaaS platforms, AI automation, and custom software solutions for startups and businesses in India and worldwide.",
  path: "/",
  keywords: [
    "Software Development Company",
    "Web Development Company",
    "Mobile App Development Company",
    "Custom Software Development",
    "AI Development Services",
    "SaaS Development Company",
    "Website Development Services",
  ],
});

const homeFaqSchema = {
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

const homeServicesListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "DevSparks Core Software Development Services",
  itemListElement: servicesData.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: service.title,
    url: canonicalUrl(service.ctaHref),
  })),
};

export default function Home() {
  return (
    <div id="top" className="flex flex-col w-full">
      <JsonLd data={homeFaqSchema} />
      <JsonLd data={homeServicesListSchema} />
      <Hero />
      <MotionSection>
        <Services />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Portfolio />
      </MotionSection>
      <MotionSection delay={0.05}>
        <AboutPreview />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Process />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Technologies />
      </MotionSection>
      <Testimonials />
      <MotionSection delay={0.05}>
        <FAQ />
      </MotionSection>
      <MotionSection delay={0.05}>
        <FinalCTA />
      </MotionSection>
      <MotionSection delay={0.05}>
        <ContactCTA />
      </MotionSection>
    </div>
  );
}
