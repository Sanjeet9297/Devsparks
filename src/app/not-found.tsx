import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Container from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="max-w-xl mx-auto text-center rounded-3xl border border-white/10 [html.light_&]:border-slate-200 bg-[#0d1222]/85 [html.light_&]:bg-white p-8 sm:p-12 shadow-2xl">
          <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-[#f59e0b]/15 text-[#f59e0b] border border-[#f59e0b]/30 mb-4">
            404 — Page Not Found
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#f5f7ff] [html.light_&]:text-slate-900 mb-3">
            This page doesn&apos;t exist.
          </h1>
          <p className="text-sm text-[#a3adc8] [html.light_&]:text-slate-600 mb-8 leading-relaxed">
            The link you followed may be broken or moved. Explore our services,
            portfolio, or reach out to discuss your project.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/15 [html.light_&]:border-slate-300 text-xs sm:text-sm font-semibold text-white [html.light_&]:text-slate-800 hover:bg-white/5"
            >
              Services
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-white/15 [html.light_&]:border-slate-300 text-xs sm:text-sm font-semibold text-white [html.light_&]:text-slate-800 hover:bg-white/5"
            >
              Contact
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
