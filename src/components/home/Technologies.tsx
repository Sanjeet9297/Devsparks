import React from "react";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { whyDevSparksData, coreTechnologies } from "@/data/technologies";

function TechBadgeIcon({ tech }: { tech: string }) {
  if (tech === "React") {
    return (
      <Image
        src="/images/React-icon.svg.webp"
        alt="React"
        width={18}
        height={18}
        className="w-[18px] h-[18px] object-contain shrink-0"
      />
    );
  }
  if (tech === "Node.js") {
    return (
      <Image
        src="/images/nodejs.png"
        alt="Node.js"
        width={18}
        height={18}
        className="w-[18px] h-[18px] object-contain shrink-0"
      />
    );
  }
  if (tech === "Next.js") {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
        <circle cx="12" cy="12" r="10" fill="currentColor" className="text-white [html.light_&]:text-slate-900" />
        <path
          d="M9 15.5V8.5L16.5 17.5M15 8.5V13"
          stroke="currentColor"
          strokeWidth="1.8"
          
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[#07112b] [html.light_&]:text-white"
        />
      </svg>
    );
  }
  if (tech === "TypeScript") {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <text
          x="12"
          y="16"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="800"
          fontFamily="sans-serif"
        >
          TS
        </text>
      </svg>
    );
  }
  if (tech === "Tailwind CSS") {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="#38BDF8">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
      </svg>
    );
  }
  if (tech === "PostgreSQL") {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="#60A5FA" strokeWidth="1.9">
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
        <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
      </svg>
    );
  }
  if (tech === "REST & GraphQL") {
    return (
      <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="#E879F9" strokeWidth="1.8">
        <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" />
        <polygon points="12,3 20,16.5 4,16.5" />
        <circle cx="12" cy="3" r="1.4" fill="#E879F9" />
        <circle cx="20" cy="7.5" r="1.4" fill="#E879F9" />
        <circle cx="20" cy="16.5" r="1.4" fill="#E879F9" />
        <circle cx="12" cy="21" r="1.4" fill="#E879F9" />
        <circle cx="4" cy="16.5" r="1.4" fill="#E879F9" />
        <circle cx="4" cy="7.5" r="1.4" fill="#E879F9" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="#F59E0B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.5 19H9a5 5 0 1 1 .9-9.92A6 6 0 0 1 21 11.5a4.5 4.5 0 0 1-3.5 7.5z" />
    </svg>
  );
}

export default function Technologies() {
  return (
    <section className="py-16 md:py-24 border-t border-white/[0.08] [html.light_&]:border-slate-200 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent">
      {/* Ambient blue & orange glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute right-0 bottom-10 w-96 h-96 rounded-full bg-orange-500/15 blur-[130px]" />
      </div>

      <Container>
        <div className="max-w-2xl mb-12">
          <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-2.5">
            Why DevSparks
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.12]">
            A partner that cares about{" "}
            <span className="text-[#f59e0b]">the whole picture.</span>
          </h2>
        </div>

        {/* 6 Benefit Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {whyDevSparksData.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white [html.light_&]:shadow-md [html.light_&]:shadow-slate-200/40 border border-blue-400/20 [html.light_&]:border-slate-200/90 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/45 [html.light_&]:hover:shadow-lg hover:-translate-y-1 shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-lg shrink-0 shadow-[0_0_18px_rgba(56,189,248,0.16)]">
                  {item.icon}
                </span>
                <h3 className="font-heading font-bold text-base sm:text-lg text-[#f5f7ff] [html.light_&]:text-[#0f172a]">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-[13px] text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Modern Tech Foundation Pill Ribbon */}
        <div className="text-center pt-8 border-t border-white/[0.06] [html.light_&]:border-slate-200">
          <span className="text-xs uppercase tracking-wider text-[#a3adc8] [html.light_&]:text-slate-500 font-semibold block mb-4">
            Engineered with modern, battle-tested technologies
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {coreTechnologies.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-[#f5f7ff]/95 [html.light_&]:text-[#0f172a] bg-[#07112b]/90 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200/90 hover:border-[#f59e0b]/50 [html.light_&]:shadow-sm transition-all hover:-translate-y-0.5"
              >
                <TechBadgeIcon tech={tech} />
                <span>{tech}</span>
              </span>
            ))}
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold text-[#f59e0b] bg-[#f59e0b]/10 border border-[#f59e0b]/35 hover:bg-[#f59e0b]/20 transition-all hover:-translate-y-0.5">
              + More
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

