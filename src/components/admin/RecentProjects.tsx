"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, FolderKanban } from "lucide-react";
import { ProjectItem } from "@/lib/adminApi";

interface RecentProjectsProps {
  projects: ProjectItem[];
}

const FALLBACK_GRADIENTS = [
  "from-blue-600 via-indigo-600 to-cyan-500",
  "from-orange-500 via-amber-500 to-rose-500",
  "from-slate-800 via-indigo-900 to-blue-700",
];

export default function RecentProjects({ projects }: RecentProjectsProps) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <FolderKanban className="w-4 h-4 text-amber-500" />
          <h2 className="font-heading font-bold text-base text-slate-800">
            Recent Projects
          </h2>
        </div>

        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] hover:underline"
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {projects.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
          <p className="text-xs text-slate-400 mb-2">No projects added yet.</p>
          <Link
            href="/admin/projects"
            className="text-xs font-semibold text-[#2563eb] hover:underline"
          >
            + Add your first project
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {projects.slice(0, 3).map((project, idx) => (
            <Link
              key={project._id}
              href="/admin/projects"
              className="group block"
            >
              <div
                className={`relative h-24 rounded-xl overflow-hidden bg-gradient-to-br ${
                  FALLBACK_GRADIENTS[idx % FALLBACK_GRADIENTS.length]
                } p-2.5 flex items-end justify-between`}
              >
                {project.thumbnailUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <span className="relative z-10 text-[10px] font-semibold text-white/90 bg-black/35 px-2 py-0.5 rounded-md truncate max-w-[68%]">
                  {project.category}
                </span>
                <span
                  className={`relative z-10 px-2 py-0.5 rounded-md text-[10px] font-bold capitalize ${
                    project.status === "live"
                      ? "bg-[#2563eb] text-white"
                      : "bg-slate-700 text-slate-100"
                  }`}
                >
                  {project.status}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-700 truncate group-hover:text-[#2563eb]">
                {project.title}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
