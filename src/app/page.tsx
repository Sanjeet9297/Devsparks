import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Technologies from "@/components/home/Technologies";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import MotionSection from "@/components/ui/MotionSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "DevSparks | Web, App & Software Development Company",
  description:
    "DevSparks builds custom websites, mobile apps, AI automation, and full-stack software solutions using React, Next.js, MERN, Node.js, and Laravel for India and global clients.",
  path: "/",
  keywords: [
    "Website Development Company India",
    "Web Development Services India",
    "Software Development Company India",
    "Next.js Development",
    "MERN Stack Development",
    "Custom Business Software Development",
  ],
});

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      <Hero />
      <MotionSection>
        <AboutPreview />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Services />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Portfolio />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Process />
      </MotionSection>
      <MotionSection delay={0.05}>
        <Technologies />
      </MotionSection>
      <MotionSection delay={0.05}>
        <FAQ />
      </MotionSection>
      <MotionSection delay={0.05}>
        <ContactCTA />
      </MotionSection>
    </div>
  );
}
