import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { DirectoryExplorer } from "@/components/directory-explorer";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading } from "@/components/site-chrome";
import { getCategoryFaqs } from "@/lib/content";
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

  return createMetadata({
    title: `${category.label} Directory`,
    description: `Compare ${category.label.toLowerCase()} with unique descriptions, tags, and high-intent listings designed to rank for ${category.seoLabel}.`,
    path: `/${category.slug}`,
    keywords: [category.seoLabel, `${category.name.toLowerCase()} AI tools`, "free AI tools"]
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categorySlug } = await params;
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategorySlug(categorySlug);
  const faqs = getCategoryFaqs(category.label);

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

      <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <p className="text-sm font-medium text-stone-500">
          <Link href="/" className="transition hover:text-stone-900">
            Home
          </Link>{" "}
          / <span>{category.label}</span>
        </p>
        <SectionHeading
          eyebrow="SEO category page"
          title={`Best ${category.label} in 2026`}
          description={`${category.description} Browse unique tool descriptions, compare alternatives, and click through using affiliate-ready CTAs.`}
        />
      </div>

      <DirectoryExplorer
        tools={tools}
        categories={categories}
        initialCategorySlug={category.slug}
        title={`Explore ${category.label}`}
        description={`Search, tag-filter, and paginate through ${tools.length} listings in the ${category.label.toLowerCase()} category.`}
      />

      <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
        <SectionHeading
          eyebrow="Editorial context"
          title={`How to evaluate ${category.label.toLowerCase()}`}
          description={`The best ${category.label.toLowerCase()} do more than look impressive in a list. Compare them on workflow fit, pricing, ease of use, support, and whether they save time on an actual repeatable task.`}
        />
        <div className="grid gap-4 md:grid-cols-3">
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
        </div>
      </section>

      <FaqSection title={`${category.label} FAQ`} items={faqs} />
    </Container>
  );
}
