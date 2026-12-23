"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import { trackEvent } from "@/lib/analytics";

export default function FinalCTA() {
  return (
    <section className="py-14 md:py-20 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent">
      <Container>
        <div className="rounded-3xl bg-gradient-to-br from-[#081534] via-[#0c1d45] to-[#1d1314] [html.light_&]:from-slate-900 [html.light_&]:via-[#0b193c] [html.light_&]:to-[#1f1312] border border-blue-400/25 p-8 sm:p-12 md:p-14 text-center shadow-[0_24px_60px_rgba(0,0,0,0.4)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[480px] h-[220px] rounded-full bg-blue-500/20 blur-[90px]"
          />

          <div className="relative z-10 max-w-2xl mx-auto">
            <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-3">
              Ready to Build?
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight leading-[1.12] mb-4">
              Have an Idea? Let&apos;s Build{" "}
              <span className="text-[#f59e0b]">Something Amazing.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#cbd4f1] leading-relaxed mb-8">
              Tell us about your project and discover how DevSparks can help turn
              your vision into a powerful digital solution.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("start_project_click", { location: "final_cta" })
                }
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-sm shadow-[0_10px_28px_rgba(245,158,11,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(245,158,11,0.5)]"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white/[0.08] text-white font-semibold text-sm border border-white/20 transition-all duration-200 hover:bg-white/[0.14] hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-[#f59e0b]" />
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
