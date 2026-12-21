"use client";

import React from "react";
import Link from "next/link";
import {
  FilePenLine,
  Plus,
  Settings,
  Users,
  Zap,
} from "lucide-react";

const ACTIONS = [
  {
    label: "Add Project",
    href: "/admin/projects",
    icon: Plus,
    cardBg: "bg-[#102657]/80 hover:bg-[#153170] border-blue-400/30",
    iconWrap: "bg-[#2563eb] text-white",
  },
  {
    label: "Write Blog",
    href: "/admin/blogs",
    icon: FilePenLine,
    cardBg: "bg-[#24164f]/80 hover:bg-[#2f1d66] border-purple-400/30",
    iconWrap: "bg-[#7c3aed] text-white",
  },
  {
    label: "Manage Users",
    href: "/admin/users",
    icon: Users,
    cardBg: "bg-[#093334]/80 hover:bg-[#0d4547] border-emerald-400/30",
    iconWrap: "bg-[#10b981] text-white",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
    cardBg: "bg-[#3d2511]/80 hover:bg-[#4f3016] border-amber-400/30",
    iconWrap: "bg-[#f59e0b] text-slate-950",
  },
];

export default function QuickActions() {
  return (
    <div className="rounded-2xl bg-[#0a142e]/85 backdrop-blur-md border border-blue-400/20 p-5 shadow-xl flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-4 h-4 text-blue-400" />
        <h2 className="font-heading font-bold text-base text-white">
          Quick Actions
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className={`rounded-xl border p-4 flex flex-col items-center justify-center gap-2.5 text-center transition-all hover:-translate-y-0.5 ${action.cardBg}`}
            >
              <span
                className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md ${action.iconWrap}`}
              >
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-xs font-semibold text-white whitespace-nowrap">
                {action.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
