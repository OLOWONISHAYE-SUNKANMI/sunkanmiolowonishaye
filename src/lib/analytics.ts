"use client";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export type LeadEventName =
  | "contact_form_submit"
  | "whatsapp_click"
  | "phone_call_click"
  | "email_click"
  | "upwork_click"
  | "agency_click"
  | "contact_cta_click"
  | "calculator_completed";

export function trackLeadEvent(
  eventName: LeadEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === "undefined") return;

  const payload = {
    event_category: "lead_generation",
    ...params,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);

    // Also emit GA4's recommended standard `generate_lead` event for Lead reports
    if (
      eventName === "contact_form_submit" ||
      eventName === "whatsapp_click" ||
      eventName === "phone_call_click" ||
      eventName === "email_click"
    ) {
      window.gtag("event", "generate_lead", {
        lead_source: eventName,
        ...params,
      });
    }
  }
}
