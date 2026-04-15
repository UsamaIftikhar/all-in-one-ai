"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { EmptyState, Pagination, ToolCard } from "@/components/site-chrome";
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
  const [selectedAccessType, setSelectedAccessType] = useState<"all" | Tool["accessType"]>("all");
  const [page, setPage] = useState(1);

  const filteredTools = useMemo(() => {
    return tools.filter((tool) => {
      const matchesQuery =
        query.length === 0 ||
        [tool.name, tool.description, tool.tags.join(" "), tool.subcategory, tool.categoryLabel, tool.accessType]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase());

      const matchesCategory = selectedCategory === "all" || tool.categorySlug === selectedCategory;
      const matchesAccessType = selectedAccessType === "all" || tool.accessType === selectedAccessType;

      return matchesQuery && matchesCategory && matchesAccessType;
    });
  }, [query, selectedCategory, selectedAccessType, tools]);

  const totalPages = Math.max(1, Math.ceil(filteredTools.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedTools = filteredTools.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  return (
    <section id="directory" className="space-y-6">
      <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_12px_36px_rgba(28,25,23,0.06)] md:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-tight text-stone-950">{title}</h2>
            <p className="mt-3 text-base leading-7 text-stone-600">{description}</p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-[#faf7f1] px-4 py-2 text-sm font-medium text-stone-600">
            <SlidersHorizontal className="size-4" />
            Live search and filter controls
          </div>
        </div>

        <div className="mt-8 space-y-6 rounded-[1.75rem] border border-stone-200 bg-[#faf7f1] p-4 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
            <div>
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
            <div className="rounded-2xl border border-stone-200 bg-white px-5 py-3 text-right text-sm text-stone-600">
              <p>
                Showing <span className="font-semibold text-stone-900">{filteredTools.length}</span> tools
              </p>
              <p className="mt-0.5">
                Page {currentPage} of {totalPages}
              </p>
            </div>
          </div>

          <label className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-4 shadow-sm">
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

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">Categories</p>
              <p className="text-xs text-stone-500">Switch instantly without leaving the page</p>
            </div>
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
            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory(initialCategorySlug ?? "all");
                  setSelectedAccessType("all");
                  setPage(1);
                }}
                className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-600 transition hover:border-orange-200 hover:text-stone-900"
              >
                Clear all
              </button>
            </div>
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
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {paginatedTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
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
      className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition ${
        active
          ? "border-stone-900 bg-stone-900 text-white"
          : "border-stone-200 bg-white text-stone-600 hover:border-orange-200 hover:text-stone-900"
      }`}
    >
      {children}
    </button>
  );
}
