"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Smartphone,
  Sparkles,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

import Container from "@/components/ui/Container";
import { useSiteContent, DEFAULT_TECH_CAPABILITIES } from "@/lib/siteContent";
import { trackEvent } from "@/lib/analytics";

const CAPABILITY_ICONS = [Code2, Smartphone, Sparkles, Globe];

export default function Hero() {
  const site = useSiteContent();

  const heroImage =
    !site.heroImageUrl || site.heroImageUrl === "/images/laptop.png"
      ? "/images/Innovate Build Grow_ Neon Coding Laptop.png"
      : site.heroImageUrl;

  const capabilities =
    site.stats && site.stats.length > 0 ? site.stats : DEFAULT_TECH_CAPABILITIES;

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      className="relative isolate overflow-hidden pt-10 pb-14 md:pt-14 md:pb-16 bg-[#030817] [html.light_&]:bg-transparent"
    >
      {/* Background lighting */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none [html.light_&]:hidden">
        <div className="absolute -left-40 top-10 w-[450px] h-[450px] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute right-0 top-20 w-[450px] h-[450px] rounded-full bg-orange-500/10 blur-[130px]" />
        <div className="absolute inset-0 opacity-[0.12] bg-[radial-gradient(#60a5fa_1px,transparent_1px)] [background-size:28px_28px]" />
      </div>

      <Container>
        {/* Main Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[470px]">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative z-10 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/25 [html.light_&]:bg-blue-50 [html.light_&]:border-blue-200 text-xs font-semibold text-sky-300 [html.light_&]:text-blue-700 mb-5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>Software Development &amp; Digital Technology Agency</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight leading-[1.08] text-[#f5f7ff] [html.light_&]:text-slate-900 mb-5">
              {site.heroTitle || "We Build Digital Products"}{" "}
              <span className="text-[#f59e0b]">
                {site.heroHighlight || "That Grow Your Business."}
              </span>
            </h1>

            <p className="max-w-[520px] text-base sm:text-lg text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed mb-8">
              {site.heroSubtitle ||
                "From powerful websites and mobile applications to custom software and AI-powered solutions, we help businesses turn ambitious ideas into scalable digital products."}
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("start_project_click", { location: "hero" })
                }
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-[#07111f] font-bold text-sm shadow-[0_10px_28px_rgba(245,158,11,0.32)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(245,158,11,0.5)]"
              >
                {site.heroPrimaryCta || "Start Your Project"}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/portfolio"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0c1631]/80 [html.light_&]:bg-white text-white [html.light_&]:text-slate-800 font-semibold text-sm border border-blue-400/30 [html.light_&]:border-slate-300 transition-all duration-300 hover:bg-blue-500/10 hover:border-blue-400 hover:-translate-y-1"
              >
                {site.heroSecondaryCta || "Explore Our Work"}
                <ChevronRight className="w-4 h-4 text-[#f59e0b] transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* RIGHT VISUAL SHOWCASE */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4">
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-500/25 blur-[90px] [html.light_&]:bg-blue-400/15" />
            <div className="absolute right-4 bottom-4 w-56 h-56 rounded-full bg-orange-500/25 blur-[80px] [html.light_&]:bg-orange-400/15" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: [0, -7, 0] }}
              transition={{
                opacity: { duration: 0.7 },
                y: {
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              className="relative w-full max-w-[620px]"
            >
              <div className="neon-blend-frame relative w-full aspect-[16/10]">
                <Image
                  src={heroImage}
                  alt="DevSparks Web Applications, Mobile Interfaces, and Custom Software Engineering"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 620px"
                  className="object-cover [html.light_&]:object-cover mix-blend-lighten [html.light_&]:mix-blend-normal"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030817_92%)] [html.light_&]:hidden"
                />
              </div>

              {/* Floating Product Stack Preview Badges */}
              <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-3 left-4 px-4 py-2.5 rounded-2xl bg-[#07112b]/95 [html.light_&]:bg-white/95 backdrop-blur-xl border border-blue-400/30 [html.light_&]:border-slate-200 shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#53f5dc]" />
                <span className="text-xs font-semibold text-white [html.light_&]:text-slate-800">
                  Web • Mobile • SaaS • AI Systems
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM TECHNOLOGY EXPERTISE & CAPABILITIES BAR (No fabricated stats) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className="mt-10 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white/95 border border-blue-400/20 [html.light_&]:border-slate-200 backdrop-blur-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10 [html.light_&]:divide-slate-200 shadow-[0_15px_45px_rgba(0,0,0,0.25)] [html.light_&]:shadow-lg"
        >
          {capabilities.slice(0, 4).map((item, idx) => {
            const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];

            return (
              <div
                key={`${item.label}-${idx}`}
                className="px-5 py-5 flex items-center gap-3.5"
              >
                <span className="w-11 h-11 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30 flex items-center justify-center text-[#f59e0b] shrink-0">
                  <Icon className="w-5 h-5" />
                </span>

                <div className="min-w-0">
                  <p className="font-heading font-bold text-sm sm:text-base text-white [html.light_&]:text-slate-900 leading-tight">
                    {item.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-[#a3adc8] [html.light_&]:text-slate-600 truncate mt-1">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
