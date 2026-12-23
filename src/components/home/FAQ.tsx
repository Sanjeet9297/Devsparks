"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import { useSiteContent } from "@/lib/siteContent";

interface FAQProps {
  headingAs?: "h1" | "h2";
}

export default function FAQ({ headingAs = "h2" }: FAQProps) {
  const site = useSiteContent();
  const faqs = site.faqs || [];
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const HeadingTag = headingAs;

  return (
    <section
      id="faq"
      className="py-14 md:py-20 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent"
    >
      {/* Ambient blue & orange glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-orange-500/15 blur-[130px]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Accordion */}
          <div className="lg:col-span-7">
            <HeadingTag className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white [html.light_&]:text-slate-900 leading-[1.12] mb-3">
              Frequently Asked{" "}
              <span className="text-[#f59e0b]">Questions</span>
            </HeadingTag>
            <p className="text-sm sm:text-base text-[#a3adc8] [html.light_&]:text-slate-600 mb-8 max-w-xl">
              Find quick answers to common questions about our services.
            </p>

            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={`${item.question}-${idx}`}
                    className={`rounded-xl bg-[#07112b]/85 [html.light_&]:bg-white border transition-colors ${
                      isOpen
                        ? "border-blue-400/45 [html.light_&]:border-blue-400"
                        : "border-blue-400/20 [html.light_&]:border-slate-200 hover:border-blue-400/35"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-heading font-semibold text-sm sm:text-base text-white [html.light_&]:text-slate-900">
                        {item.question}
                      </span>
                      <span className="w-7 h-7 rounded-lg bg-blue-500/15 text-blue-400 flex items-center justify-center shrink-0">
                        {isOpen ? (
                          <Minus className="w-4 h-4" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-4 text-xs sm:text-sm text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed border-t border-white/[0.06] [html.light_&]:border-slate-100 pt-3">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 3D Question Mark Artwork + Help Card */}
          <div className="lg:col-span-5 flex flex-col justify-between items-center gap-6">
            <div className="neon-blend-frame relative w-full max-w-[440px] flex-1 min-h-[260px]">
              <Image
                src="/images/faq.jpeg"
                alt="DevSparks Frequently Asked Questions"
                fill
                sizes="(max-width: 768px) 100vw, 440px"
                className="object-cover object-center mix-blend-lighten [html.light_&]:mix-blend-normal"
              />
              {/* Edge vignette so zero rectangular border is visible */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030817_92%)] [html.light_&]:hidden"
              />
            </div>

            <div className="w-full max-w-[440px] rounded-2xl bg-[#07112b]/90 [html.light_&]:bg-white border border-blue-400/25 [html.light_&]:border-slate-200 p-6 sm:p-7 text-center shadow-[0_15px_40px_rgba(0,0,0,0.35)] [html.light_&]:shadow-lg backdrop-blur-xl">
              <h2 className="font-heading text-lg sm:text-xl font-bold text-white [html.light_&]:text-slate-900 mb-1.5">
                Still have questions?
              </h2>
              <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 mb-5">
                We&apos;re here to help!
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs sm:text-sm shadow-[0_10px_24px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(245,158,11,0.45)]"
              >
                Contact Us
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
