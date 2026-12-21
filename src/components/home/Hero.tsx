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

function ReactIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-cyan-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NodeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
      <text x="12" y="14.5" textAnchor="middle" fontSize="7.5" fontWeight="bold" fill="currentColor" stroke="none">JS</text>
    </svg>
  );
}

function LaravelIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-rose-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M4 5l4-2 4 2v8l-4 2-4-2V5z" />
      <path d="M12 13l4-2 4 2v4l-4 2-4-2v-4z" />
      <path d="M8 7l4 2v6l-4 2" />
    </svg>
  );
}

function PhpIcon() {
  return (
    <span className="px-1.5 py-0.5 rounded-full bg-indigo-500/25 border border-indigo-400/50 text-[10px] font-black italic text-indigo-300 leading-none shrink-0">
      php
    </span>
  );
}

function MongoIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-500 shrink-0" fill="currentColor">
      <path d="M12 2C9.2 6.2 7.5 9.8 7.5 13.2c0 3.2 1.9 5.6 4.1 6.7l.4 2.1h.4l.3-2.1c2.2-1.1 4-3.5 4-6.7C16.7 9.8 14.8 6.2 12 2z" />
    </svg>
  );
}

const TECH_BADGES_LEFT = [
  { label: "React.js", icon: ReactIcon, offset: "translate-x-2" },
  { label: "Node.js", icon: NodeIcon, offset: "-translate-x-4" },
  { label: "React Native", icon: ReactIcon, offset: "translate-x-0" },
];

const TECH_BADGES_RIGHT = [
  { label: "Laravel", icon: LaravelIcon, offset: "translate-x-0" },
  { label: "PHP", icon: PhpIcon, offset: "translate-x-4" },
  { label: "MongoDB", icon: MongoIcon, offset: "-translate-x-1" },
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
      className="relative pt-10 pb-14 md:pt-16 md:pb-16 overflow-hidden"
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
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-sm shadow-[0_10px_28px_rgba(245,158,11,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(245,158,11,0.45)]"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#0c1631]/80 [html.light_&]:bg-white text-white [html.light_&]:text-slate-800 font-semibold text-sm border border-white/25 [html.light_&]:border-slate-300 transition-all duration-200 hover:bg-white/10 hover:-translate-y-0.5"
              >
                Our Services
              </Link>
            </div>
          </div>

          {/* Right Column: Laptop + Screen Logo + Floating Tech Badges */}
          <div className="lg:col-span-6 relative flex items-center justify-center py-4">
            {/* Cyan & Orange Glow */}
            <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-500/25 blur-[90px] -z-10 pointer-events-none" />
            <div className="absolute right-4 bottom-4 w-56 h-56 rounded-full bg-orange-500/25 blur-[80px] -z-10 pointer-events-none" />

            <div className="relative w-full max-w-[540px] flex items-center justify-center">
              {/* Left Floating Tech Pills */}
              <div className="hidden sm:flex flex-col gap-3.5 absolute -left-2 lg:-left-4 top-6 z-20">
                {TECH_BADGES_LEFT.map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={tech.label}
                      animate={{ y: [0, -7, 0] }}
                      transition={{
                        duration: 3 + idx * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0b1533]/90 backdrop-blur-md border border-white/15 shadow-xl ${tech.offset}`}
                    >
                      <Icon />
                      <span className="text-xs font-semibold text-slate-100 whitespace-nowrap">
                        {tech.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>

              {/* Laptop Image + Screen Logo Overlay */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { duration: 0.6 },
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                }}
                className="relative w-[300px] sm:w-[410px] md:w-[450px] aspect-[16/11]"
              >
                <Image
                  src="/images/laptop.png"
                  alt="DevSparks futuristic development laptop"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_20px_50px_rgba(37,99,235,0.45)]"
                />

                {/* DevSparks Logo centered on the laptop screen */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none"
                  style={{ paddingBottom: "22%", paddingLeft: "10%" }}
                >
                  <div className="relative w-14 h-14 sm:w-20 sm:h-20 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/70 shadow-[0_0_25px_rgba(59,130,246,0.65)] mb-1.5">
                    <Image
                      src="/images/devsparks.jpg"
                      alt="DevSparks Emblem"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <span className="font-heading font-bold text-sm sm:text-lg tracking-tight text-white drop-shadow-md leading-none">
                    Dev<span className="text-[#f59e0b]">Sparks</span>
                  </span>
                  <span className="text-[8px] sm:text-[10px] text-slate-200/90 tracking-wider mt-0.5 drop-shadow">
                    Code. Build. Create.
                  </span>
                </div>
              </motion.div>

              {/* Right Floating Tech Pills */}
              <div className="hidden sm:flex flex-col gap-3.5 absolute -right-2 lg:-right-3 top-8 z-20">
                {TECH_BADGES_RIGHT.map((tech, idx) => {
                  const Icon = tech.icon;
                  return (
                    <motion.div
                      key={tech.label}
                      animate={{ y: [0, 7, 0] }}
                      transition={{
                        duration: 3.2 + idx * 0.45,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className={`flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#0b1533]/90 backdrop-blur-md border border-white/15 shadow-xl ${tech.offset}`}
                    >
                      <Icon />
                      <span className="text-xs font-semibold text-slate-100 whitespace-nowrap">
                        {tech.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Tech Badges (visible on < sm screens) */}
        <div className="sm:hidden grid grid-cols-3 gap-2.5 mt-4">
          {[...TECH_BADGES_LEFT, ...TECH_BADGES_RIGHT].map((tech, idx) => {
            const Icon = tech.icon;
            return (
              <motion.div
                key={`mob-${tech.label}`}
                animate={{ y: [0, idx % 2 === 0 ? -4 : 4, 0] }}
                transition={{
                  duration: 3 + idx * 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#0b1533]/90 [html.light_&]:bg-white border border-white/15 [html.light_&]:border-slate-200 shadow-md"
              >
                <Icon />
                <span className="text-[11px] font-semibold text-slate-100 [html.light_&]:text-slate-800 truncate">
                  {tech.label}
                </span>
              </motion.div>
            );
          })}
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
