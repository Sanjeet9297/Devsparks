import React from "react";
import Image from "next/image";
import {
  Code2,
  Cpu,
  Layers,
  LifeBuoy,
  MessageSquare,
  Target,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { whyDevSparksData, technologyCategories } from "@/data/technologies";

const WHY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Target,
  Cpu,
  Layers,
  Code2,
  MessageSquare,
  LifeBuoy,
};

function TechIcon({ tech }: { tech: string }) {
  switch (tech) {
    case "HTML":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#E34F26" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#EF652A" />
          <path d="M7.5 7.5h9l-.3 2.5H10l.2 2h5.7l-.5 5-3.4 1-3.4-1-.2-2.5h2.1l.1 1 1.4.4 1.4-.4.2-1.8H8.1L7.5 7.5z" fill="#FFFFFF" />
        </svg>
      );
    case "CSS":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572B6" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33A9DC" />
          <path d="M7.5 7.5h9l-.2 2.3H10l.2 2h5.8l-.5 5.2-3.5 1-3.5-1-.2-2.4h2.1l.1 1 1.5.4 1.5-.4.2-1.9H8.1l-.2-2.2h6.2l.2-1.7H7.7L7.5 7.5z" fill="#FFFFFF" />
        </svg>
      );
    case "React.js":
    case "React Native":
      return (
        <Image
          src="/images/React-icon.svg.webp"
          alt={tech}
          width={18}
          height={18}
          className="w-[18px] h-[18px] object-contain shrink-0"
        />
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
          <circle cx="12" cy="12" r="10" fill="currentColor" className="text-white [html.light_&]:text-slate-900" />
          <path
            d="M8.5 16V8L16.5 18M15.5 8V13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-[#07112b] [html.light_&]:text-white"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
          <text x="12.5" y="16.5" textAnchor="middle" fill="#111827" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            JS
          </text>
        </svg>
      );
    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
          <text x="12" y="16.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            TS
          </text>
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="#38BDF8">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
        </svg>
      );
    case "Node.js":
      return (
        <Image
          src="/images/nodejs.png"
          alt="Node.js"
          width={18}
          height={18}
          className="w-[18px] h-[18px] object-contain shrink-0"
        />
      );
    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#1E293B" stroke="#94A3B8" strokeWidth="1" />
          <text x="12" y="15.5" textAnchor="middle" fill="#F8FAFC" fontSize="8.5" fontWeight="700" fontFamily="sans-serif">
            EX
          </text>
        </svg>
      );
    case "PHP":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <ellipse cx="12" cy="12" rx="10" ry="6.5" fill="#777BB4" />
          <text x="12" y="14.5" textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontWeight="800" fontFamily="sans-serif">
            PHP
          </text>
        </svg>
      );
    case "Laravel":
      return (
        <Image
          src="/images/Laravel-Logo.wine.png"
          alt="Laravel"
          width={18}
          height={18}
          className="w-[18px] h-[18px] object-contain shrink-0"
        />
      );
    case "Java":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
          <path d="M8.5 17.5c2.5 1 6.5 1 8-.5M7 14.5c3 1 8 .8 9.5-.5" stroke="#EA2D2E" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M12.5 3.5c1.5 1.8-1.8 2.8-.3 4.8M15 4.5c1 1.4-1.2 2.2-.2 3.8" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M7.5 11.5h8.5v2a3.5 3.5 0 0 1-3.5 3.5H11a3.5 3.5 0 0 1-3.5-3.5v-2z" stroke="#5382A1" strokeWidth="1.6" />
          <path d="M16 12h1.5a1.5 1.5 0 0 1 0 3H16" stroke="#5382A1" strokeWidth="1.5" />
        </svg>
      );
    case "Python":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <path d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3 6.6 3 11s2.7 4.2 2.7 4.2h1.6v-2.1s-.1-2.7 2.6-2.7h4.4s2.5.1 2.5-2.4V4.9s.4-2.4-4.9-2.4zM9.6 3.9a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" fill="#3776AB" />
          <path d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s3.1.4 3.1-4-2.7-4.2-2.7-4.2h-1.6v2.1s.1 2.7-2.6 2.7H9.7s-2.5-.1-2.5 2.4v3.1s-.4 2.4 4.9 2.4zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" fill="#FFD43B" />
        </svg>
      );
    case "AI / ML":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="#BD8CFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" fill="#BD8CFF" fillOpacity="0.2" />
          <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
        </svg>
      );
    case "Android":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="#3DDC84">
          <path d="M17.6 9.48l1.44-2.5a.4.4 0 0 0-.7-.4l-1.46 2.53a7.1 7.1 0 0 0-9.76 0L5.66 6.58a.4.4 0 0 0-.7.4l1.44 2.5A6.9 6.9 0 0 0 3 15.5h18a6.9 6.9 0 0 0-3.4-6.02zM9 13a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm6 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
        </svg>
      );
    case "iOS":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="currentColor">
          <path
            className="text-white [html.light_&]:text-slate-900"
            d="M16.36 12.63c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.26-.13-2.47.74-3.11.74-.64 0-1.63-.72-2.68-.7-1.38.02-2.65.8-3.36 2.04-1.44 2.49-.37 6.18 1.03 8.2.68.99 1.5 2.1 2.57 2.06 1.03-.04 1.42-.67 2.67-.67 1.24 0 1.6.67 2.68.65 1.11-.02 1.81-1 2.49-2 .78-1.15 1.1-2.26 1.12-2.32-.03-.01-2.17-.83-2.19-3.29zM14.3 6.53c.57-.69.95-1.65.85-2.6-.82.03-1.81.55-2.4 1.24-.52.6-.98 1.58-.86 2.51.91.07 1.84-.46 2.41-1.15z"
          />
        </svg>
      );
    case "Flutter":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
          <path d="M14.3 3L4.5 12.8l3 3L20.3 3h-6z" fill="#54C5F8" />
          <path d="M14.3 11.8L9.2 16.9l3 3 8.1-8.1h-6z" fill="#54C5F8" />
          <path d="M12.2 19.9l2.6 2.6h5.5l-5.1-5.1-3 2.5z" fill="#01579B" />
          <path d="M9.2 16.9l3-3 3 3-3 3-3-3z" fill="#29B6F6" />
        </svg>
      );
    case "MongoDB":
      return (
        <Image
          src="/images/mongo db.png"
          alt="MongoDB"
          width={18}
          height={18}
          className="w-[18px] h-[18px] object-contain shrink-0"
        />
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke="#00758F" strokeWidth="1.8" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" stroke="#00758F" strokeWidth="1.8" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" stroke="#F29111" strokeWidth="1.8" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none" stroke="#336791" strokeWidth="1.8">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
          <path d="M5 12v6c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-6" />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
          <path d="M4.5 16.2c4.5 2.6 10.5 2.6 15 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M18 14.8l1.8 1.4-1.2 2" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="12" y="13" textAnchor="middle" fill="currentColor" className="text-white [html.light_&]:text-slate-900" fontSize="8" fontWeight="800" fontFamily="sans-serif">
            AWS
          </text>
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="none">
          <path d="M5.5 17.5L8 4.5l3.5 6.5-6 6.5z" fill="#FFA000" />
          <path d="M5.5 17.5l6-6.5 2.5-4.5 4.5 11-6.5 3.5-6.5-3.5z" fill="#FFCA28" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="#2496ED">
          <rect x="4" y="9" width="3" height="2.6" rx="0.4" />
          <rect x="7.8" y="9" width="3" height="2.6" rx="0.4" />
          <rect x="11.6" y="9" width="3" height="2.6" rx="0.4" />
          <rect x="7.8" y="5.7" width="3" height="2.6" rx="0.4" />
          <rect x="11.6" y="5.7" width="3" height="2.6" rx="0.4" />
          <path d="M2.5 13h15.5c1.5 0 2.5-.8 3-1.8.8.4 1.3 1.2 1.2 2.2-.3 3.2-3.4 5.6-8.2 5.6-6.4 0-11-3.2-11.5-6z" />
        </svg>
      );
    case "cPanel":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FF6C2C" />
          <text x="12" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="800" fontFamily="sans-serif">
            cP
          </text>
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.5" r="1.3" fill="#FFFFFF" />
          <circle cx="12" cy="15.5" r="1.3" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="1.3" fill="#FFFFFF" />
          <path d="M12 9.5v5M12 10.5l2.5 1.5" stroke="#FFFFFF" strokeWidth="1.3" />
        </svg>
      );
    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="currentColor">
          <path
            className="text-white [html.light_&]:text-slate-900"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2z"
          />
        </svg>
      );
    case "Selenium":
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#43B02A" />
          <text x="12" y="16" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800" fontFamily="sans-serif">
            Se
          </text>
        </svg>
      );
    default:
      return <Code2 className="w-[18px] h-[18px] text-[#53f5dc] shrink-0" />;
  }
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
        {/* Why Choose DevSparks */}
        <div className="max-w-2xl mb-12">
          <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-2.5">
            Why Choose DevSparks
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.12]">
            A technology partner built for{" "}
            <span className="text-[#f59e0b]">long-term growth.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {whyDevSparksData.map((item) => {
            const Icon = WHY_ICONS[item.icon] || Code2;
            return (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white [html.light_&]:shadow-md [html.light_&]:shadow-slate-200/40 border border-blue-400/20 [html.light_&]:border-slate-200/90 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/45 [html.light_&]:hover:shadow-lg hover:-translate-y-1 shadow-[0_12px_35px_rgba(0,0,0,0.25)]"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-[#f59e0b] shrink-0 shadow-[0_0_18px_rgba(56,189,248,0.16)]">
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="font-heading font-bold text-base sm:text-lg text-[#f5f7ff] [html.light_&]:text-[#0f172a]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-xs sm:text-[13px] text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Technologies We Use */}
        <div
          id="technologies"
          className="pt-14 border-t border-white/[0.08] [html.light_&]:border-slate-200"
        >
          <div className="max-w-2xl mb-10">
            <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-2.5">
              Technologies We Use
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-[36px] font-bold text-white [html.light_&]:text-slate-900 tracking-tight leading-[1.15]">
              Modern, battle-tested tools across{" "}
              <span className="text-[#f59e0b]">the full stack.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {technologyCategories.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-white border border-blue-400/20 [html.light_&]:border-slate-200 p-5 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.2)] [html.light_&]:shadow-sm"
              >
                <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-[#f59e0b] mb-4">
                  {group.category}
                </h3>
                <ul className="space-y-2.5">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="text-xs sm:text-[13px] font-medium text-[#dce2f7] [html.light_&]:text-slate-700 flex items-center gap-2.5"
                    >
                      <TechIcon tech={tech} />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
