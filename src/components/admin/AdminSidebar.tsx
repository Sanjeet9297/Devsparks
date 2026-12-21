"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Briefcase,
  FileText,
  Heart,
  Image as ImageIcon,
  LayoutDashboard,
  LogOut,
  Mail,
  Settings,
  ShieldCheck,
  UserCircle,
  Wrench,
  X,
} from "lucide-react";

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
  onLogout: () => void;
  unreadEnquiries?: number;
}

const PRIMARY_NAV = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Services", href: "/admin/services", icon: Wrench },
  { label: "Projects", href: "/admin/projects", icon: Briefcase },
  { label: "Blogs", href: "/admin/blogs", icon: FileText },
  { label: "Testimonials", href: "/admin/testimonials", icon: Heart },
  { label: "Enquiries", href: "/admin/enquiries", icon: Mail, showBadge: true },
  { label: "Users & Roles", href: "/admin/users", icon: ShieldCheck },
  { label: "Media Library", href: "/admin/media", icon: ImageIcon },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar({
  open,
  onClose,
  onLogout,
  unreadEnquiries = 0,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "";

  const isActive = (href: string) =>
    href === "/admin"
      ? normalizedPath === "/admin"
      : normalizedPath.startsWith(href);

  const sidebarContent = (
    <div className="h-full w-64 bg-[#071026] text-white flex flex-col border-r border-white/10 select-none">
      {/* Brand */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/10">
        <Link href="/admin" onClick={onClose} className="flex items-center gap-3">
          <span className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/75 shadow-[0_0_18px_rgba(245,158,11,0.3)] shrink-0">
            <Image
              src="/images/devsparks.jpg"
              alt="DevSparks Logo"
              fill
              className="object-cover"
            />
          </span>
          <div>
            <span className="font-heading font-bold text-lg tracking-tight block leading-none">
              Dev<span className="text-[#f59e0b]">Sparks</span>
            </span>
            <span className="text-[10px] text-slate-400 block mt-1">
              Code. Build. Create.
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-all ${
                active
                  ? "bg-gradient-to-r from-[#2563eb] to-[#1e40af]/70 text-white shadow-md shadow-blue-600/25 border border-blue-400/30"
                  : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.showBadge && unreadEnquiries > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold bg-[#f59e0b] text-slate-950 flex items-center justify-center">
                  {unreadEnquiries}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-2 mt-2 border-t border-white/10 space-y-1">
          <Link
            href="/admin/profile"
            onClick={onClose}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium transition-all ${
              isActive("/admin/profile")
                ? "bg-gradient-to-r from-[#2563eb] to-[#1e40af]/70 text-white"
                : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
            }`}
          >
            <UserCircle className="w-4 h-4 shrink-0" />
            <span>Profile</span>
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-[13px] font-medium text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {/* Bottom Copyright */}
      <div className="px-3 py-3 border-t border-white/10">
        <p className="text-[10px] text-slate-500 text-center">
          &copy; 2026 DevSparks. All rights reserved.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-full">
        {sidebarContent}
      </aside>

      {open && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/60 backdrop-blur-xs"
          onClick={onClose}
        >
          <div onClick={(e) => e.stopPropagation()} className="h-full">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
