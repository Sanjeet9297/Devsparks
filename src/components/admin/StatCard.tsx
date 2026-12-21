"use client";

import React from "react";
import Link from "next/link";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle: string;
  icon: LucideIcon;
  variant: "blue" | "purple" | "green" | "orange";
  href?: string;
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
  href,
}: StatCardProps) {
  const card = (
    <div
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${GRADIENTS[variant]} p-4 sm:p-5 text-white shadow-lg border border-white/15 transition-all duration-200 ${
        href ? "hover:-translate-y-1 hover:shadow-xl cursor-pointer" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2 relative z-10">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5 text-white" />
          </span>
          <div>
            <p className="text-xs font-semibold text-white/90">{title}</p>
            <p className="font-heading text-2xl sm:text-3xl font-bold tracking-tight leading-tight mt-0.5">
              {value}
            </p>
          </div>
        </div>
      </div>

      <p className="text-[11px] font-medium text-white/85 mt-3 relative z-10">
        {subtitle}
      </p>

      {/* Decorative Mini Sparkline Wave */}
      <svg
        viewBox="0 0 120 48"
        className="w-24 h-12 absolute right-2 bottom-1 opacity-45 pointer-events-none"
        fill="none"
      >
        <path
          d="M2 40 C 20 38, 28 20, 46 25 C 64 30, 72 10, 92 14 C 106 16, 112 6, 118 4"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M2 40 C 20 38, 28 20, 46 25 C 64 30, 72 10, 92 14 C 106 16, 112 6, 118 4 L118 48 L2 48 Z"
          fill="white"
          fillOpacity="0.18"
        />
      </svg>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {card}
      </Link>
    );
  }

  return card;
}
