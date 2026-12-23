"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Rocket, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { useSiteContent } from "@/lib/siteContent";

interface AboutPreviewProps {
  headingAs?: "h1" | "h2";
}

export default function AboutPreview({ headingAs = "h2" }: AboutPreviewProps) {
  const site = useSiteContent();
  const HeadingTag = headingAs;
  const aboutImg =
    !site.aboutImageUrl || site.aboutImageUrl === "/images/devsparks.jpg"
      ? "/images/DevSparks Team Coding Together.png"
      : site.aboutImageUrl;

  return (
    <section
      id="about"
      className="py-14 md:py-20 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent"
    >
      {/* Ambient blue & orange glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute right-0 top-1/3 w-96 h-96 rounded-full bg-orange-500/15 blur-[130px]" />
      </div>

      <Container>
        {/* Top Row: About DevSparks + Blended Team Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-16">
          <div className="lg:col-span-6">
            <HeadingTag className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.1] mb-4">
              {site.aboutTitle?.split(" ")[0] || "About"}{" "}
              <span className="text-[#f59e0b]">
                {site.aboutTitle?.split(" ").slice(1).join(" ") || "DevSparks"}
              </span>
            </HeadingTag>
            <p className="text-sm sm:text-base text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed max-w-lg mb-4">
              {site.aboutSubtitle}
            </p>
            <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed max-w-lg mb-5">
              From modern web platforms and cross-platform mobile apps to AI
              automation and custom business software, we combine clean UI with
              scalable engineering.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6 max-w-lg">
              {[
                "Full-Stack Web & Mobile Apps",
                "AI & Workflow Automation",
                "Clean UI & Fast Performance",
                "Dedicated Post-Launch Support",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-xs sm:text-[13px] text-[#dce2f7] [html.light_&]:text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#f59e0b] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm shadow-[0_10px_24px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5"
              >
                Let&apos;s Work Together
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0c1631]/80 [html.light_&]:bg-white text-white [html.light_&]:text-slate-800 font-semibold text-xs sm:text-sm border border-blue-400/30 [html.light_&]:border-slate-300 transition-all duration-200 hover:border-blue-400"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="neon-blend-frame relative w-full max-w-xl aspect-[16/10]"
            >
              {aboutImg.startsWith("data:") ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={aboutImg}
                  alt="DevSparks Development Team and Studio"
                  className="w-full h-full object-cover mix-blend-lighten [html.light_&]:mix-blend-normal"
                />
              ) : (
                <Image
                  src={aboutImg}
                  alt="DevSparks Development Team and Studio"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover mix-blend-lighten [html.light_&]:mix-blend-normal"
                />
              )}
              {/* Edge vignette so zero rectangular border is visible */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030817_92%)] [html.light_&]:hidden"
              />
            </motion.div>
          </div>
        </div>

        {/* Middle Row: Our Story */}
        <div className="mb-16 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 backdrop-blur-xl p-7 sm:p-9">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 mb-4">
            Our Story
          </h2>
          <p className="text-sm sm:text-base text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed whitespace-pre-line mb-6 max-w-4xl">
            {site.aboutStory}
          </p>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm shadow-[0_10px_24px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(245,158,11,0.45)]"
          >
            Learn More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Bottom Row: Our Mission & Vision */}
        <div>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 text-center mb-8">
            Our Mission &amp; Vision
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 backdrop-blur-xl p-6 sm:p-7 flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-blue-500/15 border border-blue-400/35 flex items-center justify-center text-sky-400 shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                <Rocket className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-heading font-bold text-lg text-white [html.light_&]:text-slate-900 mb-1.5">
                  Our Mission
                </h3>
                <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                  {site.missionText}
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 backdrop-blur-xl p-6 sm:p-7 flex items-start gap-4">
              <span className="w-12 h-12 rounded-xl bg-[#f59e0b]/15 border border-[#f59e0b]/35 flex items-center justify-center text-[#f59e0b] shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                <Trophy className="w-6 h-6" />
              </span>
              <div>
                <h3 className="font-heading font-bold text-lg text-white [html.light_&]:text-slate-900 mb-1.5">
                  Our Vision
                </h3>
                <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                  {site.visionText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
