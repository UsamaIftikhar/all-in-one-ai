import Link from "next/link";
import { ArrowRight, BadgeCheck, Flame, Menu, Search, Sparkles, Star } from "lucide-react";

import { GlobalSearchForm } from "@/components/global-search-form";
import type { CategorySummary, Tool } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children
}: Readonly<{
  className?: string;
  children: React.ReactNode;
}>) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[rgba(250,247,241,0.88)] backdrop-blur">
      <Container className="flex h-18 items-center justify-between gap-4">
      
  <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-tight text-stone-900">
          <div className="flex size-10 items-center justify-center rounded-2xl border border-stone-300 bg-white shadow-[0_8px_24px_rgba(28,25,23,0.06)]">
            <Sparkles className="size-4 text-orange-500" />
          </div>
          <div>
            <span className="block text-base">All in One AI</span>
            <span className="block text-xs font-medium text-stone-500">Premium AI tools discovery</span>
          </div>
        </Link>
        <nav className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium text-stone-600 md:flex">
          <Link href="/" className="transition hover:text-stone-950">
            Home
          </Link>
          <Link href="/tools" className="transition hover:text-stone-950">
            Explore
          </Link>
          <Link href="/about" className="transition hover:text-stone-950">
            About
          </Link>
          <Link href="/contact" className="transition hover:text-stone-950">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/submit"
            className="hidden rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-stone-950 sm:inline-flex"
          >
            Submit Tool
          </Link>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 md:hidden"
            aria-label="Open navigation"
          >
            <Menu className="size-4" />
          </button>
        </div>
      </Container>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-[#f5f0e6]">
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="max-w-xl">
            <p className="text-lg font-semibold tracking-tight text-stone-900">All in One AI</p>
            <p className="mt-3 text-sm leading-7 text-stone-600">
              Discover the best AI tools with searchable listings, category pages, and clean tool detail pages built
              for fast comparison.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/tools"
                className="inline-flex items-center rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
              >
                Explore Tools
              </Link>
              <Link
                href="/submit"
                className="inline-flex items-center rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
              >
                Submit Tool
              </Link>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <FooterLinkGroup
              title="Directory"
              links={[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
                { href: "/submit", label: "Submit Tool" }
              ]}
            />
            <FooterLinkGroup
              title="Browse"
              links={[
                { href: "/tools", label: "All Tools" },
                { href: "/best-ai-tools", label: "Best AI Tools" },
                { href: "/ai-text-tools", label: "AI Text Tools" },
                { href: "/ai-image-tools", label: "AI Image Tools" }
              ]}
            />
            <FooterLinkGroup
              title="Legal"
              links={[
                { href: "/privacy", label: "Privacy" },
                { href: "/terms", label: "Terms" }
              ]}
            />
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-stone-200 pt-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Built for cleaner AI tool discovery in 2026.</p>
          <p>Search, compare, and open the right tool faster.</p>
        </div>
      </Container>
    </footer>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-[#f8f3ea]">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/60 to-transparent" aria-hidden="true" />
      <Container className="relative grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700 shadow-sm">
            <BadgeCheck className="size-4" />
            AI Tools Directory
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
            Discover the Best AI Tools
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
            Find, compare, and explore AI tools across writing, image generation, coding, marketing, video, audio,
            and more in one clean directory built for real discovery.
          </p>
          <GlobalSearchForm className="mt-8" />
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#directory"
              className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              Explore Tools
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/submit"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:-translate-y-0.5 hover:border-orange-300"
            >
              Submit Your Tool
            </Link>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_24px_80px_rgba(28,25,23,0.08)]">
            <div className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-5">
              <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-4 shadow-sm">
                <Search className="size-5 text-stone-400" />
                <div>
                  <p className="text-sm font-semibold text-stone-900">Search the directory</p>
                  <p className="text-sm text-stone-500">Find AI writing, image, SEO, video, and coding tools fast.</p>
                </div>
              </div>
              <div className="mt-5 grid gap-3">
                {["Best AI tools", "Free AI tools", "AI text tools", "AI marketing tools"].map((term) => (
                  <div
                    key={term}
                    className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3 text-sm text-stone-600 transition hover:-translate-y-0.5 hover:border-orange-200 hover:shadow-sm"
                  >
                    <span>{term}</span>
                    <ArrowRight className="size-4 text-stone-400" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action
}: Readonly<{
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}>) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">{eyebrow}</p>
        ) : null}
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-stone-950">{title}</h2>
        <p className="mt-3 text-base leading-7 text-stone-600">{description}</p>
      </div>
      {action}
    </div>
  );
}

