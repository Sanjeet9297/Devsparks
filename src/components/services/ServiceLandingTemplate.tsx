"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Minus,
  Plus,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { ServicePageContent } from "@/data/servicePages";
import { trackEvent } from "@/lib/analytics";

interface ServiceLandingTemplateProps {
  data: ServicePageContent;
}

export default function ServiceLandingTemplate({
  data,
}: ServiceLandingTemplateProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    trackEvent("service_page_view", { service: data.slug });
  }, [data.slug]);

  return (
    <div className="w-full">
      {/* Breadcrumb & Hero */}
      <section className="pt-10 pb-14 md:pt-14 md:pb-20 relative overflow-hidden">
        <Container>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-[#a3adc8] [html.light_&]:text-slate-500 mb-6"
          >
            <Link href="/" className="hover:text-[#f59e0b] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link
              href="/services"
              className="hover:text-[#f59e0b] transition-colors"
            >
              Services
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white [html.light_&]:text-slate-900 font-semibold">
              {data.name}
            </span>
          </nav>

          <div className="max-w-3xl">
            <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-3">
              DevSparks Service
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.1] mb-5">
              {data.h1Prefix}{" "}
              <span className="text-[#f59e0b]">{data.h1Highlight}</span>
            </h1>
            <p className="text-base sm:text-lg text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed mb-8">
              {data.intro}
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("start_project_click", {
                    location: `service_${data.slug}`,
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-sm shadow-[0_10px_28px_rgba(245,158,11,0.32)] transition-all duration-200 hover:-translate-y-0.5"
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0c1631]/80 [html.light_&]:bg-white text-white [html.light_&]:text-slate-800 font-semibold text-sm border border-blue-400/30 [html.light_&]:border-slate-300 transition-all duration-200 hover:border-blue-400"
              >
                Explore Our Work
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Business Benefits */}
      <section className="py-14 border-t border-white/[0.08] [html.light_&]:border-slate-200">
        <Container>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 mb-8">
            Business <span className="text-[#f59e0b]">Benefits</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.benefits.map((b) => (
              <div
                key={b.title}
                className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 p-6"
              >
                <h3 className="font-heading font-bold text-base text-white [html.light_&]:text-slate-900 mb-2">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                  {b.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Features & Technologies */}
      <section className="py-14 border-t border-white/[0.08] [html.light_&]:border-slate-200">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 mb-6">
                Key <span className="text-[#f59e0b]">Capabilities</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {data.features.map((feat) => (
                  <div
                    key={feat}
                    className="flex items-start gap-2.5 p-4 rounded-xl bg-[#07112b]/75 [html.light_&]:bg-white border border-blue-400/15 [html.light_&]:border-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#f59e0b] shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#dce2f7] [html.light_&]:text-slate-700 font-medium">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 mb-6">
                Core <span className="text-[#f59e0b]">Technologies</span>
              </h2>
              <div className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 p-6">
                <div className="flex flex-wrap gap-2.5">
                  {data.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-500/10 [html.light_&]:bg-slate-100 border border-blue-400/25 [html.light_&]:border-slate-200 text-[#dce2f7] [html.light_&]:text-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Process */}
      <section className="py-14 border-t border-white/[0.08] [html.light_&]:border-slate-200">
        <Container>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 mb-8">
            Our Delivery <span className="text-[#f59e0b]">Process</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {data.process.map((p) => (
              <div
                key={p.step}
                className="p-6 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border-t-2 border-t-[#f59e0b] border-x border-b border-blue-400/20 [html.light_&]:border-slate-200"
              >
                <span className="inline-block text-[11px] font-bold text-sky-400 [html.light_&]:text-blue-700 mb-2">
                  STEP {p.step}
                </span>
                <h3 className="font-heading font-bold text-base text-white [html.light_&]:text-slate-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                  {p.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Solution Examples */}
      <section className="py-14 border-t border-white/[0.08] [html.light_&]:border-slate-200">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900">
              What We <span className="text-[#f59e0b]">Build</span>
            </h2>
            <Link
              href="/portfolio"
              className="text-xs font-bold text-[#f59e0b] hover:underline"
            >
              View Live Portfolio &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {data.deliverableExamples.map((ex) => (
              <div
                key={ex.title}
                className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 p-6"
              >
                <h3 className="font-heading font-bold text-lg text-white [html.light_&]:text-slate-900 mb-2">
                  {ex.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed mb-4">
                  {ex.scope}
                </p>
                <div className="flex flex-wrap gap-2">
                  {ex.stack.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.04] [html.light_&]:bg-slate-100 border border-white/[0.08] [html.light_&]:border-slate-200 text-[#cbd4f1] [html.light_&]:text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQs */}
      <section className="py-14 border-t border-white/[0.08] [html.light_&]:border-slate-200">
        <Container>
          <div className="max-w-3xl">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white [html.light_&]:text-slate-900 mb-6">
              Frequently Asked{" "}
              <span className="text-[#f59e0b]">Questions</span>
            </h2>
            <div className="space-y-3">
              {data.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="font-heading font-semibold text-sm sm:text-base text-white [html.light_&]:text-slate-900">
                        {faq.question}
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
                      <div className="px-5 pb-4 pt-3 border-t border-white/[0.06] [html.light_&]:border-slate-100 text-xs sm:text-sm text-[#b7c1db] [html.light_&]:text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 border-t border-white/[0.08] [html.light_&]:border-slate-200">
        <Container>
          <div className="rounded-3xl bg-gradient-to-r from-[#081534] via-[#0c1d45] to-[#1f1312] border border-blue-400/25 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
                Ready to discuss your {data.name.toLowerCase()} project?
              </h2>
              <p className="text-xs sm:text-sm text-[#cbd4f1] max-w-xl">
                Share your goals and timeline with DevSparks and receive a clear
                implementation plan.
              </p>
            </div>
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("start_project_click", {
                  location: `service_bottom_${data.slug}`,
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-sm shrink-0"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
