"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  CheckCircle2,
  AlertCircle,
  Globe,
  Calendar,
} from "lucide-react";
import Container from "@/components/ui/Container";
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

const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App Development",
  "Custom Software Development",
  "AI Development & Automation",
  "SaaS Development",
  "E-commerce Development",
  "Something else",
];

const BUDGET_OPTIONS = [
  "₹0 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹20,000",
  "₹20,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "Above ₹3,00,000",
  "Not Decided Yet",
];

const TIMELINE_OPTIONS = [
  "Immediately",
  "Within 2–4 Weeks",
  "Within 1–3 Months",
  "Just Exploring",
];

interface ContactCTAProps {
  headingAs?: "h1" | "h2";
}

export default function ContactCTA({ headingAs = "h2" }: ContactCTAProps) {
  const site = useSiteContent();
  const officialEmail = CONTACT_EMAIL;
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL?.trim() || "";
  const HeadingTag = headingAs;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "Web Development",
    budget: "₹10,000 – ₹20,000",
    timeline: "Within 2–4 Weeks",
    message: "",
    website: "", // Honeypot field
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Honeypot spam check: silently ignore automated bot submissions
    if (formData.website.trim().length > 0) {
      setStatus("success");
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedCompany = formData.company.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("error");
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    if (trimmedName.length < 2) {
      setStatus("error");
      setErrorMessage("Full name must be at least 2 characters.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus("error");
      setErrorMessage("Please provide a valid business email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setStatus("error");
      setErrorMessage(
        "Please share at least 10 characters describing your project."
      );
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      const apiBaseUrl =
        process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
      const response = await fetch(`${apiBaseUrl}/api/v1/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          company: trimmedCompany,
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          message: trimmedMessage,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "Something went wrong while sending your inquiry."
        );
      }

      trackEvent("contact_form_submit", {
        service: formData.service,
        budget: formData.budget,
        timeline: formData.timeline,
      });
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your inquiry. Please try again."
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-14 md:py-20 border-t border-white/[0.08] [html.light_&]:border-slate-200/80 relative overflow-hidden bg-[#030817] [html.light_&]:bg-transparent"
    >
      {/* Ambient blue & orange glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [html.light_&]:hidden"
      >
        <div className="absolute -left-24 top-10 w-80 h-80 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 w-96 h-96 rounded-full bg-orange-500/15 blur-[130px]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Get In Touch + Contact Info + Discovery Call + Skyline */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <span className="text-[#f59e0b] text-[11px] font-extrabold uppercase tracking-[2.1px] block mb-2.5">
                Start a Conversation
              </span>
              <HeadingTag className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#f5f7ff] [html.light_&]:text-[#0f172a] tracking-tight leading-[1.12] mb-3">
                Get In <span className="text-[#f59e0b]">Touch</span>
              </HeadingTag>
              <p className="text-sm sm:text-base text-[#a3adc8] [html.light_&]:text-slate-600 leading-relaxed mb-7">
                Share your project goals, timeline, and requirements. Our team
                will review your brief and respond within 1 business day.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#f59e0b]/15 border border-[#f59e0b]/35 flex items-center justify-center text-[#f59e0b] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <small className="block text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500 font-semibold">
                      Official Business Email
                    </small>
                    <a
                      href={`mailto:${officialEmail}`}
                      onClick={() =>
                        trackEvent("email_click", { location: "contact_section" })
                      }
                      className="font-heading font-semibold text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] hover:text-[#f59e0b] transition-colors"
                    >
                      {officialEmail}
                    </a>
                  </div>
                </div>

                {site.contactPhone && (
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#f59e0b]/15 border border-[#f59e0b]/35 flex items-center justify-center text-[#f59e0b] shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <div>
                      <small className="block text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500 font-semibold">
                        Call Us
                      </small>
                      <a
                        href={`tel:${site.contactPhone}`}
                        className="font-heading font-semibold text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] hover:text-[#f59e0b]"
                      >
                        {site.contactPhone}
                      </a>
                    </div>
                  </div>
                )}

                {site.contactLocation && (
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-[#f59e0b]/15 border border-[#f59e0b]/35 flex items-center justify-center text-[#f59e0b] shrink-0">
                      <MapPin className="w-4 h-4" />
                    </span>
                    <div>
                      <small className="block text-[11px] text-[#a3adc8] [html.light_&]:text-slate-500 font-semibold">
                        Serving India &amp; Global Clients
                      </small>
                      <p className="font-heading font-semibold text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a]">
                        {site.contactLocation}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Discovery Call Integration Point */}
              <div className="mt-6 p-4 rounded-2xl bg-[#07112b]/85 [html.light_&]:bg-slate-50 border border-blue-400/20 [html.light_&]:border-slate-200">
                <p className="text-xs font-bold text-white [html.light_&]:text-slate-900 mb-1">
                  Prefer a live discussion?
                </p>
                <p className="text-[11px] text-[#a3adc8] [html.light_&]:text-slate-600 mb-3">
                  Schedule a discovery call to discuss your product roadmap and
                  technical requirements.
                </p>
                {bookingUrl ? (
                  <a
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("discovery_call_click", { mode: "booking_url" })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/15 border border-blue-400/35 text-xs font-bold text-sky-300 [html.light_&]:text-blue-700 hover:bg-blue-500/25 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Book a Discovery Call
                  </a>
                ) : (
                  <a
                    href={`mailto:${officialEmail}?subject=${encodeURIComponent(
                      "Discovery Call Request — DevSparks"
                    )}`}
                    onClick={() =>
                      trackEvent("discovery_call_click", { mode: "email" })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/15 border border-blue-400/35 text-xs font-bold text-sky-300 [html.light_&]:text-blue-700 hover:bg-blue-500/25 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Request a Discovery Call
                  </a>
                )}
              </div>

              {/* Follow Us */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#a3adc8] [html.light_&]:text-slate-600 mb-2.5">
                  Follow Us
                </p>
                <div className="flex items-center gap-2.5">
                  {site.linkedinUrl && (
                    <a
                      href={site.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 hover:bg-blue-500/25 transition-colors"
                    >
                      <LinkedinIcon />
                    </a>
                  )}
                  {site.githubUrl && (
                    <a
                      href={site.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 hover:bg-blue-500/25 transition-colors"
                    >
                      <GithubIcon />
                    </a>
                  )}
                  {site.instagram && (
                    <a
                      href={site.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 hover:bg-blue-500/25 transition-colors"
                    >
                      <InstagramIcon />
                    </a>
                  )}
                  <a
                    href="https://devsparks.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="DevSparks Website"
                    className="w-9 h-9 rounded-full bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 hover:bg-blue-500/25 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Blended Glowing City Skyline */}
            <div className="neon-blend-frame relative w-full flex-1 min-h-[200px] overflow-hidden">
              <Image
                src="/images/getintouch.jpeg"
                alt="DevSparks New Delhi India — Get In Touch"
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover object-center mix-blend-lighten [html.light_&]:mix-blend-normal"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,#030817_92%)] [html.light_&]:hidden"
              />
            </div>
          </div>

          {/* Right Column: Project Enquiry Form Glass Card */}
          <div className="lg:col-span-7 rounded-2xl border border-blue-400/25 [html.light_&]:border-slate-200 bg-[#07112b]/85 [html.light_&]:bg-white backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.35)] [html.light_&]:shadow-xl">
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#f5f7ff] [html.light_&]:text-[#0f172a] mb-2">
              Project Enquiry Form
            </h2>
            <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 mb-6">
              Tell us about your project and we will get back to you with a
              tailored plan.
            </p>

            {status === "success" ? (
              <div className="flex flex-col items-center justify-center text-center py-14 px-4">
                <div className="w-14 h-14 rounded-full bg-[#53f5dc]/15 border border-[#53f5dc]/40 flex items-center justify-center text-[#53f5dc] mb-4">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-[#f5f7ff] [html.light_&]:text-[#0f172a] mb-2">
                  Enquiry Received!
                </h3>
                <p className="text-xs sm:text-sm text-[#a3adc8] [html.light_&]:text-slate-600 max-w-md leading-relaxed mb-6">
                  Thank you,{" "}
                  <span className="text-[#f5f7ff] [html.light_&]:text-[#0f172a] font-semibold">
                    {formData.name}
                  </span>
                  ! Your project details have been submitted securely and our
                  team will respond to{" "}
                  <span className="text-[#f59e0b] font-semibold">
                    {formData.email}
                  </span>{" "}
                  within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus("idle");
                    setFormData({
                      name: "",
                      email: "",
                      phone: "",
                      company: "",
                      service: "Web Development",
                      budget: "₹10,000 – ₹20,000",
                      timeline: "Within 2–4 Weeks",
                      message: "",
                      website: "",
                    });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-white/[0.05] [html.light_&]:bg-slate-100 border border-white/[0.12] [html.light_&]:border-slate-200 text-xs font-semibold text-[#53f5dc] [html.light_&]:text-blue-700 hover:bg-white/[0.08] transition-colors cursor-pointer"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4 sm:space-y-5"
              >
                {/* Honeypot spam protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={handleChange}
                  />
                </div>

                {status === "error" && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 [html.light_&]:text-red-700 text-xs flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] placeholder:text-[#a3adc8]/45 [html.light_&]:placeholder:text-slate-400 focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                    >
                      Business Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] placeholder:text-[#a3adc8]/45 [html.light_&]:placeholder:text-slate-400 focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                    >
                      Phone Number (optional)
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 ..."
                      className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] placeholder:text-[#a3adc8]/45 [html.light_&]:placeholder:text-slate-400 focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                    >
                      Company Name (optional)
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company or startup"
                      className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] placeholder:text-[#a3adc8]/45 [html.light_&]:placeholder:text-slate-400 focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                  >
                    Service Required *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="budget"
                      className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                    >
                      Estimated Project Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                    >
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="timeline"
                      className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                    >
                      Expected Project Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all"
                    >
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-semibold text-[#dce2f7] [html.light_&]:text-slate-700 mb-1.5"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your goals, key features, or any reference websites/apps..."
                    className="w-full rounded-xl border border-blue-400/20 [html.light_&]:border-slate-300 bg-[#040a1c]/90 [html.light_&]:bg-white px-4 py-3 text-sm text-[#f5f7ff] [html.light_&]:text-[#0f172a] placeholder:text-[#a3adc8]/45 [html.light_&]:placeholder:text-slate-400 focus:border-blue-400/70 [html.light_&]:focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/15 transition-all resize-y min-h-[115px]"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#f59e0b] to-[#f97316] text-slate-950 font-bold text-sm shadow-[0_10px_28px_rgba(245,158,11,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(245,158,11,0.45)] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
                  >
                    {status === "loading" ? "Submitting Enquiry..." : "Submit Project Enquiry"}
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="mt-3 text-[11px] text-[#a3adc8]/80 [html.light_&]:text-slate-500 text-center">
                    We typically respond within 1 business day. Direct email:{" "}
                    <a
                      href={`mailto:${officialEmail}`}
                      className="text-[#f59e0b] hover:underline"
                    >
                      {officialEmail}
                    </a>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
