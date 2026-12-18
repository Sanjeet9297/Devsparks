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
  Users,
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
  { label: "Team", href: "/admin/team", icon: Users },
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

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname?.startsWith(href);

  const sidebarContent = (
    <div className="h-full w-60 bg-[#091229] text-white flex flex-col border-r border-white/10 select-none">
      {/* Brand */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-white/10">
        <Link href="/admin" onClick={onClose} className="flex items-center gap-2.5">
          <span className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/60 shrink-0">
            <Image
              src="/images/devsparks.jpg"
              alt="DevSparks Logo"
              fill
              className="object-cover"
            />
          </span>
          <span className="font-heading font-bold text-lg tracking-tight">
            Dev<span className="text-[#f59e0b]">Sparks</span>
          </span>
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
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                active
                  ? "bg-[#2563eb] text-white shadow-md shadow-blue-600/30"
                  : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {item.showBadge && unreadEnquiries > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white">
                  {unreadEnquiries}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile & Logout */}
      <div className="px-3 py-4 border-t border-white/10 space-y-1">
        <Link
          href="/admin/profile"
          onClick={onClose}
          className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
            isActive("/admin/profile")
              ? "bg-[#2563eb] text-white"
              : "text-slate-300 hover:text-white hover:bg-white/[0.06]"
          }`}
        >
          <UserCircle className="w-4 h-4 shrink-0" />
          <span>Profile</span>
        </Link>

        <button
          type="button"
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 transition-all cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">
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
