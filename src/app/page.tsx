import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Services from "@/components/home/Services";
import Portfolio from "@/components/home/Portfolio";
import Process from "@/components/home/Process";
import Technologies from "@/components/home/Technologies";
import FAQ from "@/components/home/FAQ";
import ContactCTA from "@/components/home/ContactCTA";
import MotionSection from "@/components/ui/MotionSection";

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
