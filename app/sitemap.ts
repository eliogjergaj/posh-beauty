import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [
    { path: "/", priority: 1 },
    { path: "/treatments", priority: 0.9 },
    { path: "/gallery", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
    { path: "/privacy", priority: 0.2 },
  ].map(({ path, priority }) => ({ url: new URL(path, base).toString(), priority }));
}
