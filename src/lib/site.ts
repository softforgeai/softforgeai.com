/**
 * Central site configuration.
 *
 * Public contact details (email, LinkedIn, booking link) live in
 * src/constants/index.ts. Anything left empty or invalid is simply not
 * rendered in production (and shows as a labelled placeholder in development).
 */

import { CONTACT } from "@/constants";

function clean(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/** Only allow https links from config, so a typo can't produce a javascript: or http: URL. */
function httpsUrl(value: string | undefined): string | undefined {
  const v = clean(value);
  if (!v) return undefined;
  try {
    return new URL(v).protocol === "https:" ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Basic sanity check so a malformed value never renders as a mailto: link. */
function emailAddress(value: string | undefined): string | undefined {
  const v = clean(value);
  return v && /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v) ? v : undefined;
}

export const siteConfig = {
  name: "SoftForge AI",
  legalName: "SoftForge AI",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://softforgeai.com").replace(/\/$/, ""),
  domain: "softforgeai.com",
  tagline: "Engineering Intelligence. Building What's Next.",
  description:
    "SoftForge AI makes AI-built software production-ready. We fix, secure, finish, and scale apps built with Lovable, Bolt, Cursor, and Replit, and build custom software and AI agents.",
  shortDescription:
    "Production-ready software and AI agents, built fast with AI.",
  contact: {
    email: emailAddress(CONTACT.email),
    linkedin: httpsUrl(CONTACT.linkedin),
    calendarUrl: httpsUrl(CONTACT.calendarUrl),
  },
  cta: {
    primary: { label: "Book a Free Call", href: "/contact" },
    secondary: { label: "Get a Production Audit", href: "/contact?service=prototype-to-production" },
  },
} as const;

export const isDev = process.env.NODE_ENV !== "production";

export function absoluteUrl(path = "/"): string {
  return `${siteConfig.url}${path === "/" ? "" : path}`;
}
