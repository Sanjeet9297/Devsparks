"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bell,
  ChevronDown,
  ExternalLink,
  Menu,
} from "lucide-react";
import { AdminUser, getInitials } from "@/lib/adminApi";

interface AdminTopbarProps {
  user: AdminUser | null;
  unreadEnquiries: number;
  onOpenSidebar: () => void;
  onLogout: () => void;
}

export default function AdminTopbar({
  user,
  unreadEnquiries,
  onOpenSidebar,
  onLogout,
}: AdminTopbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-30 h-16 shrink-0 bg-[#0b1530]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between gap-4">
      {/* Left: Mobile Menu Button */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open menu"
          className="lg:hidden p-2 rounded-xl border border-white/10 text-slate-300 hover:bg-white/10 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Right: View Site + Notifications + Profile */}
      <div className="flex items-center gap-3">
        <Link
          href="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-[#132044] text-xs font-semibold text-slate-200 hover:border-[#f59e0b]/60 hover:text-[#f59e0b] transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View Site
        </Link>

        <Link
          href="/admin/enquiries"
          aria-label="Enquiries notifications"
          className="relative p-2 rounded-xl border border-white/10 bg-[#132044] text-slate-300 hover:bg-white/10 transition-colors"
        >
          <Bell className="w-4 h-4" />
          {unreadEnquiries > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
              {unreadEnquiries}
            </span>
          )}
        </Link>

        <div className="relative">
          <button
            type="button"
            onClick={() => setProfileOpen((p) => !p)}
            className="flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563eb] to-[#f59e0b] text-white text-xs font-bold flex items-center justify-center">
              {getInitials(user?.name || "Admin")}
            </span>
            <div className="hidden md:block text-left">
              <p className="text-xs font-bold text-white leading-tight">
                {user?.name || "Admin"}
              </p>
              <p className="text-[11px] text-slate-400 capitalize leading-tight">
                {user?.title || user?.role?.replace("_", " ") || "Super Admin"}
              </p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#0e1a38] border border-white/15 shadow-2xl py-1.5 z-50">
              <Link
                href="/admin/profile"
                onClick={() => setProfileOpen(false)}
                className="block px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
              >
                My Profile
              </Link>
              <Link
                href="/admin/settings"
                onClick={() => setProfileOpen(false)}
                className="block px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
              >
                Website Settings
              </Link>
              <hr className="my-1 border-white/10" />
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  onLogout();
                }}
                className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
