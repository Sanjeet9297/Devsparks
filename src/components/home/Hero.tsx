"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Headphones,
  Rocket,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";

const TECH_BADGES_LEFT = [
  { label: "React.js", color: "text-cyan-400", dot: "bg-cyan-400" },
  { label: "Node.js", color: "text-emerald-400", dot: "bg-emerald-400" },
  { label: "React Native", color: "text-sky-400", dot: "bg-sky-400" },
];

const TECH_BADGES_RIGHT = [
  { label: "Laravel", color: "text-rose-400", dot: "bg-rose-400" },
  { label: "PHP", color: "text-indigo-400", dot: "bg-indigo-400" },
  { label: "MongoDB", color: "text-green-400", dot: "bg-green-400" },
];

const TRUST_ITEMS = [
  { icon: Rocket, label: "Modern Technology" },
  { icon: ShieldCheck, label: "Secure & Reliable" },
  { icon: Zap, label: "High Performance" },
  { icon: Headphones, label: "24/7 Support" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-10 pb-14 md:pt-16 md:pb-16 overflow-hidden bg-[radial-gradient(ellipse_75%_60%_at_70%_40%,rgba(37,99,235,0.22),transparent_65%),radial-gradient(ellipse_45%_45%_at_90%_85%,rgba(249,115,22,0.22),transparent_60%)]"
      aria-label="Hero Introduction"
    >
      {/* Left subtle dot matrix */}
      <div
        className="hidden xl:grid grid-cols-3 gap-3 absolute left-6 top-28 opacity-35 pointer-events-none"
        aria-hidden="true"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
        ))}
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center min-h-[500px]">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#f59e0b]/40 bg-[#0d1836]/90 text-slate-200 text-xs font-semibold mb-6 shadow-sm">
              <Zap className="w-3.5 h-3.5 text-[#f59e0b] fill-[#f59e0b]" />
              <span>Innovate &bull; Develop &bull; Grow</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[58px] font-bold text-[#f5f7ff] [html.light_&]:text-slate-900 tracking-tight leading-[1.06] mb-5">
              Turn Your Ideas
              <br />
              Into{" "}
              <span className="text-[#f59e0b]">Reality</span>
            </h1>

            <p className="max-w-[490px] text-base sm:text-lg text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed mb-8">
              At DevSparks, we build modern web &amp; mobile solutions with
              cutting-edge technology.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <Link
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-sm shadow-[0_10px_28px_rgba(245,158,11,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(245,158,11,0.45)]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0c1631]/80 [html.light_&]:bg-white text-white [html.light_&]:text-slate-800 font-semibold text-sm border border-white/25 [html.light_&]:border-slate-300 transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5"
              >
                Our Services
              </Link>
            </div>
          </div>

          {/* Right Column: Laptop + Floating Tech Badges */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4">
            {/* Cyan & Orange Glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-500/25 blur-[90px] -z-10 pointer-events-none" />
            <div className="absolute right-4 bottom-4 w-56 h-56 rounded-full bg-orange-500/25 blur-[80px] -z-10 pointer-events-none" />

            <div className="relative w-full max-w-[540px] flex items-center justify-center">
              {/* Left Floating Tech Pills */}
              <div className="hidden sm:flex flex-col gap-3.5 absolute -left-2 lg:-left-4 top-6 z-20">
                {TECH_BADGES_LEFT.map((tech, idx) => (
                  <motion.div
                    key={tech.label}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0b1533]/90 backdrop-blur-md border border-white/15 shadow-xl ${
                      idx === 1 ? "-translate-x-4" : ""
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${tech.dot}`} />
                    <span className={`text-xs font-bold ${tech.color}`}>
                      {tech.label}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Laptop Image */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative w-[290px] sm:w-[400px] md:w-[440px] aspect-[16/11]"
              >
                <Image
                  src="/images/laptop.png"
                  alt="DevSparks futuristic development laptop"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_20px_50px_rgba(37,99,235,0.45)]"
                />
              </motion.div>

              {/* Right Floating Tech Pills */}
              <div className="hidden sm:flex flex-col gap-3.5 absolute -right-2 lg:-right-3 top-8 z-20">
                {TECH_BADGES_RIGHT.map((tech, idx) => (
                  <motion.div
                    key={tech.label}
                    animate={{ y: [0, 6, 0] }}
                    transition={{
                      duration: 3.2 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0b1533]/90 backdrop-blur-md border border-white/15 shadow-xl ${
                      idx === 1 ? "translate-x-3" : ""
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${tech.dot}`} />
                    <span className={`text-xs font-bold ${tech.color}`}>
                      {tech.label}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Trust Items */}
        <div className="mt-10 pt-6 border-t border-white/10 [html.light_&]:border-slate-200 grid grid-cols-2 md:grid-cols-4 gap-4">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center justify-center md:justify-start gap-3 px-3 py-2"
              >
                <span className="w-8 h-8 rounded-lg bg-[#f59e0b]/15 border border-[#f59e0b]/30 flex items-center justify-center text-[#f59e0b] shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-200 [html.light_&]:text-slate-700">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
