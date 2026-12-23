"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Layers,
  Menu,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import Container from "@/components/ui/Container";
import MobileMenu from "@/components/layout/MobileMenu";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { trackEvent } from "@/lib/analytics";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Projects", href: "/portfolio" },
  { label: "About Us", href: "/about" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_DROPDOWN_ITEMS = [
  {
    label: "Web Development",
    subtitle: "High-performance websites & web apps",
    href: "/services/web-development",
    icon: Globe,
  },
  {
    label: "Mobile App Development",
    subtitle: "Android, iOS & React Native apps",
    href: "/services/mobile-app-development",
    icon: Smartphone,
  },
  {
    label: "Custom Software",
    subtitle: "Tailored business systems & APIs",
    href: "/services/custom-software",
    icon: Terminal,
  },
  {
    label: "AI & Automation",
    subtitle: "Intelligent AI & workflow automation",
    href: "/services/ai-automation",
    icon: Sparkles,
  },
  {
    label: "SaaS Development",
    subtitle: "Scalable multi-tenant SaaS platforms",
    href: "/services/saas-development",
    icon: Layers,
  },
  {
    label: "E-commerce Development",
    subtitle: "Conversion-focused online stores",
    href: "/services/ecommerce-development",
    icon: ShoppingBag,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsServicesOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          isScrolled
            ? "bg-[#060d20]/95 [html.light_&]:bg-white/95 backdrop-blur-xl border-white/[0.08] [html.light_&]:border-slate-200 shadow-lg shadow-black/30 [html.light_&]:shadow-slate-200/50"
            : "bg-[#060d20]/80 [html.light_&]:bg-white/85 backdrop-blur-md border-white/[0.05] [html.light_&]:border-slate-200/80"
        }`}
      >
        <Container>
          <div className="h-[74px] sm:h-[78px] flex items-center justify-between gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 font-bold text-xl sm:text-2xl tracking-tight text-white [html.light_&]:text-slate-900"
              aria-label="DevSparks home"
            >
              <span className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/70 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/devsparks.jpg"
                  alt="DevSparks Logo — Web & App Development Company"
                  fill
                  className="object-cover"
                />
              </span>
              <span className="font-heading">
                Dev<span className="text-[#f59e0b]">Sparks</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav
              className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-300 [html.light_&]:text-slate-600"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? normalizedPath === "/"
                    : link.href.startsWith("/#")
                      ? false
                      : normalizedPath === link.href ||
                        normalizedPath.startsWith(`${link.href}/`);

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      ref={dropdownRef}
                      className="relative"
                      onMouseEnter={() => setIsServicesOpen(true)}
                      onMouseLeave={() => setIsServicesOpen(false)}
                    >
                      <button
                        type="button"
                        onClick={() => setIsServicesOpen((prev) => !prev)}
                        aria-expanded={isServicesOpen}
                        aria-haspopup="true"
                        className={`inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#f59e0b] relative py-1 cursor-pointer ${
                          isActive
                            ? "text-white [html.light_&]:text-slate-900 font-semibold"
                            : ""
                        }`}
                      >
                        <span>{link.label}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isServicesOpen ? "rotate-180 text-[#f59e0b]" : ""
                          }`}
                        />
                        {isActive && (
                          <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#f59e0b] rounded-full" />
                        )}
                      </button>

                      {isServicesOpen && (
                        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[540px] z-50">
                          <div className="rounded-2xl bg-[#07112b]/95 [html.light_&]:bg-white border border-blue-400/25 [html.light_&]:border-slate-200 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.5)] [html.light_&]:shadow-xl p-3">
                            <div className="grid grid-cols-2 gap-1.5">
                              {SERVICE_DROPDOWN_ITEMS.map((item) => {
                                const Icon = item.icon;
                                const isItemActive =
                                  normalizedPath === item.href;
                                return (
                                  <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsServicesOpen(false)}
                                    className={`group flex items-start gap-3 p-3 rounded-xl transition-colors ${
                                      isItemActive
                                        ? "bg-blue-500/15 [html.light_&]:bg-amber-50 border border-blue-400/30 [html.light_&]:border-amber-200"
                                        : "hover:bg-white/[0.05] [html.light_&]:hover:bg-slate-50"
                                    }`}
                                  >
                                    <span className="w-9 h-9 rounded-lg bg-blue-500/15 [html.light_&]:bg-blue-50 border border-blue-400/25 [html.light_&]:border-blue-200 flex items-center justify-center text-[#f59e0b] shrink-0 mt-0.5">
                                      <Icon className="w-4 h-4" />
                                    </span>
                                    <div className="min-w-0">
                                      <p className="font-heading text-xs font-bold text-white [html.light_&]:text-slate-900 group-hover:text-[#f59e0b] transition-colors">
                                        {item.label}
                                      </p>
                                      <p className="text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500 leading-snug mt-0.5">
                                        {item.subtitle}
                                      </p>
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>

                            <div className="mt-2 pt-2.5 border-t border-white/[0.08] [html.light_&]:border-slate-100 flex items-center justify-between px-2">
                              <span className="text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500">
                                Explore all software development services
                              </span>
                              <Link
                                href="/services"
                                onClick={() => setIsServicesOpen(false)}
                                className="inline-flex items-center gap-1 text-xs font-bold text-[#f59e0b] hover:underline"
                              >
                                View All Services
                                <ArrowRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors duration-200 hover:text-[#f59e0b] relative py-1 ${
                      isActive
                        ? "text-white [html.light_&]:text-slate-900 font-semibold"
                        : ""
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#f59e0b] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA + Theme Toggle + Mobile Menu */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                onClick={() =>
                  trackEvent("start_project_click", { location: "navbar" })
                }
                className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f97316] px-5 py-2 text-xs sm:text-[13px] font-bold text-slate-950 shadow-[0_8px_22px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(245,158,11,0.45)]"
              >
                Start Your Project
              </Link>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/[0.12] [html.light_&]:border-slate-300 text-white [html.light_&]:text-slate-900 hover:bg-white/[0.05] [html.light_&]:hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#f59e0b]"
                aria-expanded={isMenuOpen}
                aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
              >
                {isMenuOpen ? (
                  <X className="w-5 h-5 text-[#f59e0b]" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
}
