import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/content";

const BASE = "https://dzgear.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["", "/dtg-rip-software", "/pricing", "/features", "/guide", "/supported-printers", "/software-simulator",
    "/blog", "/faq", "/remote-setup", "/reviews", "/image-credits", "/contact", "/about", "/privacy", "/terms"];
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
