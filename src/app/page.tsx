import Link from "next/link";

import { DirectoryExplorer } from "@/components/directory-explorer";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import {
  CategoryGrid,
  Container,
  FeaturedStrip,
  Hero,
  SectionHeading,
  ToolCard
} from "@/components/site-chrome";
import { guideDefinitions, homeFaqs } from "@/lib/content";
import { allTools, categories, featuredTools, trendingTools } from "@/lib/data";
import { buildFaqSchema, createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Discover the Best AI Tools in 2026",
  description:
    "Browse a premium AI tools directory with category pages, featured tools, trending products, and SEO-friendly descriptions built to rank for best AI tools.",
  path: "/"
});

export default function HomePage() {
  return (
    <>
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
          }
          ,
          buildFaqSchema(homeFaqs)
        ]}
      />

      <Hero totalTools={allTools.length} />

      <Container className="space-y-16 py-16">
        <section id="featured">
          <SectionHeading
            eyebrow="Paid placement ready"
            title="Featured and editor's choice tools"
            description="Prime above-the-fold positions for standout products, newsletter sponsors, and future featured placements."
          />
          <FeaturedStrip tools={featuredTools} />
        </section>

        <section>
          <SectionHeading
            eyebrow="Categories"
            title="Browse tools by category"
            description="Clean, keyword-rich category pages help users compare AI tools faster and create a stronger internal linking structure for SEO."
          />
          <CategoryGrid items={categories.slice(0, 8)} />
        </section>

        <section>
          <SectionHeading
            eyebrow="Trending now"
            title="Trending AI tools"
            description="Popular tools with strong search demand and clear visitor intent. Useful for homepage freshness and affiliate placements."
            action={
              <Link
                href="/submit"
                className="inline-flex items-center rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
              >
                Submit a tool
              </Link>
            }
          />
          <div className="grid gap-4 lg:grid-cols-4">
            <div className="space-y-4 lg:col-span-3">
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {trendingTools.slice(0, 6).map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <InfoPanel
                title="How to use this directory"
                description="Start with a category, then narrow the list using pricing, tags, and search terms that match your real workflow."
              />
              <InfoPanel
                title="Good launch focus"
                description="Prioritize your highest-intent pages first: best AI tools, free AI tools, core categories, and your strongest tool reviews."
              />
            </div>
          </div>
        </section>

        <section>
          <SectionHeading
            eyebrow="Editorial landing pages"
            title="Guides built for high-intent SEO queries"
            description="These pages target the keyword patterns that often rank better than raw directory lists alone, while still passing users deeper into category and tool pages."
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

        <DirectoryExplorer
          tools={allTools}
          categories={categories}
          title="Search and filter the full AI tools directory"
          description="Use search, category filters, and tags to discover the best AI tools for writing, image generation, video creation, coding, SEO, and more."
        />

        <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
          <SectionHeading
            eyebrow="Trust and monetization"
            title="Turn the directory into a real startup asset"
            description="The site now supports ads, affiliate buttons, submission flows, editorial pages, legal pages, and stronger trust signals that help both visitors and search engines."
          />
          <div className="flex flex-wrap gap-3">
            <Link
              href="/submit"
              className="inline-flex items-center rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
            >
              Open submit page
            </Link>
            <Link
              href="/ai-text-tools"
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
            >
              View category example
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
            >
              Read about page
            </Link>
          </div>
        </section>

        <FaqSection title="AI tools directory FAQ" items={homeFaqs} />
      </Container>
    </>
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
