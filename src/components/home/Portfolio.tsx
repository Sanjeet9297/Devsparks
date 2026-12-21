"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { API_BASE_URL, ProjectItem as AdminProjectItem } from "@/lib/adminApi";

interface DisplayProject {
  id: string;
  title: string;
  description: string;
  artLabel: string;
  tags: string[];
  thumbnailUrl?: string;
  liveUrl?: string;
}

const ART_KEYS = [
  "brand-web",
  "mobile-product",
  "business-dashboard",
  "ai-automation-concept",
];

const artStyles: Record<
  string,
  {
    bgDark: string;
    bgLight: string;
    borderDark: string;
    borderLight: string;
    accentBorder: string;
    accentBorderLight: string;
  }
> = {
  "brand-web": {
    bgDark:
      "radial-gradient(ellipse at 50% 20%, rgba(83, 245, 220, 0.2), transparent 65%), linear-gradient(135deg, #1b2442, #101629)",
    bgLight:
      "radial-gradient(ellipse at 50% 20%, rgba(13, 148, 136, 0.15), transparent 70%), linear-gradient(135deg, #e0f2fe, #f0fdfa)",
    borderDark: "rgba(255, 255, 255, 0.08)",
    borderLight: "rgba(0, 0, 0, 0.08)",
    accentBorder: "rgba(83, 245, 220, 0.35)",
    accentBorderLight: "rgba(13, 148, 136, 0.4)",
  },
  "mobile-product": {
    bgDark:
      "radial-gradient(ellipse at 50% 20%, rgba(189, 140, 255, 0.22), transparent 65%), linear-gradient(135deg, #211b40, #101629)",
    bgLight:
      "radial-gradient(ellipse at 50% 20%, rgba(147, 51, 234, 0.12), transparent 70%), linear-gradient(135deg, #f3e8ff, #f8fafc)",
    borderDark: "rgba(255, 255, 255, 0.08)",
    borderLight: "rgba(0, 0, 0, 0.08)",
    accentBorder: "rgba(189, 140, 255, 0.35)",
    accentBorderLight: "rgba(147, 51, 234, 0.4)",
  },
  "business-dashboard": {
    bgDark:
      "radial-gradient(ellipse at 50% 20%, rgba(120, 134, 255, 0.22), transparent 65%), linear-gradient(135deg, #1c2547, #101629)",
    bgLight:
      "radial-gradient(ellipse at 50% 20%, rgba(79, 70, 229, 0.12), transparent 70%), linear-gradient(135deg, #e0e7ff, #f8fafc)",
    borderDark: "rgba(255, 255, 255, 0.08)",
    borderLight: "rgba(0, 0, 0, 0.08)",
    accentBorder: "rgba(120, 134, 255, 0.35)",
    accentBorderLight: "rgba(79, 70, 229, 0.4)",
  },
  "ai-automation-concept": {
    bgDark:
      "radial-gradient(ellipse at 50% 20%, rgba(255, 181, 107, 0.18), transparent 65%), linear-gradient(135deg, #2a2039, #101629)",
    bgLight:
      "radial-gradient(ellipse at 50% 20%, rgba(245, 158, 11, 0.15), transparent 70%), linear-gradient(135deg, #fef3c7, #fdf4ff)",
    borderDark: "rgba(255, 255, 255, 0.08)",
    borderLight: "rgba(0, 0, 0, 0.08)",
    accentBorder: "rgba(255, 181, 107, 0.35)",
    accentBorderLight: "rgba(217, 119, 6, 0.4)",
  },
};

const PROJECTS_CACHE_KEY = "devsparks_public_projects_v1";

