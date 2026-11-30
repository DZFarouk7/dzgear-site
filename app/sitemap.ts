import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";

const BASE = "https://dzgear.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["", "/pricing", "/faq", "/contact", "/about", "/guide", "/remote-setup", "/features", "/supported-printers", "/software-simulator", "/blog", "/privacy", "/terms"];
  return [
    ...statics.map((p) => ({
      url: `${BASE}${p}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...getPosts().map((p) => ({
      url: `${BASE}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
