"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL, SiteSettingsItem } from "@/lib/adminApi";

export const DEFAULT_TECH_CAPABILITIES = [
  { value: "Full-Stack Web", label: "React, Next.js, Node & Laravel" },
  { value: "Mobile Apps", label: "Android, iOS & React Native" },
  { value: "AI & SaaS", label: "Automation & Cloud Platforms" },
  { value: "Global Delivery", label: "India & International Clients" },
];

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

  heroTitle: "We Build Digital Products",
  heroHighlight: "That Grow Your Business.",
  heroSubtitle:
    "From powerful websites and mobile applications to custom software and AI-powered solutions, we help businesses turn ambitious ideas into scalable digital products.",
  heroImageUrl: "/images/Innovate Build Grow_ Neon Coding Laptop.png",
  heroPrimaryCta: "Start Your Project",
  heroSecondaryCta: "Explore Our Work",

  stats: DEFAULT_TECH_CAPABILITIES,

  aboutTitle: "About DevSparks",
  aboutSubtitle:
    "A software development and digital technology agency partnering with startups, entrepreneurs, and growing businesses.",
  aboutStory:
    "DevSparks was built with a clear purpose — to help ambitious businesses turn ideas into reliable, scalable digital products. From custom websites and mobile apps to SaaS platforms and AI automation, we combine clean engineering with business-focused thinking for clients in India and worldwide.",
  aboutImageUrl: "/images/DevSparks Team Coding Together.png",
  missionText:
    "To deliver high-quality, scalable, and maintainable software solutions that empower businesses to grow with confidence.",
  visionText:
    "To be a trusted long-term technology partner for startups and growing enterprises across India and global markets.",

  faqs: [
    {
      question: "What services does DevSparks offer?",
      answer:
        "DevSparks offers Website Development, Mobile App Development (Android & iOS), Custom Software Development, AI Development & Automation, SaaS Platform Development, and E-commerce Development.",
    },
    {
      question: "How much does website development cost?",
      answer:
        "Project cost depends on scope, design complexity, integrations, and timeline. Simple landing pages and starter websites can start from ₹5,000–₹20,000, while custom web applications, e-commerce platforms, and SaaS products are scoped transparently based on your exact requirements.",
    },
    {
      question: "How long does it take to develop a website?",
      answer:
        "A standard business website generally takes 2–3 weeks from discovery to launch. Custom web applications, e-commerce stores, and SaaS MVPs typically take 4–10 weeks depending on features and integrations.",
    },
    {
      question: "Do you develop Android and iOS applications?",
      answer:
        "Yes. We build cross-platform and native mobile applications for both Android and iOS using React Native and modern Android technologies, complete with API integrations and store deployment support.",
    },
    {
      question: "Can you build custom business software?",
      answer:
        "Yes. We design and engineer tailored internal tools, CRM/ERP workflows, admin portals, dashboards, and REST/GraphQL APIs built specifically around how your business operates.",
    },
    {
      question: "Do you provide ongoing maintenance and support?",
      answer:
        "Yes. After launch, we provide ongoing technical support, security updates, performance optimization, bug fixes, and feature enhancements as your business scales.",
    },
    {
      question: "Do you work with international clients?",
      answer:
        "Yes. While DevSparks is based in India, we work with startups, founders, and businesses worldwide using structured milestone-based delivery and clear communication.",
    },
    {
      question: "How can I start a project with DevSparks?",
      answer:
        "Fill out our project enquiry form on the Contact page or email us directly at hello@devsparks.in with your goals, timeline, and budget range. We will respond within 1 business day to schedule a discovery discussion.",
    },
  ],
};

const SITE_CONTENT_CACHE_KEY = "devsparks_site_content_v2";

// Guard against legacy placeholder stats from older backend seed records
const LEGACY_PLACEHOLDER_VALUES = new Set(["100%", "50+", "1.6+ Years", "24/7"]);

function sanitizeStats(
  incoming?: { value: string; label: string }[]
): { value: string; label: string }[] {
  if (!Array.isArray(incoming) || incoming.length === 0) {
    return DEFAULT_TECH_CAPABILITIES;
  }
  const hasLegacyPlaceholder = incoming.some((item) =>
    LEGACY_PLACEHOLDER_VALUES.has(item.value)
  );
  return hasLegacyPlaceholder ? DEFAULT_TECH_CAPABILITIES : incoming;
}

export function useSiteContent(): SiteSettingsItem {
  const [content, setContent] = useState<SiteSettingsItem>(() => {
    if (typeof window === "undefined") return DEFAULT_SITE_CONTENT;
    try {
      const cached = localStorage.getItem(SITE_CONTENT_CACHE_KEY);
      if (!cached) return DEFAULT_SITE_CONTENT;
      const parsed = JSON.parse(cached) as Partial<SiteSettingsItem>;
      return {
        ...DEFAULT_SITE_CONTENT,
        ...parsed,
        stats: sanitizeStats(parsed.stats),
      };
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
        const data = payload.data as Partial<SiteSettingsItem>;
        const merged: SiteSettingsItem = {
          ...DEFAULT_SITE_CONTENT,
          ...data,
          contactEmail: data.contactEmail || "hello@devsparks.in",
          stats: sanitizeStats(data.stats),
          faqs:
            Array.isArray(data.faqs) && data.faqs.length > 0
              ? data.faqs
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
