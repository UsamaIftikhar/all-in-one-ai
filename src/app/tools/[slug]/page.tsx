import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, CircleSlash, Sparkles } from "lucide-react";

import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import {
  Badge,
  Container,
  SectionHeading,
  Tag,
  ToolCard
} from "@/components/site-chrome";
import { getToolFaqs } from "@/lib/content";
import { allTools, getRelatedTools, getToolBySlug } from "@/lib/data";
import { buildFaqSchema, createMetadata } from "@/lib/seo";
import type { Tool } from "@/lib/types";
import { absoluteUrl } from "@/lib/utils";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return allTools.map((tool) => ({
    slug: tool.slug
  }));
}

export async function generateMetadata({ params }: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return {};
  }

  return createMetadata({
    title: `${tool.name} Review and Alternatives`,
    description: `${tool.name} is listed in our ${tool.categoryLabel.toLowerCase()} directory with features, use cases, pros, cons, alternatives, and an affiliate-ready CTA.`,
    path: `/tools/${tool.slug}`,
    keywords: [tool.name, tool.categoryLabel.toLowerCase(), `${tool.subcategory.toLowerCase()} AI tool`]
  });
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const relatedTools = getRelatedTools(tool);
  const faqs = getToolFaqs(tool.name, tool.categoryLabel, tool.subcategory);

  return (
    <Container className="space-y-10 py-16">
      <JsonLd data={buildSchemas(tool, relatedTools, faqs)} />

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
          <p className="text-sm font-medium text-stone-500">
            <Link href="/" className="transition hover:text-stone-900">
              Home
            </Link>{" "}
            /{" "}
            <Link href={`/${tool.categorySlug}`} className="transition hover:text-stone-900">
              {tool.categoryLabel}
            </Link>{" "}
            / <span>{tool.name}</span>
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {tool.featured ? <Badge tone="featured">Featured Tool</Badge> : null}
            {tool.trending ? <Badge tone="trending">Trending</Badge> : null}
            <Badge tone={tool.accessType}>
              {tool.accessType === "freemium" ? "Freemium" : tool.accessType === "free" ? "Free" : "Paid"}
            </Badge>
            <Badge>{tool.subcategory}</Badge>
          </div>

          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">{tool.name}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600">{tool.description}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={tool.link}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
            >
              Visit Tool
              <ArrowUpRight className="size-4" />
            </a>
            <Link
              href={`/${tool.categorySlug}`}
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-stone-950"
            >
              Explore {tool.categoryLabel}
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <SidebarNote
            title="How to compare this tool"
            description="Check output quality, speed, onboarding effort, and whether the product solves one real workflow better than its alternatives."
          />
          <SidebarNote
            title="Best buying signal"
            description={`If ${tool.name} saves meaningful time on a repeatable ${tool.subcategory.toLowerCase()} task, it is probably worth keeping on your shortlist.`}
          />
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <InfoCard
              icon={<Sparkles className="size-5 text-orange-500" />}
              title="Features"
              items={tool.features}
            />
            <InfoCard
              icon={<CheckCircle2 className="size-5 text-emerald-600" />}
              title="Use cases"
              items={tool.useCases}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <InfoCard icon={<CheckCircle2 className="size-5 text-emerald-600" />} title="Pros" items={tool.pros} />
            <InfoCard icon={<CircleSlash className="size-5 text-rose-500" />} title="Cons" items={tool.cons} />
          </div>

          <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
            <SectionHeading
              eyebrow="Alternatives"
              title={`Alternatives to ${tool.name}`}
              description={`Compare similar ${tool.categoryLabel.toLowerCase()} if you are still narrowing down the right product.`}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {relatedTools.map((relatedTool) => (
                <ToolCard key={relatedTool.slug} tool={relatedTool} />
              ))}
            </div>
          </section>

          <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
            <SectionHeading
              eyebrow="Editorial note"
              title={`Should you use ${tool.name}?`}
              description={`${tool.name} makes the most sense when ${tool.subcategory.toLowerCase()} is a repeatable workflow for your team. The best way to validate fit is to test it on one real task and compare the result against at least two alternatives in the same category.`}
            />
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                <p className="font-semibold text-stone-900">Best fit</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Teams that need faster {tool.subcategory.toLowerCase()} output with less repetitive manual work.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                <p className="font-semibold text-stone-900">Compare on</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Output quality, speed, pricing, integrations, and how easy it is to roll out in production.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
                <p className="font-semibold text-stone-900">Watch for</p>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  Template quality, usage limits, and whether the product actually saves time after setup.
                </p>
              </div>
            </div>
          </section>

          <FaqSection title={`${tool.name} FAQ`} items={faqs} />
        </div>

        <div className="space-y-4">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-stone-900">Quick summary</p>
            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-stone-500">Category</dt>
                <dd className="mt-1 font-semibold text-stone-900">{tool.categoryLabel}</dd>
              </div>
              <div>
                <dt className="text-stone-500">Primary focus</dt>
                <dd className="mt-1 font-semibold text-stone-900">{tool.subcategory}</dd>
              </div>
              <div>
                <dt className="text-stone-500">Source list</dt>
                <dd className="mt-1 font-semibold text-stone-900">{tool.sourceFile}</dd>
              </div>
            </dl>
          </div>
          <SidebarNote
            title="Next step"
            description="Visit the tool, then compare at least two alternatives from the same category before making a final decision."
          />
        </div>
      </section>
    </Container>
  );
}

function SidebarNote({ title, description }: Readonly<{ title: string; description: string }>) {
  return (
    <div className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-6 shadow-sm">
      <p className="text-sm font-semibold text-stone-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  items
}: Readonly<{
  icon: React.ReactNode;
  title: string;
  items: string[];
}>) {
  return (
    <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        {icon}
        <h2 className="text-xl font-semibold tracking-tight text-stone-950">{title}</h2>
      </div>
      <ul className="mt-5 space-y-3 text-sm leading-7 text-stone-600">
        {items.map((item) => (
          <li key={item} className="rounded-2xl bg-[#faf7f1] px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function buildSchemas(tool: Tool, relatedTools: Tool[], faqs: { question: string; answer: string }[]) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        {
          "@type": "ListItem",
          position: 2,
          name: tool.categoryLabel,
          item: absoluteUrl(`/${tool.categorySlug}`)
        },
        {
          "@type": "ListItem",
          position: 3,
          name: tool.name,
          item: absoluteUrl(`/tools/${tool.slug}`)
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: tool.name,
      description: tool.description,
      applicationCategory: tool.categoryLabel,
      operatingSystem: "Web",
      url: tool.link,
      offers: {
        "@type": "Offer",
        url: tool.link,
        price: "0",
        priceCurrency: "USD"
      },
      featureList: tool.features,
      keywords: tool.tags.join(", "),
      sameAs: [tool.link]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: `${tool.name} alternatives`,
      itemListElement: relatedTools.map((relatedTool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: relatedTool.name,
        url: absoluteUrl(`/tools/${relatedTool.slug}`)
      }))
    },
    buildFaqSchema(faqs)
  ];
}
