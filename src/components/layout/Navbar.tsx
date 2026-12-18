"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Menu, X } from "lucide-react";
import Container from "@/components/ui/Container";
import MobileMenu from "@/components/layout/MobileMenu";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/#work" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ["home", "services", "work", "about", "contact"];
      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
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
          <div className="h-[74px] sm:h-[78px] flex items-center justify-between gap-6">
            {/* Brand Logo */}
            <Link
              href="/#home"
              className="group inline-flex items-center gap-2.5 font-bold text-xl sm:text-2xl tracking-tight text-white [html.light_&]:text-slate-900"
              aria-label="DevSparks home"
            >
              <span className="relative w-10 h-10 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/60 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/devsparks.jpg"
                  alt="DevSparks Logo"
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
              className="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-300 [html.light_&]:text-slate-600"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => {
                const sectionId = link.href.replace("/#", "");
                const isActive = activeSection === sectionId;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`transition-colors duration-200 hover:text-[#f59e0b] relative py-1 ${
                      isActive ? "text-white [html.light_&]:text-slate-900 font-semibold" : ""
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

            {/* Desktop CTA, Theme Toggle & Mobile Toggle */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              <Link
                href="/#contact"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b]/70 bg-[#0d1733] [html.light_&]:bg-amber-50 px-5 py-2 text-xs sm:text-[13px] font-semibold text-white [html.light_&]:text-slate-900 shadow-[0_0_20px_rgba(245,158,11,0.18)] transition-all duration-200 hover:bg-[#f59e0b]/15 hover:-translate-y-0.5"
              >
                Let&apos;s talk
                <ArrowRight className="w-3.5 h-3.5 text-[#f59e0b]" />
              </Link>

              <ThemeToggle />

              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-white/[0.12] [html.light_&]:border-slate-300 text-white [html.light_&]:text-slate-900 hover:bg-white/[0.05] [html.light_&]:hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#f59e0b]"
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
