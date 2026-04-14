import type { Metadata } from "next";

import { DirectoryExplorer } from "@/components/directory-explorer";
import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading } from "@/components/site-chrome";
import { allTools, categories } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

type SearchPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  const query = q?.trim();

  return {
    ...createMetadata({
    title: query ? `Search Results for ${query}` : "Search AI Tools",
    description: query
      ? `Search results for ${query} across our AI tools directory, including matching categories, tags, and tool pages.`
      : "Search the AI tools directory to find free, freemium, and paid tools by keyword, tag, or category.",
    path: "/search",
    keywords: query ? [query, "AI tools search"] : ["search AI tools", "AI tools directory search"]
    }),
    robots: {
      index: false,
      follow: true,
      googleBot: {
        index: false,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1
      }
    }
  };
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";

  return (
    <Container className="space-y-10 py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SearchResultsPage",
          name: query ? `Search results for ${query}` : "Search AI tools",
          url: absoluteUrl(query ? `/search?q=${encodeURIComponent(query)}` : "/search")
        }}
      />

      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <SectionHeading
          eyebrow="Global search"
          title={query ? `Results for "${query}"` : "Search the AI tools directory"}
          description="Search across tool names, categories, tags, and use cases, then narrow results further with pricing, category, and tag filters."
        />
      </section>

      <DirectoryExplorer
        tools={allTools}
        categories={categories}
        initialQuery={query}
        title="Global AI tools search"
        description="Use this page to search the entire directory and then refine with Free, Freemium, Paid, category, and tag filters."
      />
    </Container>
  );
}
