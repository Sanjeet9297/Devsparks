"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Code2,
  Globe,
  Layers,
  Lightbulb,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import { servicesData } from "@/data/services";
import { API_BASE_URL, ServiceItem as AdminServiceItem } from "@/lib/adminApi";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe,
  Smartphone,
  Sparkles,
  Terminal,
  ShoppingBag,
  Layers,
  Code2,
};

export default function Services() {
  const [liveServices, setLiveServices] = useState<
    { id: string; title: string; description: string; icon: string }[]
  >([]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/api/v1/public/services`)
      .then((res) => res.json())
      .then((payload) => {
        if (cancelled || !payload?.success || !Array.isArray(payload.data)) return;
        if (payload.data.length > 0) {
          setLiveServices(
            (payload.data as AdminServiceItem[]).map((s) => ({
              id: s._id,
              title: s.title,
              description: s.description,
              icon: s.icon || "Code2",
            }))
          );
        }
      })
      .catch(() => {
        // Fallback to static servicesData
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const items =
    liveServices.length > 0
      ? liveServices
      : servicesData.map((s) => ({
          id: s.id,
          title: s.title,
          description: s.description,
          icon: s.iconName,
        }));

  return (
    <section
      id="services"
      className="py-14 md:py-20 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent"
    >
      {/* Ambient blue & orange glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute right-0 top-12 w-96 h-96 rounded-full bg-orange-500/15 blur-[130px]" />
      </div>

      <Container>
        {/* Top Header + Blended Cloud Server Stack Artwork */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <div className="lg:col-span-6">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.1] mb-3.5">
              Our <span className="text-[#f59e0b]">Services</span>
            </h1>
            <p className="text-sm sm:text-base text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed max-w-md">
              Comprehensive development services to bring your ideas to life.
            </p>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="neon-blend-frame relative w-full max-w-[340px] aspect-[4/3]"
            >
              <Image
                src="/images/Neon Cloud Server Stack.png"
                alt="DevSparks Cloud, Backend and Full-Stack Development Services"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 340px"
                className="object-cover mix-blend-lighten [html.light_&]:mix-blend-normal"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030817_92%)] [html.light_&]:hidden"
              />
            </motion.div>
          </div>
        </div>

        {/* 3x2 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((service) => {
            const Icon = ICON_MAP[service.icon] || Code2;
            return (
              <div
                key={service.id}
                className="group rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 backdrop-blur-xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/45 shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-sky-400 mb-5 group-hover:scale-105 transition-transform shadow-[0_0_20px_rgba(56,189,248,0.18)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-heading text-lg font-bold text-white [html.light_&]:text-slate-900 mb-2">
                    {service.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f59e0b] hover:underline"
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom Custom Idea CTA Banner */}
        <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#07112b]/95 via-[#091638]/95 to-[#1f1312]/90 [html.light_&]:from-indigo-50 [html.light_&]:to-amber-50 border border-blue-400/25 [html.light_&]:border-slate-200 p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_15px_40px_rgba(0,0,0,0.3)]">
          <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
            <span className="w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-[#f59e0b] shrink-0 shadow-[0_0_24px_rgba(56,189,248,0.2)]">
              <Lightbulb className="w-6 h-6" />
            </span>
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white [html.light_&]:text-slate-900">
                Have a Custom Idea?
              </h3>
              <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 mt-0.5">
                Let&apos;s build something amazing together.
              </p>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm shadow-[0_10px_24px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5 shrink-0"
          >
            Get a Quote
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
