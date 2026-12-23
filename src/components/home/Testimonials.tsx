"use client";

import React, { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import Container from "@/components/ui/Container";
import { API_BASE_URL, TestimonialItem } from "@/lib/adminApi";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/api/v1/public/testimonials`)
      .then((res) => res.json())
      .then((payload) => {
        if (cancelled || !payload?.success || !Array.isArray(payload.data)) {
          return;
        }
        const published = (payload.data as TestimonialItem[]).filter(
          (item) => item.status === "published" && item.quote && item.clientName
        );
        setTestimonials(published);
      })
      .catch(() => {
        // Keep empty when unreachable; never render fabricated reviews
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      id="testimonials"
      className="py-14 md:py-20 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent"
    >
      <Container>
        <div className="max-w-2xl mb-10">
          <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-2.5">
            Client Feedback
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white [html.light_&]:text-slate-900 tracking-tight">
            Trusted by{" "}
            <span className="text-[#f59e0b]">growing businesses.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((item) => (
            <div
              key={item._id}
              className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 p-6 flex flex-col justify-between shadow-[0_12px_35px_rgba(0,0,0,0.25)] [html.light_&]:shadow-md"
            >
              <div>
                <Quote className="w-6 h-6 text-[#f59e0b] mb-4" />
                <p className="text-xs sm:text-sm text-[#dce2f7] [html.light_&]:text-slate-700 leading-relaxed mb-5">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-white/[0.08] [html.light_&]:border-slate-100">
                <p className="font-heading font-bold text-sm text-white [html.light_&]:text-slate-900">
                  {item.clientName}
                </p>
                {item.company && (
                  <p className="text-xs text-[#a3adc8] [html.light_&]:text-slate-500">
                    {item.company}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
