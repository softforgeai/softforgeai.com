import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { servicePages } from "@/content/service-pages";
import { guides } from "@/content/guides";

// Bump when page content changes meaningfully.
const LAST_UPDATED = "2026-11-21";

const routes: { path: string; priority: number; changeFrequency: "weekly" | "monthly"; lastModified?: string }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/work", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/guides", priority: 0.8, changeFrequency: "weekly" },
  ...Object.values(servicePages).map((p) => ({
    path: `/services/${p.slug}`,
    priority: 0.85,
    changeFrequency: "monthly" as const,
  })),
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    priority: 0.7,
    changeFrequency: "monthly" as const,
    lastModified: g.updated,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: absoluteUrl(r.path),
    lastModified: r.lastModified ?? LAST_UPDATED,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
