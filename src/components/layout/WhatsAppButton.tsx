"use client";

import React from "react";
import { useSiteContent } from "@/lib/siteContent";
import { trackEvent } from "@/lib/analytics";

const DEFAULT_WHATSAPP_NUMBER = "919297616440";
const DEFAULT_WHATSAPP_MESSAGE =
  "Hello DevSparks, I am interested in discussing a new project. Please share more details.";

function normalizeWhatsAppNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export default function WhatsAppButton() {
  const site = useSiteContent();
  const rawNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    site.contactPhone?.trim() ||
    DEFAULT_WHATSAPP_NUMBER;
  const digits = normalizeWhatsAppNumber(rawNumber);

  if (digits.length < 10) {
    return null;
  }

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(DEFAULT_WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location: "floating_button" })}
      aria-label="Chat with DevSparks on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-20 right-6 z-50 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_14px_36px_rgba(37,211,102,0.55)] transition-all duration-200"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6 fill-current"
        aria-hidden="true"
      >
        <path d="M16.01 2.67c-7.36 0-13.34 5.98-13.34 13.34 0 2.35.61 4.64 1.78 6.67L2.67 29.33l6.83-1.79a13.28 13.28 0 0 0 6.51 1.7c7.36 0 13.34-5.98 13.34-13.34S23.37 2.67 16.01 2.67zm7.77 18.88c-.33.93-1.91 1.77-2.64 1.88-.67.1-1.52.14-2.46-.16-.57-.18-1.3-.42-2.23-.82-3.92-1.69-6.48-5.63-6.68-5.89-.2-.26-1.6-2.13-1.6-4.06s1.01-2.88 1.37-3.27c.36-.39.79-.49 1.05-.49.26 0 .52 0 .75.01.24.01.56-.09.88.67.33.79 1.12 2.73 1.22 2.93.1.2.16.43.03.69-.13.26-.2.43-.39.66-.2.23-.41.52-.59.7-.2.2-.4.41-.17.8.23.39 1.02 1.68 2.19 2.72 1.51 1.35 2.78 1.77 3.17 1.97.39.2.62.17.85-.1.23-.26.98-1.15 1.24-1.54.26-.39.52-.33.88-.2.36.13 2.29 1.08 2.68 1.28.39.2.65.29.75.46.1.16.1.95-.23 1.88z" />
      </svg>
    </a>
  );
}
