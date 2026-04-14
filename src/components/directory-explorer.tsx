"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { EmptyState, Pagination, Tag, ToolCard } from "@/components/site-chrome";
import type { CategorySummary, Tool } from "@/lib/types";

const PAGE_SIZE = 12;

export function DirectoryExplorer({
  tools,
  categories,
  initialCategorySlug,
  initialQuery,
  title,
  description
}: Readonly<{
  tools: Tool[];
  categories: CategorySummary[];
  initialCategorySlug?: string;
  initialQuery?: string;
  title: string;
  description: string;
}>) {
  const [query, setQuery] = useState(initialQuery ?? "");
  const [selectedCategory, setSelectedCategory] = useState(initialCategorySlug ?? "all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [selectedAccessType, setSelectedAccessType] = useState<"all" | Tool["accessType"]>("all");
  const [page, setPage] = useState(1);

  const tags = useMemo(() => {
    return [...new Set(tools.flatMap((tool) => tool.tags))]
      .sort((left, right) => left.localeCompare(right))
      .slice(0, 18);
  }, [tools]);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesQuery =
        query.length === 0 ||
        [tool.name, tool.description, tool.tags.join(" "), tool.subcategory, tool.categoryLabel, tool.accessType]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());

      const matchesCategory = selectedCategory === "all" || tool.categorySlug === selectedCategory;
      const matchesTag = selectedTag === "all" || tool.tags.includes(selectedTag);
      const matchesAccessType = selectedAccessType === "all" || tool.accessType === selectedAccessType;

      return matchesQuery && matchesCategory && matchesTag && matchesAccessType;
    });
  }, [query, selectedCategory, selectedTag, selectedAccessType, tools]);

  const totalPages = Math.max(1, Math.ceil(filteredTools.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedTools = filteredTools.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <section id="directory" className="space-y-6">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-stone-950">{title}</h2>
            <p className="mt-3 text-base leading-7 text-stone-600">{description}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#faf7f1] px-4 py-2 text-sm font-medium text-stone-600">
            <SlidersHorizontal className="size-4" />
            Search + pricing + category + tag filters
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 py-4 shadow-sm">
            <Search className="size-5 text-stone-400" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search best AI tools, free AI tools, SEO tools..."
              className="w-full bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
            />
          </label>
          <div className="rounded-2xl border border-stone-200 bg-white px-4 py-4 text-sm text-stone-600 shadow-sm">
            Use search to find tools by name, tags, categories, and pricing. This works across the full directory, not just the current page.
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Pricing</p>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={selectedAccessType === "all"}
              onClick={() => {
                setSelectedAccessType("all");
                setPage(1);
              }}
            >
              All pricing
            </FilterChip>
            <FilterChip
              active={selectedAccessType === "free"}
              onClick={() => {
                setSelectedAccessType("free");
                setPage(1);
              }}
            >
              Free
            </FilterChip>
            <FilterChip
              active={selectedAccessType === "freemium"}
              onClick={() => {
                setSelectedAccessType("freemium");
                setPage(1);
              }}
            >
              Freemium
            </FilterChip>
            <FilterChip
              active={selectedAccessType === "paid"}
              onClick={() => {
                setSelectedAccessType("paid");
                setPage(1);
              }}
            >
              Paid
            </FilterChip>
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Categories</p>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={selectedCategory === "all"}
              onClick={() => {
                setSelectedCategory("all");
                setPage(1);
              }}
            >
              All categories
            </FilterChip>
            {categories.map((category) => (
              <FilterChip
                key={category.slug}
                active={selectedCategory === category.slug}
                onClick={() => {
                  setSelectedCategory(category.slug);
                  setPage(1);
                }}
              >
                {category.label}
              </FilterChip>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Popular tags</p>
          <div className="flex flex-wrap gap-2">
            <FilterChip
              active={selectedTag === "all"}
              onClick={() => {
                setSelectedTag("all");
                setPage(1);
              }}
            >
              All tags
            </FilterChip>
            {tags.map((tag) => (
              <FilterChip
                key={tag}
                active={selectedTag === tag}
                onClick={() => {
                  setSelectedTag(tag);
                  setPage(1);
                }}
              >
                {tag}
              </FilterChip>
            ))}
          </div>
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <EmptyState
          title="No tools match your filters"
          description="Try a broader search, remove a tag, or switch categories to discover more AI products."
        />
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-stone-500">
              Showing <span className="font-semibold text-stone-900">{filteredTools.length}</span> tools
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {selectedAccessType !== "all" ? <Tag>{selectedAccessType}</Tag> : null}
              {selectedTag !== "all" ? <Tag>{selectedTag}</Tag> : null}
            </div>
          </div>

          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
            <div className="grid gap-4 md:grid-cols-2">
              {paginatedTools.map((tool, index) => (
                <div key={tool.slug} className={index === 6 ? "md:col-span-2" : ""}>
                  {index === 6 ? (
                    <div className="mb-4">
                      <div className="rounded-[1.75rem] border border-stone-200 bg-[#f5efe4] p-5 text-sm text-stone-600 shadow-sm">
                        <p className="font-semibold text-stone-900">Explore smarter</p>
                        <p className="mt-2 leading-6">
                          Compare at least two similar tools before choosing. The strongest picks usually become obvious when you test one real use case.
                        </p>
                      </div>
                    </div>
                  ) : null}
                  <ToolCard tool={tool} />
                </div>
              ))}
            </div>

            <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
              <div className="rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-stone-900">Why visitors stay longer</p>
                <ul className="mt-3 space-y-3 text-sm leading-6 text-stone-600">
                  <li>Unique descriptions reduce thin or duplicate content issues.</li>
                  <li>Internal links help users keep comparing similar AI tools.</li>
                  <li>Fast filters make the directory feel useful, not cluttered.</li>
                </ul>
              </div>
              <div className="rounded-[1.75rem] border border-stone-200 bg-[#faf7f1] p-5 shadow-sm">
                <p className="text-sm font-semibold text-stone-900">Fast shortlist tip</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Filter by pricing first, then category, then tags. That usually gets you to a useful shortlist in under a minute.
                </p>
              </div>
            </aside>
          </div>

          <Pagination page={currentPage} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </section>
  );
}

function FilterChip({
  active,
  onClick,
  children
}: Readonly<{
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}>) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-stone-900 bg-stone-900 text-white"
          : "border-stone-200 bg-[#faf7f1] text-stone-600 hover:border-orange-200 hover:text-stone-900"
      }`}
    >
      {children}
    </button>
  );
}