export function FeaturedStrip({ tools }: Readonly<{ tools: Tool[] }>) {
  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {tools.map((tool, index) => (
        <article
          key={tool.slug}
          className={cn(
            "group flex h-full flex-col rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_12px_36px_rgba(28,25,23,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(28,25,23,0.10)]",
            index === 0 ? "lg:col-span-7" : "lg:col-span-5"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f8f3ea] px-3 py-1 text-xs font-semibold text-stone-700">
                <Star className="size-3.5 text-orange-500" />
                Editor&apos;s Choice
              </span>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight text-stone-950">{tool.name}</h3>
            </div>
            <ToolMonogram name={tool.name} />
          </div>
          <p className="mt-4 line-clamp-3 text-sm leading-7 text-stone-600">{tool.description}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {tool.tags.slice(0, 3).map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-6">
            <Link
              href={`/tools/${tool.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              View details
            </Link>
            <a
              href={tool.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
            >
              Try Now
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CategoryGrid({ items }: Readonly<{ items: CategorySummary[] }>) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {items.map((category) => (
        <Link
          key={category.slug}
          href={`/${category.slug}`}
          className="group flex h-full flex-col rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_48px_rgba(28,25,23,0.08)]"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="inline-flex rounded-full border border-stone-200 bg-[#faf7f1] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600">
              Category
            </span>
            <div className="rounded-2xl bg-[#f8f3ea] px-3 py-2 text-sm font-semibold text-stone-700">
              {category.count}
            </div>
          </div>
          <div className="mt-6">
            <p className="text-lg font-semibold tracking-tight text-stone-950">{category.label}</p>
            <p className="mt-2 text-sm leading-6 text-stone-600">{category.description}</p>
          </div>
          <div className="mt-auto pt-6 text-sm font-semibold text-orange-700">Explore category</div>
        </Link>
      ))}
    </div>
  );
}

export function ToolCard({ tool, priority }: Readonly<{ tool: Tool; priority?: boolean }>) {
  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_48px_rgba(28,25,23,0.08)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {tool.featured ? <Badge tone="featured">Featured</Badge> : null}
            {tool.trending ? <Badge tone="trending">Trending</Badge> : null}
            <Badge tone={tool.accessType}>{tool.accessType === "freemium" ? "Freemium" : tool.accessType === "free" ? "Free" : "Paid"}</Badge>
            <Badge>{tool.subcategory}</Badge>
          </div>
          <h3 className="mt-4 text-xl font-semibold tracking-tight text-stone-950">
            <Link href={`/tools/${tool.slug}`} className="transition hover:text-orange-700">
              {tool.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-stone-500">{tool.categoryLabel}</p>
        </div>
        <ToolMonogram name={tool.name} priority={priority} />
      </div>

      <p className="mt-4 line-clamp-4 text-sm leading-7 text-stone-600">{tool.description}</p>

      <div className="mt-4 rounded-[1.25rem] border border-stone-200 bg-[#faf7f1] px-4 py-3 text-sm text-stone-600">
        Built for <span className="font-semibold text-stone-900">{tool.subcategory}</span> workflows in{" "}
        {tool.categoryLabel}.
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {tool.tags.slice(0, 4).map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <div className="mt-auto flex items-center gap-3 pt-6">
        <Link
          href={`/tools/${tool.slug}`}
          className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
        >
          View details
        </Link>
        <a
          href={tool.link}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-stone-800"
        >
          Visit Tool
        </a>
      </div>
    </article>
  );
}

function ToolMonogram({ name, priority }: Readonly<{ name: string; priority?: boolean }>) {
  return (
    <div
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-2xl border border-stone-200 bg-[#faf7f1] text-sm font-semibold text-stone-700 shadow-sm",
        priority ? "ring-2 ring-orange-100" : ""
      )}
      aria-hidden="true"
    >
      {name
        .split(" ")
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")}
    </div>
  );
}

export function Tag({
  children,
  className
}: Readonly<{
  children: React.ReactNode;
  className?: string;
}>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-stone-200 bg-[#faf7f1] px-3 py-1 text-xs font-medium text-stone-600",
        className
      )}
    >
      {children}
    </span>
  );
}

export function Badge({
  children,
  tone = "default"
}: Readonly<{
  children: React.ReactNode;
  tone?: "default" | "featured" | "trending" | "free" | "freemium" | "paid";
}>) {
  const tones = {
    default: "border-stone-200 bg-[#faf7f1] text-stone-600",
    featured: "border-orange-200 bg-orange-50 text-orange-700",
    trending: "border-emerald-200 bg-emerald-50 text-emerald-700",
    free: "border-emerald-200 bg-emerald-50 text-emerald-700",
    freemium: "border-amber-200 bg-amber-50 text-amber-700",
    paid: "border-stone-200 bg-stone-100 text-stone-700"
  };

  const icon =
    tone === "featured"
      ? <Star className="size-3" />
      : tone === "trending"
        ? <Flame className="size-3" />
        : null;

  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold", tones[tone])}>
      {icon}
      {children}
    </span>
  );
}

export function EmptyState({
  title,
  description
}: Readonly<{
  title: string;
  description: string;
}>) {
  return (
    <div className="rounded-[2rem] border border-stone-200 bg-white p-10 text-center shadow-sm">
      <p className="text-lg font-semibold tracking-tight text-stone-950">{title}</p>
      <p className="mt-3 text-sm leading-6 text-stone-600">{description}</p>
    </div>
  );
}

export function Pagination({
  page,
  totalPages,
  onPageChange
}: Readonly<{
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}>) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-[1.5rem] border border-stone-200 bg-white px-4 py-3 shadow-sm">
      <p className="text-sm text-stone-500">
        Page {page} of {totalPages}
      </p>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export function SkeletonCard() {
  return (
    <div className="h-[286px] animate-pulse rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm">
      <div className="h-4 w-28 rounded-full bg-stone-200" />
      <div className="mt-4 h-6 w-36 rounded-full bg-stone-200" />
      <div className="mt-3 h-4 w-24 rounded-full bg-stone-100" />
      <div className="mt-6 space-y-3">
        <div className="h-3 rounded-full bg-stone-100" />
        <div className="h-3 rounded-full bg-stone-100" />
        <div className="h-3 w-4/5 rounded-full bg-stone-100" />
      </div>
      <div className="mt-8 flex gap-2">
        <div className="h-9 w-24 rounded-full bg-stone-100" />
        <div className="h-9 w-24 rounded-full bg-stone-200" />
      </div>
    </div>
  );
}

function FooterLinkGroup({
  title,
  links
}: Readonly<{
  title: string;
  links: { href: string; label: string }[];
}>) {
  return (
    <div>
      <p className="text-sm font-semibold text-stone-900">{title}</p>
      <div className="mt-4 grid gap-3 text-sm text-stone-600">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="transition hover:text-stone-950">
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
