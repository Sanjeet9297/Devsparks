"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";
import Container from "@/components/ui/Container";
import BackToTop from "@/components/layout/BackToTop";
import { useSiteContent } from "@/lib/siteContent";
import { CONTACT_EMAIL } from "@/lib/seo";
import { trackEvent } from "@/lib/analytics";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

export default function Footer() {
  const site = useSiteContent();
  const officialEmail = CONTACT_EMAIL;

  return (
    <>
      <footer className="w-full border-t border-white/[0.08] [html.light_&]:border-slate-200 bg-[#060b18] [html.light_&]:bg-slate-100/90 pt-14 pb-8">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-10">
            {/* Column 1: Brand */}
            <div className="lg:col-span-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2.5 font-bold text-xl tracking-tight text-white [html.light_&]:text-slate-900"
                aria-label="DevSparks home"
              >
                <span className="relative w-9 h-9 rounded-full overflow-hidden ring-2 ring-[#f59e0b]/70">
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
              <p className="mt-3 text-xs font-semibold text-[#f59e0b]">
                {site.tagline || "Innovate • Build • Grow"}
              </p>
              <p className="mt-2.5 text-xs text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed max-w-xs">
                A software development and digital technology agency partnering with startups, entrepreneurs, and growing businesses in India and worldwide.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading font-bold text-sm text-white [html.light_&]:text-slate-900 mb-3.5">
                Quick Links
              </h3>
              <ul className="space-y-2 text-xs text-[#a3adc8] [html.light_&]:text-slate-600">
                <li><Link href="/" className="hover:text-[#f59e0b] transition-colors">Home</Link></li>
                <li><Link href="/about" className="hover:text-[#f59e0b] transition-colors">About</Link></li>
                <li><Link href="/portfolio" className="hover:text-[#f59e0b] transition-colors">Projects</Link></li>
                <li><Link href="/contact" className="hover:text-[#f59e0b] transition-colors">Contact</Link></li>
                <li><Link href="/faq" className="hover:text-[#f59e0b] transition-colors">FAQ</Link></li>
                <li><Link href="/blog" className="hover:text-[#f59e0b] transition-colors">Blog</Link></li>
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div className="lg:col-span-3">
              <h3 className="font-heading font-bold text-sm text-white [html.light_&]:text-slate-900 mb-3.5">
                Our Services
              </h3>
              <ul className="space-y-2 text-xs text-[#a3adc8] [html.light_&]:text-slate-600">
                <li>
                  <Link href="/services/web-development" className="hover:text-[#f59e0b] transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/mobile-app-development" className="hover:text-[#f59e0b] transition-colors">
                    Mobile App Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/custom-software" className="hover:text-[#f59e0b] transition-colors">
                    Custom Software
                  </Link>
                </li>
                <li>
                  <Link href="/services/ai-automation" className="hover:text-[#f59e0b] transition-colors">
                    AI Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/services/saas-development" className="hover:text-[#f59e0b] transition-colors">
                    SaaS Development
                  </Link>
                </li>
                <li>
                  <Link href="/services/ecommerce-development" className="hover:text-[#f59e0b] transition-colors">
                    E-commerce Development
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div className="lg:col-span-3">
              <h3 className="font-heading font-bold text-sm text-white [html.light_&]:text-slate-900 mb-3.5">
                Contact
              </h3>
              <a
                href={`mailto:${officialEmail}`}
                onClick={() => trackEvent("email_click", { location: "footer" })}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#f5f7ff] [html.light_&]:text-slate-800 hover:text-[#f59e0b] transition-colors mb-4"
              >
                <Mail className="w-4 h-4 text-[#f59e0b]" />
                <span>{officialEmail}</span>
              </a>

              <div className="flex items-center gap-2.5">
                {site.instagram && (
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DevSparks Instagram"
                    className="w-9 h-9 rounded-xl bg-white/[0.06] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-center text-slate-300 [html.light_&]:text-slate-700 hover:text-[#f59e0b] hover:border-[#f59e0b]/50 transition-colors"
                  >
                    <InstagramIcon />
                  </a>
                )}
                {site.linkedinUrl && (
                  <a
                    href={site.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DevSparks LinkedIn"
                    className="w-9 h-9 rounded-xl bg-white/[0.06] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-center text-slate-300 [html.light_&]:text-slate-700 hover:text-[#f59e0b] hover:border-[#f59e0b]/50 transition-colors"
                  >
                    <LinkedinIcon />
                  </a>
                )}
                {site.githubUrl && (
                  <a
                    href={site.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DevSparks GitHub"
                    className="w-9 h-9 rounded-xl bg-white/[0.06] [html.light_&]:bg-white border border-white/10 [html.light_&]:border-slate-200 flex items-center justify-center text-slate-300 [html.light_&]:text-slate-700 hover:text-[#f59e0b] hover:border-[#f59e0b]/50 transition-colors"
                  >
                    <GithubIcon />
                  </a>
                )}
              </div>
              {site.contactLocation && (
                <p className="mt-4 text-[11px] text-[#a3adc8] [html.light_&]:text-slate-600">
                  {site.contactLocation}
                </p>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/[0.08] [html.light_&]:border-slate-200 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#a3adc8] [html.light_&]:text-slate-500">
            <span>&copy; 2026 {site.siteName || "DevSparks"}. All rights reserved.</span>
            <div className="flex flex-wrap items-center justify-center gap-6">
              <Link href="/privacy-policy" className="hover:text-white [html.light_&]:hover:text-slate-900 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white [html.light_&]:hover:text-slate-900 transition-colors">
                Terms &amp; Conditions
              </Link>
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="text-[#f59e0b] font-semibold hover:underline"
              >
                Back to Top &uarr;
              </a>
            </div>
          </div>
        </Container>
      </footer>

      <BackToTop />
    </>
  );
}
