import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export function formatDateLong(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function formatDateShort(dateStr: string): string {
  const parsed = new Date(dateStr.includes("T") ? dateStr : `${dateStr}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function generateBookingRef(): string {
  const year = new Date().getFullYear();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let code = "";
  for (let i = 0; i < bytes.length; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `SD-${year}-${code}`;
}

export function generateEnquiryRef(): string {
  const year = new Date().getFullYear();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = new Uint8Array(5);
  crypto.getRandomValues(bytes);
  let code = "";
  for (let i = 0; i < bytes.length; i++) {
    code += alphabet[bytes[i] % alphabet.length];
  }
  return `ENQ-${year}-${code}`;
}

/**
 * PLACEHOLDER BUSINESS & GRIEVANCE OFFICER IDENTITY
 * Strictly placeholders — replace with real legal registration, address, phone,
 * email, and Grievance Officer details prior to live launch.
 */
export const PLACEHOLDER_CONTACT = {
  brandName: "SAMPLE DESERT",
  legalEntity: "[Legal Business Name — Replace Before Launch]",
  tagline: "Golden Dunes. Timeless Journeys.",
  email: "hello@sampledesert.example",
  supportEmail: "bookings@sampledesert.example",
  phoneDisplay: "+00 000 000 0000 (Placeholder)",
  whatsappNumber: "000000000000",
  address: "[Registered Business Address, City, State/Emirate, Postal Code — Placeholder]",
  hours: "Mon – Sun, 08:00 – 20:00 (Placeholder Hours)",
  whatsappPrefill:
    "Hello SAMPLE DESERT, I would like to enquire about a desert tour package (DEMO).",
  grievanceOfficer: {
    name: "[Grievance Officer Name — Replace Before Launch]",
    designation: "[Designation, e.g., Compliance / Grievance Officer]",
    email: "grievance@sampledesert.example",
    phone: "+00 000 000 0000 (Placeholder)",
    responseTimeline: "Acknowledgement within 48 hours; resolution target within 30 days (draft template).",
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || PLACEHOLDER_CONTACT.whatsappPrefill);
  // Uses placeholder demo number 000000000000 so no real business number is invented
  return `https://wa.me/${PLACEHOLDER_CONTACT.whatsappNumber}?text=${text}`;
}
