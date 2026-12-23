"use client";

export type AnalyticsEventName =
  | "contact_form_submit"
  | "whatsapp_click"
  | "email_click"
  | "start_project_click"
  | "service_page_view"
  | "discovery_call_click";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...(params || {}),
      });
    }
  } catch {
    // Ignore analytics errors so user flows are never blocked
  }
}