export default function Portfolio() {
  const [liveProjects, setLiveProjects] = useState<DisplayProject[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const cached = localStorage.getItem(PROJECTS_CACHE_KEY);
      return cached ? (JSON.parse(cached) as DisplayProject[]) : [];
    } catch {
      return [];
    }
  });
  const [loading, setLoading] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    return !localStorage.getItem(PROJECTS_CACHE_KEY);
  });

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/api/v1/public/projects`)
      .then((res) => res.json())
      .then((payload) => {
        if (cancelled || !payload?.success || !Array.isArray(payload.data)) {
          return;
        }
        const mapped: DisplayProject[] = (
          payload.data as AdminProjectItem[]
        ).map((item) => ({
          id: item._id,
          title: item.title,
          description: item.description,
          artLabel: item.category,
          tags:
            item.tags && item.tags.length > 0 ? item.tags : [item.category],
          thumbnailUrl: item.thumbnailUrl,
          liveUrl: item.liveUrl,
        }));
        setLiveProjects(mapped);
        try {
          localStorage.setItem(PROJECTS_CACHE_KEY, JSON.stringify(mapped));
        } catch {
          // Ignore storage quota errors (e.g., large base64 thumbnails)
        }
      })
      .catch(() => {
        // Keep cached/empty list if backend is unreachable
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const displayedProjects: DisplayProject[] = liveProjects;

  return (
    <section
      id="work"
      className="py-20 md:py-28 border-t border-white/[0.08] [html.light_&]:border-slate-200/80 relative"
    >
      <Container>
        <SectionHeading
          kicker="Selected capabilities"
          title={
            <>
              Good work starts with
              <br />
              <span className="text-gradient">a clear purpose.</span>
            </>
          }
          subtitle="Here are the kinds of digital experiences we can help bring to life, along with live projects published from the DevSparks studio."
        />

        {loading && displayedProjects.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[0, 1].map((skeleton) => (
              <div
                key={skeleton}
                className="p-6 sm:p-7 rounded-2xl bg-[#101629] [html.light_&]:bg-white border border-white/[0.09] [html.light_&]:border-slate-200 animate-pulse space-y-4"
              >
                <div className="h-40 sm:h-44 rounded-xl bg-white/[0.06] [html.light_&]:bg-slate-200" />
                <div className="h-5 w-1/2 rounded bg-white/[0.08] [html.light_&]:bg-slate-200" />
                <div className="h-3.5 w-full rounded bg-white/[0.05] [html.light_&]:bg-slate-100" />
                <div className="h-3.5 w-3/4 rounded bg-white/[0.05] [html.light_&]:bg-slate-100" />
              </div>
            ))}
          </div>
        ) : displayedProjects.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.08] [html.light_&]:border-slate-200 bg-[#101629]/60 [html.light_&]:bg-white p-12 text-center text-sm text-[#a3adc8] [html.light_&]:text-slate-500">
            No live projects published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayedProjects.map((project, idx) => {
            const art =
              artStyles[project.id] ||
              artStyles[ART_KEYS[idx % ART_KEYS.length]];
            return (
              <div
                key={project.id}
                className="group p-6 sm:p-7 rounded-2xl bg-[#101629] [html.light_&]:bg-white [html.light_&]:shadow-lg [html.light_&]:shadow-slate-200/50 border border-white/[0.09] [html.light_&]:border-slate-200/90 transition-all duration-300 hover:border-[#53f5dc]/35 [html.light_&]:hover:border-teal-500/40 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Project Visual / Thumbnail */}
                  <div
                    className="relative h-40 sm:h-44 rounded-xl mb-6 overflow-hidden flex items-center justify-center border border-white/[0.06] [html.light_&]:border-slate-200 transition-transform duration-500 group-hover:scale-[1.01]"
                    style={{
                      background: "var(--project-art-bg, " + art.bgDark + ")",
                    }}
                  >
                    {project.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <>
                        <div
                          className="absolute inset-0 block [html.light_&]:hidden"
                          style={{ background: art.bgDark }}
                        />
                        <div
                          className="absolute inset-0 hidden [html.light_&]:block"
                          style={{ background: art.bgLight }}
                        />
                        <div
                          className="absolute w-48 h-48 rounded-[35%] pointer-events-none transition-transform duration-700 group-hover:rotate-45 block [html.light_&]:hidden"
                          style={{
                            border: `1px solid ${art.accentBorder}`,
                            transform: "rotate(30deg)",
                          }}
                        />
                        <div
                          className="absolute w-48 h-48 rounded-[35%] pointer-events-none transition-transform duration-700 group-hover:rotate-45 hidden [html.light_&]:block"
                          style={{
                            border: `1.5px solid ${art.accentBorderLight}`,
                            transform: "rotate(30deg)",
                          }}
                        />
                        <div className="w-2 h-2 rounded-full bg-white/40 [html.light_&]:bg-slate-700/30 pointer-events-none z-10" />
                        <span className="relative z-10 font-heading font-bold text-xl sm:text-2xl text-[#f5f7ff] [html.light_&]:text-[#0f172a] tracking-tight">
                          {project.artLabel}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#f5f7ff] [html.light_&]:text-[#0f172a] tracking-tight mb-2">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-[13px] text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags & Direct View Link */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-[11px] font-medium text-[#cbd4f1] [html.light_&]:text-slate-700 px-2.5 py-1 rounded-full border border-white/[0.09] [html.light_&]:border-slate-200 bg-white/[0.02] [html.light_&]:bg-slate-100/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-xs shadow-md hover:opacity-95 transition-opacity shrink-0"
                    >
                      View
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
          </div>
        )}
      </Container>
    </section>
  );
}
