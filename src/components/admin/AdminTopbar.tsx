"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  ExternalLink,
  Menu,
  Search,
  X,
} from "lucide-react";
import { AdminUser, getInitials } from "@/lib/adminApi";

interface AdminTopbarProps {
  user: AdminUser | null;
  unreadEnquiries: number;
  onOpenSidebar: () => void;
  onLogout: () => void;
}

const QUICK_ROUTES = [
  { label: "Dashboard Overview", href: "/admin" },
  { label: "Enquiries Inbox", href: "/admin/enquiries" },
  { label: "Projects Management", href: "/admin/projects" },
  { label: "Services Management", href: "/admin/services" },
  { label: "Blogs & Articles", href: "/admin/blogs" },
  { label: "Testimonials", href: "/admin/testimonials" },
  { label: "Team Members", href: "/admin/team" },
  { label: "Users & Roles", href: "/admin/users" },
  { label: "Media Library", href: "/admin/media" },
  { label: "Website Settings", href: "/admin/settings" },
  { label: "Admin Profile", href: "/admin/profile" },
];

export default function AdminTopbar({
  user,
  unreadEnquiries,
  onOpenSidebar,
  onLogout,
}: AdminTopbarProps) {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredRoutes = QUICK_ROUTES.filter((r) =>
    r.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <>
      <header className="sticky top-0 z-30 h-16 bg-[#0b1530]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left: Mobile Menu + Search Bar */}
        <div className="flex items-center gap-3 flex-1 max-w-md">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-xl border border-white/10 text-slate-300 hover:bg-white/10 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#132044] border border-white/10 text-xs sm:text-sm text-slate-400 hover:border-blue-400/50 transition-colors cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <Search className="w-4 h-4 text-slate-400" />
              <span>Search anything...</span>
            </span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-[#0b1530] border border-white/10 rounded text-slate-400">
              Ctrl + K
            </kbd>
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

      {/* Ctrl+K Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#0e1a38] border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/10">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section (e.g. Enquiries, Projects, Settings)..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto py-2">
              {filteredRoutes.length === 0 ? (
                <p className="px-4 py-6 text-center text-xs text-slate-400">
                  No matching sections found.
                </p>
              ) : (
                filteredRoutes.map((route) => (
                  <button
                    key={route.href}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      router.push(route.href);
                    }}
                    className="w-full text-left px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-200 hover:bg-blue-600/20 hover:text-white flex items-center justify-between cursor-pointer"
                  >
                    <span>{route.label}</span>
                    <span className="text-[11px] text-slate-400">{route.href}</span>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
