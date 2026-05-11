import fs from "node:fs";
import path from "node:path";

import type { MetadataRoute } from "next";
import { guideDefinitions } from "@/lib/content";
import { allTools, categories } from "@/lib/data";
import { absoluteUrl } from "@/lib/utils";

const ROOT = process.cwd();

// Duplicate slug pages are noindexed and excluded from the sitemap
const DUPLICATE_TOOL_SLUGS = new Set([
  "eleven-labs",
  "jasper-ai",
  "runway-ml",
  "wellsaid"
]);

const COMPARISON_SLUGS = [
  "chatgpt-vs-claude-3",
  "chatgpt-vs-gemini",
  "claude-3-vs-gemini",
  "midjourney-vs-stable-diffusion",
  "github-copilot-vs-tabnine",
  "jasper-vs-copyai",
  "elevenlabs-vs-murf-ai",
  "perplexity-ai-vs-chatgpt",
  "notion-ai-vs-mem",
  "runwayml-vs-synthesia"
] as const;

function safeMtime(absolutePath: string, fallback: Date): Date {
  try {
    return fs.statSync(absolutePath).mtime;
  } catch {
    return fallback;
  }
}

function pageMtime(routeSegments: string[], fallback: Date): Date {
  const candidates = [
    path.join(ROOT, "src", "app", ...routeSegments, "page.tsx"),
    path.join(ROOT, "src", "app", ...routeSegments, "page.ts")
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return safeMtime(candidate, fallback);
    }
  }

  return fallback;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const buildDate = new Date();
  const toolsDataMtime = safeMtime(path.join(ROOT, "src", "data", "tools.generated.json"), buildDate);
  const enrichedDataMtime = safeMtime(path.join(ROOT, "src", "data", "tools.enriched.ts"), buildDate);

  const sourceMtimes = new Map<string, Date>();
  const sourceFiles = ["README.md", "marketing.md", "IMAGE.md"];
  for (const file of sourceFiles) {
    sourceMtimes.set(file, safeMtime(path.join(ROOT, file), toolsDataMtime));
  }

  const homeMtime = pageMtime([], buildDate);

  // Excluded: /search (noindex), /tools listing (noindex)
  const staticPages = [
    { path: "/submit", segments: ["submit"], priority: 0.6 },
    { path: "/about", segments: ["about"], priority: 0.5 },
    { path: "/contact", segments: ["contact"], priority: 0.5 },
    { path: "/privacy", segments: ["privacy"], priority: 0.3 },
    { path: "/terms", segments: ["terms"], priority: 0.3 }
  ];

  const categoryMtimes = new Map<string, Date>();
  for (const tool of allTools) {
    const toolMtime = sourceMtimes.get(tool.sourceFile) ?? toolsDataMtime;
    const existing = categoryMtimes.get(tool.categorySlug);
    if (!existing || toolMtime > existing) {
      categoryMtimes.set(tool.categorySlug, toolMtime);
    }
  }

  const comparisonMtime = pageMtime(["compare", "[comparison]"], buildDate);

  return [
    // Homepage — priority 1.0
    {
      url: absoluteUrl("/"),
      lastModified: homeMtime,
      changeFrequency: "daily",
      priority: 1.0
    },

    // Static pages — priority 0.3–0.6
    ...staticPages.map(({ path: pagePath, segments, priority }) => ({
      url: absoluteUrl(pagePath),
      lastModified: pageMtime(segments, buildDate),
      changeFrequency: "monthly" as const,
      priority
    })),

    // Guide pages — priority 0.8
    ...guideDefinitions.map((guide) => ({
      url: absoluteUrl(`/${guide.slug}`),
      lastModified: pageMtime([guide.slug], buildDate),
      changeFrequency: "weekly" as const,
      priority: 0.8
    })),

    // Category pages — priority 0.9
    ...categories.map((category) => ({
      url: absoluteUrl(`/${category.slug}`),
      lastModified: categoryMtimes.get(category.slug) ?? toolsDataMtime,
      changeFrequency: "weekly" as const,
      priority: 0.9
    })),

    // Comparison pages — priority 0.7
    ...COMPARISON_SLUGS.map((slug) => ({
      url: absoluteUrl(`/compare/${slug}`),
      lastModified: comparisonMtime,
      changeFrequency: "monthly" as const,
      priority: 0.7
    })),

    // Enriched tool pages only — priority 0.7
    // Unenriched tools are noindexed and excluded
    ...allTools
      .filter((tool) => !DUPLICATE_TOOL_SLUGS.has(tool.slug) && tool.enriched === true)
      .map((tool) => ({
        url: absoluteUrl(`/tools/${tool.slug}`),
        lastModified: enrichedDataMtime,
        changeFrequency: "weekly" as const,
        priority: 0.7
      }))
  ];
}
