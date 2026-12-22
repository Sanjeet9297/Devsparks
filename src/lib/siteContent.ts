"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL, SiteSettingsItem } from "@/lib/adminApi";

export const DEFAULT_SITE_CONTENT: SiteSettingsItem = {
  siteName: "DevSparks",
  tagline: "Innovate • Build • Grow",
  contactEmail: "hello@devsparks.in",
  contactPhone: "",
  contactLocation: "New Delhi, India",
  instagram: "https://www.instagram.com/devsparks.in/",
  linkedinUrl: "",
  githubUrl: "",
  maintenanceMode: false,

  heroTitle: "Build Your Dream Project",
  heroHighlight: "with DevSparks",
  heroSubtitle:
    "We craft innovative web and mobile solutions that help your business grow in the digital world.",
  heroImageUrl: "/images/Innovate Build Grow_ Neon Coding Laptop.png",
  heroPrimaryCta: "Let's Work Together",
  heroSecondaryCta: "Explore Our Work",

  stats: [
    { value: "100%", label: "Client Satisfaction" },
    { value: "50+", label: "Projects Delivered" },
    { value: "1.6+ Years", label: "Of Experience" },
    { value: "24/7", label: "Support" },
  ],

  aboutTitle: "About DevSparks",
  aboutSubtitle:
    "We are a passionate team of developers dedicated to delivering innovative and scalable solutions.",
  aboutStory:
    "DevSparks was born from a simple idea — to make digital innovation accessible for every business. What started as a passion project has grown into a trusted development partner for clients across India and worldwide.",
  aboutImageUrl: "/images/DevSparks Team Coding Together.png",
  missionText:
    "To deliver high-quality, scalable, and innovative software solutions that empower businesses to grow.",
  visionText:
    "To become a trusted global partner in modern web, mobile, and AI-driven digital transformation.",

  faqs: [
    {
      question: "What services does DevSparks provide?",
      answer:
        "We build custom websites, Next.js & React web applications, mobile apps (React Native), MERN & Laravel backends, e-commerce stores, and AI workflow automations.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Yes! While we are based in India, we collaborate with startups, agencies, and businesses worldwide with clear async communication and milestone-based delivery.",
    },
    {
      question: "What technologies do you use?",
      answer:
        "Our core stack includes React.js, Next.js, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Laravel, PHP, React Native, and Tailwind CSS.",
    },
    {
      question: "How long does a typical project take?",
      answer:
        "A business website usually takes 1–3 weeks, while custom web apps, SaaS MVPs, or mobile apps typically take 4–8 weeks depending on scope.",
    },
    {
      question: "Do you provide post-launch support?",
      answer:
        "Yes, we offer ongoing maintenance, performance monitoring, feature updates, and deployment support after launch.",
    },
  ],
};

const SITE_CONTENT_CACHE_KEY = "devsparks_site_content_v1";

export function useSiteContent(): SiteSettingsItem {
  const [content, setContent] = useState<SiteSettingsItem>(() => {
    if (typeof window === "undefined") return DEFAULT_SITE_CONTENT;
    try {
      const cached = localStorage.getItem(SITE_CONTENT_CACHE_KEY);
      if (!cached) return DEFAULT_SITE_CONTENT;
      return { ...DEFAULT_SITE_CONTENT, ...(JSON.parse(cached) as Partial<SiteSettingsItem>) };
    } catch {
      return DEFAULT_SITE_CONTENT;
    }
  });

  useEffect(() => {
    let cancelled = false;
    fetch(`${API_BASE_URL}/api/v1/public/settings`)
      .then((res) => res.json())
      .then((payload) => {
        if (cancelled || !payload?.success || !payload.data) return;
        const merged: SiteSettingsItem = {
          ...DEFAULT_SITE_CONTENT,
          ...payload.data,
          stats:
            Array.isArray(payload.data.stats) && payload.data.stats.length > 0
              ? payload.data.stats
              : DEFAULT_SITE_CONTENT.stats,
          faqs:
            Array.isArray(payload.data.faqs) && payload.data.faqs.length > 0
              ? payload.data.faqs
              : DEFAULT_SITE_CONTENT.faqs,
        };
        setContent(merged);
        try {
          localStorage.setItem(SITE_CONTENT_CACHE_KEY, JSON.stringify(merged));
        } catch {
          // Ignore quota errors
        }
      })
      .catch(() => {
        // Keep defaults/cache
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}
