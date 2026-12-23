"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { SERVICE_DROPDOWN_ITEMS } from "@/components/layout/Navbar";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  navLinks: { label: string; href: string; hasDropdown?: boolean }[];
}

export default function MobileMenu({
  isOpen,
  onClose,
  navLinks,
}: MobileMenuProps) {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";
  const [servicesExpanded, setServicesExpanded] = useState(false);

  if (!isOpen) return null;

  return (
    <div className="lg:hidden fixed inset-x-0 top-[74px] sm:top-[78px] max-h-[calc(100vh-78px)] overflow-y-auto bg-[#060d20]/95 [html.light_&]:bg-white/95 backdrop-blur-xl border-b border-white/[0.1] [html.light_&]:border-slate-200 px-6 py-6 transition-all duration-300 z-40 shadow-2xl">
      <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? normalizedPath === "/"
              : !link.href.startsWith("/#") &&
                (normalizedPath === link.href ||
                  normalizedPath.startsWith(`${link.href}/`));

          if (link.hasDropdown) {
            return (
              <div key={link.href} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setServicesExpanded((prev) => !prev)}
                  aria-expanded={servicesExpanded}
                  className={`flex items-center justify-between text-base font-medium py-1.5 transition-colors text-left cursor-pointer ${
                    isActive
                      ? "text-[#f59e0b] font-semibold"
                      : "text-[#a3adc8] [html.light_&]:text-slate-700 hover:text-[#f59e0b]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      servicesExpanded ? "rotate-180 text-[#f59e0b]" : ""
                    }`}
                  />
                </button>

                {servicesExpanded && (
                  <div className="mt-1.5 ml-3 pl-3 border-l border-white/[0.1] [html.light_&]:border-slate-200 flex flex-col gap-2">
                    {SERVICE_DROPDOWN_ITEMS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className={`text-sm py-1 transition-colors ${
                          normalizedPath === item.href
                            ? "text-[#f59e0b] font-semibold"
                            : "text-[#cbd4f1] [html.light_&]:text-slate-600 hover:text-[#f59e0b]"
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                    <Link
                      href="/services"
                      onClick={onClose}
                      className="text-xs font-bold text-[#f59e0b] py-1"
                    >
                      View All Services &rarr;
                    </Link>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={`text-base font-medium py-1.5 transition-colors ${
                isActive
                  ? "text-[#f59e0b] font-semibold"
                  : "text-[#a3adc8] [html.light_&]:text-slate-700 hover:text-[#f59e0b]"
              }`}
            >
              {link.label}
            </Link>
          );
        })}

        <div className="pt-3 border-t border-white/[0.08] [html.light_&]:border-slate-200">
          <Link
            href="/contact"
            onClick={() => {
              trackEvent("start_project_click", { location: "mobile_menu" });
              onClose();
            }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_25px_rgba(245,158,11,0.3)] transition-transform hover:-translate-y-0.5"
          >
            Start Your Project
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>
    </div>
  );
}
