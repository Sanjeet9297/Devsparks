"use client";

import React from "react";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: LucideIcon;
  variant: "blue" | "purple" | "green" | "orange";
}

const GRADIENTS: Record<StatCardProps["variant"], string> = {
  blue: "from-[#2563eb] via-[#1d4ed8] to-[#0284c7] shadow-blue-500/20",
  purple: "from-[#7c3aed] via-[#6d28d9] to-[#4f46e5] shadow-purple-500/20",
  green: "from-[#10b981] via-[#059669] to-[#0d9488] shadow-emerald-500/20",
  orange: "from-[#f97316] via-[#ea580c] to-[#f59e0b] shadow-orange-500/20",
};

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant,
}: StatCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${GRADIENTS[variant]} p-5 text-white shadow-lg`}
    >
      <div className="flex items-start justify-between gap-3 relative z-10">
        <div>
          <p className="text-xs font-medium text-white/85">{title}</p>
          <div className="flex items-baseline gap-2.5 mt-2">
            <span className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              {value}
            </span>
            <span className="text-[11px] font-semibold text-white/90">
              {subtitle}
            </span>
          </div>
        </div>

        <span className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5 text-white" />
        </span>
      </div>

      {/* Subtle watermark icon */}
      <Icon className="w-20 h-20 text-white/10 absolute -right-2 -bottom-3 pointer-events-none" />
    </div>
  );
}
