import { sendGAEvent } from "@next/third-parties/google";

export function contactChannel(url: URL) {
  if (url.protocol === "tel:") return "phone";
  if (url.protocol !== "https:") return;
  if (url.hostname === "wa.me") return "whatsapp";
  if (url.hostname === "t.me") return "telegram";
}

export function trackContact(...[event, params]:
  | ["generate_lead", { form: "contact" | "callback" | "buyback" }]
  | ["contact_click", { channel: "phone" | "whatsapp" | "telegram" }]
) {
  const slug = /^\/services\/([a-z0-9-]+)\/?$/.exec(window.location.pathname)?.[1];
  sendGAEvent("event", event, slug ? { ...params, service_slug: slug } : params);
}
