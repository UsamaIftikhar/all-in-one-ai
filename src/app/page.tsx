import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { FeedbackForm } from "@/components/feedback-form";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import {
  CategoryGrid,
  Container,
  Hero,
  SectionHeading,
  ToolCard
} from "@/components/site-chrome";
import { guideDefinitions, homeFaqs } from "@/lib/content";
import { categories, featuredTools, trendingTools } from "@/lib/data";
import { buildFaqSchema, createMetadata } from "@/lib/seo";
import { absoluteUrl, getSiteUrl } from "@/lib/utils";

const baseHomeMetadata = createMetadata({
  title: "Discover the Best AI Tools in 2026",
  description:
    "Browse a premium AI tools directory with category pages, featured tools, trending products, and SEO-friendly descriptions built to rank for best AI tools.",
  path: "/"
});

export const metadata = {
  ...baseHomeMetadata,
  alternates: {
    ...baseHomeMetadata.alternates,
    canonical: undefined
  }
};

export default function HomePage() {
  return (
    <>
      <link rel="canonical" href={`${getSiteUrl()}/`} />
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "All in One AI",
            description: "A searchable AI tools directory with categories, featured tools, and tool detail pages.",
            url: absoluteUrl("/"),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: featuredTools.map((tool, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: absoluteUrl(`/tools/${tool.slug}`),
                name: tool.name
              }))
            }
          },
          buildFaqSchema(homeFaqs)
        ]}
      />

      <Hero />

      <Container className="space-y-20 py-16 lg:py-20">
        <section>
          <SectionHeading
            eyebrow="Categories"
            title="Browse categories built for fast discovery"
            description="Jump into focused groups of AI tools and open category pages that keep comparison easy and navigation clean."
            action={
              <Link
                href="/tools"
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
              >
                View all tools
                <ArrowRight className="size-4" />
              </Link>
            }
          />
          <CategoryGrid items={categories.slice(0, 8)} />
        </section>

        <section>
          <SectionHeading
            eyebrow="Popular tools"
            title="Explore more tools from the directory"
            description="These cards surface popular listings in a responsive grid while keeping the same tool detail and external link behavior."
            action={
              <Link
                href="/tools"
                className="inline-flex items-center rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
              >
                Open full directory
              </Link>
            }
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {trendingTools.slice(0, 6).map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>

        <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
          <SectionHeading
            eyebrow="How it works"
            title="A better path from browsing to choosing"
            description="The homepage now guides visitors through discovery in a more structured order: learn what the site does, browse categories, review standout tools, then search the full directory."
          />
          <div className="grid gap-4 md:grid-cols-3">
            <ProcessCard
              step="01"
              title="Browse categories"
              description="Open a focused category to reduce noise and start with the right tool type."
            />
            <ProcessCard
              step="02"
              title="Compare tools"
              description="Use cards, descriptions, pricing, and tags to build a shortlist quickly."
            />
            <ProcessCard
              step="03"
              title="Open detail pages"
              description="Review the full tool page, then click through to visit the product itself."
            />
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Guides"
            title="Explore editorial pages and supporting content"
            description="Guide pages give users another way to navigate the directory through broader discovery topics and high-intent browsing paths."
          />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {guideDefinitions.map((guide) => (
              <Link
                key={guide.slug}
                href={`/${guide.slug}`}
                className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-[0_18px_48px_rgba(28,25,23,0.08)]"
              >
                <p className="text-lg font-semibold tracking-tight text-stone-950">{guide.title}</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">{guide.description}</p>
                <p className="mt-4 text-sm font-semibold text-orange-700">Open guide</p>
              </Link>
            ))}
          </div>
        </section>

        <section className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
            <SectionHeading
              eyebrow="Feedback"
              title="Help us improve the directory experience"
              description="Share quick feedback about the layout, discovery flow, or the kinds of AI tools you want to see featured."
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <InfoPanel
                title="Simple and direct"
                description="The form keeps the feedback step lightweight so visitors can respond quickly."
              />
              <InfoPanel
                title="Useful signals"
                description="Feedback helps improve category coverage, homepage structure, and the clarity of tool pages."
              />
            </div>
          </div>
          <FeedbackForm />
        </section>

        <FaqSection title="AI tools directory FAQ" items={homeFaqs} />
      </Container>
    </>
  );
}

function ProcessCard({
  step,
  title,
  description
}: Readonly<{
  step: string;
  title: string;
  description: string;
}>) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-orange-700">{step}</p>
      <p className="mt-3 text-lg font-semibold tracking-tight text-stone-950">{title}</p>
      <p className="mt-2 text-sm leading-7 text-stone-600">{description}</p>
    </div>
  );
}

function InfoPanel({ title, description }: Readonly<{ title: string; description: string }>) {
  return (
    <div className="rounded-[1.75rem] border border-stone-200 bg-white p-5 shadow-sm">
      <p className="font-semibold text-stone-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
    </div>
  );
}
