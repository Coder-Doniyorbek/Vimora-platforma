import type { Template, VimoraOrder } from "./types";
import type { DemoProfile } from "./template-demo-profiles";

export type InvitationDesignId =
  | "luxury-gold"
  | "royal-wedding"
  | "minimal-white"
  | "floral-romance"
  | "traditional-uzbek"
  | "islamic-elegance"
  | "classic";

export type DesignProps = {
  order: VimoraOrder;
  templateImage?: string;
  preview?: boolean;
  eyebrow?: string;
  quote?: string;
};

const months = ["yanvar","fevral","mart","aprel","may","iyun","iyul","avgust","sentabr","oktabr","noyabr","dekabr"];

export function prettyDate(value?: string) {
  if (!value) return "";
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return `${day}-${months[month - 1]}, ${year}`;
}

export function displayNames(order: VimoraOrder) {
  if (order.celebrantName) return order.celebrantName;
  return [order.groomName, order.brideName].filter(Boolean).join(" & ");
}

export function splitNames(order: VimoraOrder) {
  if (order.groomName && order.brideName) {
    return { groom: order.groomName, bride: order.brideName, isCouple: true };
  }
  const names = displayNames(order);
  if (names.includes("&")) {
    const parts = names.split("&");
    return { groom: parts[0].trim(), bride: parts[1].trim(), isCouple: true };
  }
  return { groom: names, bride: "", isCouple: false };
}

export function galleryUrls(order: VimoraOrder) {
  return (order.media || []).filter((item) => item.kind === "IMAGE" && item.url).map((item) => item.url);
}

export function mapHref(order: VimoraOrder) {
  if (order.mapUrl) return order.mapUrl;
  const query = `${order.venueName || ""} ${order.venueAddress || ""}`.trim();
  return query ? `https://maps.google.com/?q=${encodeURIComponent(query)}` : undefined;
}

export function heroImage(order: VimoraOrder, templateImage?: string) {
  return galleryUrls(order)[0] || templateImage || "";
}

export function hasStory(order: VimoraOrder) {
  return Boolean(order.message?.trim());
}

export function showGallery(order: VimoraOrder) {
  return Boolean(order.settings?.gallery) && galleryUrls(order).length > 0;
}

export function showMap(order: VimoraOrder) {
  return Boolean(order.settings?.map) && Boolean(order.venueName || order.venueAddress || order.mapUrl);
}

export function showCountdown(order: VimoraOrder) {
  return Boolean(order.settings?.countdown && order.eventDate);
}

export function showRsvp(order: VimoraOrder, preview?: boolean) {
  return Boolean(order.settings?.rsvp && (preview || order.invitationSlug));
}

export function showVenue(order: VimoraOrder) {
  return Boolean(order.venueName || order.venueAddress || order.eventDate || order.eventTime);
}

export function defaultStory(order: VimoraOrder) {
  return order.message?.trim() || "Sizni hayotimizning eng baxtli kunini biz bilan birga nishonlashga chin qalbimizdan taklif qilamiz.";
}

export function orderFromDemo(template: Template, profile: DemoProfile): VimoraOrder {
  const has = (name: string) => template.features.some((item) => item.toLowerCase().includes(name));
  const media = profile.gallery.map((id, index) => ({
    id: `demo-${template.slug}-${index}`,
    name: `gallery-${index + 1}`,
    kind: "IMAGE" as const,
    url: `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=85`,
    mimeType: "image/jpeg",
    size: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
  }));
  return {
    id: `DEMO-${template.slug}`,
    secureToken: "demo",
    customerName: "Demo",
    phone: "",
    templateId: template.id,
    templateName: template.name,
    eventType: template.category,
    groomName: profile.groom,
    brideName: profile.bride,
    eventDate: profile.eventDate,
    eventTime: profile.eventTime,
    venueName: profile.venue,
    venueAddress: profile.address,
    mapUrl: `https://maps.google.com/?q=${encodeURIComponent(profile.venue)}`,
    message: profile.message,
    settings: {
      gallery: has("galereya") && media.length > 0,
      music: has("musiqa"),
      rsvp: has("rsvp"),
      map: has("xarita"),
      countdown: has("sanoq"),
    },
    price: template.price,
    status: "COMPLETED",
    paymentStatus: "PAID",
    createdAt: "2026-01-01T00:00:00.000Z",
    media,
  };
}
