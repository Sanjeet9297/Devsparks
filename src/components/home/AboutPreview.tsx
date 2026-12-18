"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const highlights = [
  "Clear, collaborative process",
  "Modern technology stack",
  "Responsive, accessible UI",
  "Growth-ready foundations",
];

const stats = [
  { value: "01", label: "Collaborative approach" },
  { value: "02", label: "Design meets technology" },
  { value: "03", label: "Quality-first mindset" },
  { value: "∞", label: "Room to keep improving" },
];

export default function AboutPreview() {
  return (
    <section id="about" className="py-20 md:py-28 border-t border-white/[0.08] relative">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Abstract Emblem & Floating Mini-Stats */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative min-h-[340px] sm:min-h-[400px] rounded-3xl border border-white/[0.1] [html.light_&]:border-slate-200/90 bg-gradient-to-br from-[#141b30] to-[#0b1020] [html.light_&]:from-[#ffffff] [html.light_&]:to-[#f1f5f9] flex items-center justify-center overflow-hidden shadow-2xl [html.light_&]:shadow-xl [html.light_&]:shadow-slate-200/60">
              {/* Radial glow background */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(102,117,255,0.18),transparent_60%)] [html.light_&]:bg-[radial-gradient(ellipse_at_50%_45%,rgba(99,102,241,0.08),transparent_60%)] pointer-events-none" />

              {/* Concentric rings */}
              <div className="absolute w-[280px] h-[280px] rounded-full border border-[#53f5dc]/20 [html.light_&]:border-teal-500/40 pointer-events-none" />
              <div className="absolute w-[210px] h-[210px] rounded-full border border-[#9e8cff]/30 [html.light_&]:border-indigo-500/40 pointer-events-none" />

              {/* Center Emblem: Large DevSparks Logo */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.06 }}
                className="relative z-10 w-40 h-40 sm:w-44 sm:h-44 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/70 shadow-[0_0_55px_rgba(245,158,11,0.35)] [html.light_&]:shadow-[0_12px_35px_rgba(245,158,11,0.28)]"
              >
                <Image
                  src="/images/devsparks.jpg"
                  alt="DevSparks Logo"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Mini Stat 1 (Top Left) */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-5 left-5 z-20 px-3.5 py-2.5 rounded-2xl bg-[#11182b]/90 [html.light_&]:bg-white/95 border border-white/[0.12] [html.light_&]:border-slate-200/90 [html.light_&]:shadow-md backdrop-blur-md shadow-lg"
              >
                <span className="font-heading font-bold text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] block">
                  Design + code
                </span>
                <span className="text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500">One focused team</span>
              </motion.div>

              {/* Mini Stat 2 (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-5 right-5 z-20 px-3.5 py-2.5 rounded-2xl bg-[#11182b]/90 [html.light_&]:bg-white/95 border border-white/[0.12] [html.light_&]:border-slate-200/90 [html.light_&]:shadow-md backdrop-blur-md shadow-lg text-right"
              >
                <span className="font-heading font-bold text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] block">
                  Built around you
                </span>
                <span className="text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500">Not one-size-fits-all</span>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Copy & Checklist */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="text-[#53f5dc] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-3">
              A little about us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#f5f7ff] tracking-tight leading-[1.12] mb-6">
              Small details.
              <br />
              <span className="text-gradient">Big-picture thinking.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#a3adc8] leading-relaxed mb-8">
              <p>
                DevSparks is a digital studio for people who want to build something
                meaningful. We bring design, development and practical problem-solving
                together to make technology feel simpler and work harder for your
                business.
              </p>
              <p>
                Whether you&apos;re launching a new idea or improving an existing
                product, our focus is the same: clear communication, thoughtful
                execution and a result that makes sense for your users.
              </p>
            </div>

            {/* Checkmark Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#e6ebff]">
                  <span className="text-[#53f5dc] font-bold">✦</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.04] text-[#f5f7ff] font-bold text-xs sm:text-sm border border-white/[0.12] transition-all duration-200 hover:bg-white/[0.08] hover:border-white/[0.2] hover:-translate-y-0.5"
            >
              Tell us your idea
              <ArrowUpRight className="w-4 h-4 text-[#53f5dc]" />
            </Link>
          </div>
        </div>

        {/* Bottom 4 Highlight Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/[0.09] [html.light_&]:border-slate-200 [html.light_&]:bg-white [html.light_&]:shadow-md rounded-2xl mt-14 bg-white/[0.02] divide-y lg:divide-y-0 divide-x-0 sm:divide-x divide-white/[0.09] [html.light_&]:divide-slate-200 overflow-hidden">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-5 sm:p-6 text-center">
              <span className="font-heading font-bold text-2xl sm:text-3xl text-[#f5f7ff] [html.light_&]:text-[#0f172a] tracking-tight block mb-1">
                {stat.value}
              </span>
              <span className="text-[11px] sm:text-xs text-[#a3adc8] [html.light_&]:text-slate-600">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

