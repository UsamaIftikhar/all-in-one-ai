import toolsData from "@/data/tools.generated.json";
import { enrichedTools } from "@/data/tools.enriched";
import type { CategorySummary, Tool } from "@/lib/types";

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "editors-choice-ai-tools":
    "Handpicked AI tools with strong brand recognition, useful workflows, and standout user experience.",
  "ai-text-tools":
    "Compare the best AI text tools for writing, research, summarization, SEO, and everyday content workflows.",
  "ai-code-tools":
    "Discover AI coding tools for code generation, testing, code review, debugging, and faster product delivery.",
  "ai-image-tools":
    "Browse AI image tools for design, image generation, editing, enhancement, and creative production.",
  "ai-video-tools":
    "Explore AI video tools for turning prompts into videos, editing clips, and scaling creative production.",
  "ai-audio-tools":
    "Find AI audio tools for voiceovers, cloning, music generation, transcription, and podcast workflows.",
  "ai-marketing-tools":
    "Review AI marketing tools for content, ads, SEO, personalization, email automation, and analytics.",
  "ai-phone-call-tools":
    "Evaluate AI phone call tools for lead qualification, inbound support, outbound campaigns, and routing.",
  "other-ai-tools":
    "Discover niche AI products that do not fit a single bucket but are still worth comparing.",
};

export const allTools = (toolsData as Tool[])
  .map((tool) => {
    const patch = enrichedTools[tool.slug];
    return patch ? { ...tool, ...patch } : tool;
  })
  .sort((left, right) => left.name.localeCompare(right.name));

export const categories: CategorySummary[] = Object.values(
  allTools.reduce<Record<string, CategorySummary>>((accumulator, tool) => {
    const existing = accumulator[tool.categorySlug];

    if (existing) {
      existing.count += 1;
      return accumulator;
    }

    accumulator[tool.categorySlug] = {
      name: tool.category,
      label: tool.categoryLabel,
      slug: tool.categorySlug,
      seoLabel: tool.categoryLabel.toLowerCase(),
      count: 1,
      description:
        CATEGORY_DESCRIPTIONS[tool.categorySlug] ??
        `Explore ${tool.categoryLabel.toLowerCase()} with filters, internal links, and SEO-friendly tool pages.`
    };

    return accumulator;
  }, {})
).sort((left, right) => right.count - left.count);

export const featuredTools = allTools.filter((tool) => tool.featured).slice(0, 6);

export const trendingTools = allTools
  .filter((tool) => tool.trending || tool.featured)
  .sort((left, right) => Number(right.trending) - Number(left.trending))
  .slice(0, 8);

export function getCategoryBySlug(categorySlug: string) {
  return categories.find((category) => category.slug === categorySlug) ?? null;
}

export function getToolsByCategorySlug(categorySlug: string) {
  return allTools.filter((tool) => tool.categorySlug === categorySlug);
}

export function getToolBySlug(slug: string) {
  return allTools.find((tool) => tool.slug === slug) ?? null;
}

export function getToolsBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => getToolBySlug(slug))
    .filter(Boolean) as Tool[];
}

export function getRelatedTools(tool: Tool, limit = 4) {
  const alternatives = tool.alternatives
    .map((alternative) => getToolBySlug(alternative.slug))
    .filter(Boolean) as Tool[];

  if (alternatives.length >= limit) {
    return alternatives.slice(0, limit);
  }

  const fallback = allTools.filter(
    (candidate) => candidate.slug !== tool.slug && candidate.categorySlug === tool.categorySlug
  );

  return [...alternatives, ...fallback]
    .filter((candidate, index, array) => array.findIndex((item) => item.slug === candidate.slug) === index)
    .slice(0, limit);
}
