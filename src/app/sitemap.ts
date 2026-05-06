import type { MetadataRoute } from "next";
import { guideDefinitions } from "@/lib/content";
import { allTools, categories } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

const BUILD_DATE = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { path: "/submit",  priority: 0.6 },
    { path: "/about",   priority: 0.5 },
    { path: "/contact", priority: 0.5 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms",   priority: 0.3 },
    { path: "/search",  priority: 0.6 }  // ← was missing
  ];

  return [
    {
      url: absoluteUrl("/"),
      lastModified: BUILD_DATE,
      changeFrequency: "daily",
      priority: 1.0
    },
    ...staticPages.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      lastModified: BUILD_DATE,
      changeFrequency: "monthly" as const,
      priority
    })),
    ...guideDefinitions.map((guide) => ({
      url: absoluteUrl(`/${guide.slug}`),
      lastModified: BUILD_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),
    ...categories.map((category) => ({
      url: absoluteUrl(`/${category.slug}`),
      lastModified: BUILD_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.9   // ← bumped from 0.8, categories are high value
    })),
    ...allTools.map((tool) => ({
      url: absoluteUrl(`/tools/${tool.slug}`),
      lastModified: BUILD_DATE,
      changeFrequency: "weekly" as const,
      priority: 0.7
    }))
  ];
}