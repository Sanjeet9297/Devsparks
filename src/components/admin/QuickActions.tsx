"use client";

import React from "react";
import Link from "next/link";
import {
  FilePenLine,
  PlusCircle,
  Settings,
  Users,
} from "lucide-react";

const ACTIONS = [
  {
    label: "Add Project",
    href: "/admin/projects",
    icon: PlusCircle,
    style: "bg-blue-500/15 hover:bg-blue-500/25 border-blue-400/25 text-blue-200",
    iconColor: "text-blue-400",
  },
  {
    label: "Write Blog",
    href: "/admin/blogs",
    icon: FilePenLine,
    style: "bg-purple-500/15 hover:bg-purple-500/25 border-purple-400/25 text-purple-200",
    iconColor: "text-purple-400",
  },
  {
    label: "Manage Users",
    href: "/admin/users",
    icon: Users,
    style: "bg-emerald-500/15 hover:bg-emerald-500/25 border-emerald-400/25 text-emerald-200",
    iconColor: "text-emerald-400",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: Settings,
    style: "bg-amber-500/15 hover:bg-amber-500/25 border-amber-400/25 text-amber-200",
    iconColor: "text-amber-400",
  },
];

export default function QuickActions() {
  return (
    <div className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg flex flex-col">
      <h2 className="font-heading font-bold text-base text-white mb-4">
        Quick Actions
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {ACTIONS.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.href}
              href={action.href}
              className={`rounded-xl border px-3 py-3 flex items-center justify-center gap-2 transition-colors ${action.style}`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${action.iconColor}`} />
              <span className="text-xs font-semibold whitespace-nowrap">
                {action.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
