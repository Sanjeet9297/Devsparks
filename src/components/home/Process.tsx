import React from "react";
import Container from "@/components/ui/Container";
import { processData } from "@/data/technologies";

export default function Process() {
  return (
    <section
      id="process"
      className="py-16 md:py-24 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent"
    >
      {/* Ambient blue & orange glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute right-0 bottom-10 w-80 h-80 rounded-full bg-orange-500/15 blur-[120px]" />
      </div>

      <Container>
        <div className="max-w-2xl mb-12">
          <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-2.5">
            How we work
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.12] mb-3">
            A clear path from{" "}
            <span className="text-[#f59e0b]">idea to launch.</span>
          </h2>
          <p className="text-sm sm:text-base text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
            Good outcomes come from making the process understandable,
            collaborative and focused.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {processData.map((item) => (
            <div
              key={item.step}
              className="p-6 sm:p-7 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white [html.light_&]:shadow-md [html.light_&]:shadow-slate-200/40 border-t-2 border-t-[#f59e0b] border-x border-b border-blue-400/20 [html.light_&]:border-slate-200/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/45 shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
            >
              {/* Step indicator */}
              <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-500/15 border border-blue-400/25 font-heading text-[11px] font-bold text-sky-400 [html.light_&]:text-blue-700 tracking-wider mb-4">
                STEP {item.step} / {item.phase}
              </span>

              {/* Title */}
              <h3 className="font-heading text-lg font-bold text-[#f5f7ff] [html.light_&]:text-[#0f172a] tracking-tight mb-2.5">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

