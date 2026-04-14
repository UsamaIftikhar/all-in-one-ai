import type { MetadataRoute } from "next";

import { guideDefinitions } from "@/lib/content";
import { allTools, categories } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPages = ["/submit", "/search", "/about", "/contact", "/privacy", "/terms"];

  return [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "daily",
      priority: 1
    },
    ...staticPages.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7
    })),
    ...guideDefinitions.map((guide) => ({
      url: absoluteUrl(`/${guide.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    ...categories.map((category) => ({
      url: absoluteUrl(`/${category.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    ...allTools.map((tool) => ({
      url: absoluteUrl(`/tools/${tool.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7
    }))
  ];
}
