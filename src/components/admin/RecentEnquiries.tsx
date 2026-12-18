"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  EnquiryItem,
  formatRelativeTime,
  getInitials,
} from "@/lib/adminApi";

interface RecentEnquiriesProps {
  enquiries: EnquiryItem[];
  onSelect: (enquiry: EnquiryItem) => void;
}

const AVATAR_COLORS = [
  "bg-blue-500/20 text-blue-300 border border-blue-400/30",
  "bg-purple-500/20 text-purple-300 border border-purple-400/30",
  "bg-emerald-500/20 text-emerald-300 border border-emerald-400/30",
  "bg-amber-500/20 text-amber-300 border border-amber-400/30",
];

export default function RecentEnquiries({
  enquiries,
  onSelect,
}: RecentEnquiriesProps) {
  return (
    <div className="rounded-2xl bg-[#0d1836] border border-white/10 p-5 shadow-lg flex flex-col h-full">
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="font-heading font-bold text-base text-white">
          Recent Enquiries
        </h2>

        <Link
          href="/admin/enquiries"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300"
        >
          View All
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {enquiries.length === 0 ? (
        <div className="flex-1 flex items-center justify-center py-8 text-xs text-slate-400">
          No enquiries received yet.
        </div>
      ) : (
        <div className="divide-y divide-white/10">
          {enquiries.slice(0, 4).map((item, idx) => (
            <button
              key={item._id}
              type="button"
              onClick={() => onSelect(item)}
              className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left hover:bg-white/[0.04] rounded-xl px-2 -mx-2 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-9 h-9 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                    AVATAR_COLORS[idx % AVATAR_COLORS.length]
                  }`}
                >
                  {getInitials(item.name)}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-slate-400 truncate">
                    {item.message}
                  </p>
                </div>
              </div>

              <span className="text-[11px] text-slate-400 shrink-0">
                {formatRelativeTime(item.createdAt)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
