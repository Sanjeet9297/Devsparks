"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ActivityLogItem, formatRelativeTime } from "@/lib/adminApi";

interface ActivityLogCardProps {
  logs: ActivityLogItem[];
}

const DOT_COLORS: Record<ActivityLogItem["tone"], string> = {
  orange: "text-amber-400",
  blue: "text-blue-400",
  green: "text-emerald-400",
  purple: "text-purple-400",
};

export default function ActivityLogCard({ logs }: ActivityLogCardProps) {
  return (
    <div className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="font-heading font-bold text-base text-white">
          Recent Activity
        </h2>

        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {logs.length === 0 ? (
        <div className="py-4 text-xs text-slate-400">
          No recent activity recorded.
        </div>
      ) : (
        <ul className="space-y-3">
          {logs.slice(0, 3).map((log) => (
            <li
              key={log._id}
              className="flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <CheckCircle2
                  className={`w-4 h-4 shrink-0 ${
                    DOT_COLORS[log.tone] || "text-emerald-400"
                  }`}
                />
                <span className="text-slate-200 font-medium truncate">
                  {log.action}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">
                {formatRelativeTime(log.createdAt)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
