import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { DirectoryExplorer } from "@/components/directory-explorer";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { RichParagraph } from "@/components/rich-text";
import { Container, SectionHeading } from "@/components/site-chrome";
import { getCategoryContent, getCategoryFaqs } from "@/lib/content";
import { categories, getCategoryBySlug, getToolsByCategorySlug } from "@/lib/data";
import { buildFaqSchema, createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

type CategoryPageProps = {
  params: Promise<{ categorySlug: string }>;
};

export async function generateStaticParams() {
  return categories.map((category) => ({
    categorySlug: category.slug
  }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return {};
  }

  const CATEGORY_DESCRIPTIONS: Record<string, string> = {
    "ai-text-tools":
      "Compare the best AI text tools in 2026 — writing assistants, chatbots, summarizers, and editors reviewed with pricing, use cases, and alternatives.",
    "ai-image-tools":
      "Discover the best AI image tools in 2026 — generators, editors, and enhancers compared with pricing, features, and top alternatives.",
    "ai-code-tools":
      "Explore the best AI coding tools in 2026 — autocomplete, code review, debugging assistants, and test generators compared side by side.",
    "ai-audio-tools":
      "Find the best AI audio tools in 2026 — voice cloning, text-to-speech, music generation, and transcription tools reviewed and compared.",
    "ai-video-tools":
      "Browse the best AI video tools in 2026 — text-to-video generators, video editors, and avatar tools compared with pricing and features.",
    "ai-marketing-tools":
      "Compare the best AI marketing tools in 2026 — content, SEO, email, ads, and analytics platforms reviewed with real pricing and use cases.",
    "ai-phone-call-tools":
      "Evaluate the best AI phone call tools in 2026 — voice agents, call routing, outbound dialers, and IVR platforms compared by pricing and features.",
    "other-ai-tools":
      "Discover niche AI tools in 2026 — productivity, research, automation, and emerging AI products compared outside major categories.",
    "editors-choice-ai-tools":
      "Browse editor-selected AI tools in 2026 — handpicked products with strong brand recognition, proven workflows, and outstanding user experience."
  };

  const description =
    CATEGORY_DESCRIPTIONS[category.slug] ??
    `Compare the best ${category.label.toLowerCase()} in 2026 with pricing, features, use cases, and top alternatives. ${category.count} tools reviewed.`;

  return createMetadata({
    title: `Best ${category.label} in 2026 — Compare Top Tools`,
    description,
    path: `/${category.slug}`,
    keywords: [category.seoLabel, `best ${category.name.toLowerCase()} AI tools 2026`, `${category.name.toLowerCase()} AI tools`, "free AI tools", `compare ${category.seoLabel}`]
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategorySlug(categorySlug);
  const faqs = getCategoryFaqs(category.label, categorySlug);
  const content = getCategoryContent(categorySlug);

  return (
    <Container className="space-y-10 py-16">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: category.label, item: absoluteUrl(`/${category.slug}`) }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: category.label,
            description: category.description,
            url: absoluteUrl(`/${category.slug}`),
            mainEntity: {
              "@type": "ItemList",
              itemListElement: tools.slice(0, 20).map((tool, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: tool.name,
                url: absoluteUrl(`/tools/${tool.slug}`)
              }))
            }
          },
          buildFaqSchema(faqs)
        ]}
      />

      {/* Header + intro */}
      <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <p className="text-sm font-medium text-stone-500">
          <Link href="/" className="transition hover:text-stone-900">
            Home
          </Link>{" "}
          / <span>{category.label}</span>
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          Best {category.label} in 2026
        </h1>
        {content ? (
          <RichParagraph text={content.intro} className="mt-4 max-w-3xl text-lg leading-8 text-stone-600" />
        ) : (
          <p className="mt-4 max-w-3xl text-lg leading-8 text-stone-600">
            {category.description} Browse unique tool descriptions, compare alternatives, and click through using affiliate-ready CTAs.
          </p>
        )}
        <div className="mt-6 flex flex-wrap gap-2 text-sm text-stone-500">
          <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1">{tools.length} tools listed</span>
          <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1">Updated 2026</span>
        </div>
      </div>

      {/* Tool explorer */}
      <DirectoryExplorer
        tools={tools}
        categories={categories}
        initialCategorySlug={category.slug}
        title={`Explore ${category.label}`}
        description={`Search, tag-filter, and paginate through ${tools.length} listings in the ${category.label.toLowerCase()} category.`}
      />

      {/* How we evaluate */}
      <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
        <SectionHeading
          eyebrow="How we evaluate"
          title={`How to evaluate ${category.label}`}
          description={`The best ${category.label.toLowerCase()} do more than look impressive in a list. Here is what to compare before choosing.`}
        />
        <div className="grid gap-4 md:grid-cols-3">
          {content
            ? content.evaluationCriteria.slice(0, 3).map((criterion) => (
                <div key={criterion.label} className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                  <p className="font-semibold text-stone-900">{criterion.label}</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{criterion.description}</p>
                </div>
              ))
            : (
              <>
                <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                  <p className="font-semibold text-stone-900">Start with a real use case</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    Pick one job to be done, then compare how quickly each product handles that task.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                  <p className="font-semibold text-stone-900">Check switching costs</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    Look at setup effort, exports, integrations, and whether the team can adopt the product easily.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                  <p className="font-semibold text-stone-900">Compare free vs paid value</p>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    Many tools are useful in free mode, but premium tiers often unlock the real production value.
                  </p>
                </div>
              </>
            )}
        </div>
        {content && content.evaluationCriteria.length > 3 ? (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {content.evaluationCriteria.slice(3).map((criterion) => (
              <div key={criterion.label} className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                <p className="font-semibold text-stone-900">{criterion.label}</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">{criterion.description}</p>
              </div>
            ))}
          </div>
        ) : null}
      </section>

      <FaqSection title={`${category.label} FAQ`} items={faqs} />
    </Container>
  );
}
