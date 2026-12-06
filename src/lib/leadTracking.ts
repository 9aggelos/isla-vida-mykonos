/**
 * Booking-request tracking for Google Tag Manager.
 * Every real enquiry pushes one "generate_lead" event to the dataLayer, with:
 *   method: "whatsapp" | "phone" | "email"
 *   source: "booking_form" | "link"
 *   page:   the page it happened on
 * In Tag Manager, a Custom Event trigger named "generate_lead" sends it to GA4 and Google Ads.
 */
export type LeadMethod = "whatsapp" | "phone" | "email";

export function trackLead(method: LeadMethod, source: "booking_form" | "link" = "link") {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "generate_lead", method, source, page: window.location.pathname });
}

/** Watches every click on a WhatsApp, phone or email link anywhere on the site. */
export function watchLeadLinks(): () => void {
  const onClick = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
    if (!link) return;
    const href = link.getAttribute("href") || "";
    if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href)) trackLead("whatsapp");
    else if (href.startsWith("tel:")) trackLead("phone");
    else if (href.startsWith("mailto:")) trackLead("email");
  };
  document.addEventListener("click", onClick, { capture: true });
  return () => document.removeEventListener("click", onClick, { capture: true });
}
