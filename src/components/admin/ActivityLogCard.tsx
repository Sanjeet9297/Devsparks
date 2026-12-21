"use client";

import React from "react";
import Link from "next/link";
import { Activity, ArrowRight, CheckCircle2 } from "lucide-react";
import { ActivityLogItem, formatRelativeTime } from "@/lib/adminApi";

interface ActivityLogCardProps {
  logs: ActivityLogItem[];
}

const DOT_COLORS: Record<ActivityLogItem["tone"], string> = {
  orange: "bg-amber-400 shadow-[0_0_8px_#fbbf24]",
  blue: "bg-blue-400 shadow-[0_0_8px_#60a5fa]",
  green: "bg-emerald-400 shadow-[0_0_8px_#34d399]",
  purple: "bg-purple-400 shadow-[0_0_8px_#c084fc]",
};

export default function ActivityLogCard({ logs }: ActivityLogCardProps) {
  return (
    <div className="rounded-2xl bg-[#0a142e]/85 backdrop-blur-md border border-blue-400/20 p-5 shadow-xl flex flex-col">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-blue-400" />
          <h2 className="font-heading font-bold text-base text-white">
            Recent Activity
          </h2>
        </div>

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
        <div className="relative pl-4 space-y-3.5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-px before:bg-blue-400/25">
          {logs.slice(0, 4).map((log) => (
            <div
              key={log._id}
              className="relative flex items-center justify-between gap-3 text-xs"
            >
              <span
                className={`w-2.5 h-2.5 rounded-full absolute -left-4 shrink-0 ${
                  DOT_COLORS[log.tone] || DOT_COLORS.blue
                }`}
              />
              <div className="flex items-center gap-2 min-w-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="text-slate-200 font-medium truncate">
                  {log.action}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 shrink-0">
                {formatRelativeTime(log.createdAt)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
