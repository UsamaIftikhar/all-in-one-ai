import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, CircleSlash, Sparkles } from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { Badge, Container, SectionHeading, Tag, ToolCard } from "@/components/site-chrome";
import { getToolFaqs } from "@/lib/content";
import { allTools, getRelatedTools, getToolBySlug } from "@/lib/data";
import { buildFaqSchema, buildOfferSchema, createMetadata } from "@/lib/seo";
import type { Tool } from "@/lib/types";
import { absoluteUrl, getCanonicalUrl } from "@/lib/utils";

type ToolPageProps = {
  params: Promise<{ slug: string }>;
};

const DUPLICATE_TOOL_SLUGS: Record<string, string> = {
  "eleven-labs": "elevenlabs",
  "jasper-ai": "jasper",
  "runway-ml": "runwayml",
  wellsaid: "wellsaid-labs"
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

  const preferredSlug = DUPLICATE_TOOL_SLUGS[tool.slug];
  const canonicalPath = preferredSlug ? `/tools/${preferredSlug}` : `/tools/${tool.slug}`;

  const baseMetadata = createMetadata({
    title: `${tool.name} Review and Alternatives`,
    description: `${tool.name} is listed in our ${tool.categoryLabel.toLowerCase()} directory with features, use cases, pros, cons, alternatives, and an affiliate-ready CTA.`,
    path: canonicalPath,
    keywords: [tool.name, tool.categoryLabel.toLowerCase(), `${tool.subcategory.toLowerCase()} AI tool`],
    ogType: "article"
  });

  if (preferredSlug) {
    return {
      ...baseMetadata,
      alternates: {
        canonical: getCanonicalUrl(canonicalPath)
      },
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

  return baseMetadata;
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
    <Container className="space-y-10 py-16 lg:py-20">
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

          <div className="mt-8 rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <SummaryItem label="Category" value={tool.categoryLabel} />
              <SummaryItem label="Primary focus" value={tool.subcategory} />
              <SummaryItem label="Access" value={tool.accessType === "freemium" ? "Freemium" : tool.accessType === "free" ? "Free" : "Paid"} />
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>

        <aside className="space-y-4">
          <SidebarNote
            title="Quick overview"
            description={`Review ${tool.name}'s category, pricing, features, and alternatives before opening the external product page.`}
          />
          <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold text-stone-900">Page details</p>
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
            title="Comparison tip"
            description="The strongest shortlists usually come from testing one real task against two or three tools in the same category."
          />
        </aside>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <InfoCard icon={<Sparkles className="size-5 text-orange-500" />} title="Features" items={tool.features} />
        <InfoCard icon={<CheckCircle2 className="size-5 text-emerald-600" />} title="Use cases" items={tool.useCases} />
        <InfoCard icon={<CheckCircle2 className="size-5 text-emerald-600" />} title="Pros" items={tool.pros} />
        <InfoCard icon={<CircleSlash className="size-5 text-rose-500" />} title="Cons" items={tool.cons} />
      </section>

      <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
        <SectionHeading
          eyebrow="Tool overview"
          title={`Why teams explore ${tool.name}`}
          description={`${tool.name} fits teams that want a cleaner workflow around ${tool.subcategory.toLowerCase()} and need a faster way to evaluate whether the product deserves a place in their stack.`}
        />
        <div className="grid gap-4 md:grid-cols-3">
          <EditorialCard
            title="Best fit"
            description={`Teams that need faster ${tool.subcategory.toLowerCase()} output with less repetitive manual work.`}
          />
          <EditorialCard
            title="Compare on"
            description="Output quality, speed, pricing, integrations, and how quickly the tool becomes useful in practice."
          />
          <EditorialCard
            title="Watch for"
            description="Usage limits, onboarding effort, and whether the product truly saves time once setup is done."
          />
        </div>
      </section>

      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
        <SectionHeading
          eyebrow="Related tools"
          title={`Alternatives to ${tool.name}`}
          description={`Compare similar ${tool.categoryLabel.toLowerCase()} if you are still narrowing down the right product.`}
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {relatedTools.map((relatedTool) => (
            <ToolCard key={relatedTool.slug} tool={relatedTool} />
          ))}
        </div>
      </section>

      <FaqSection title={`${tool.name} FAQ`} items={faqs} />
    </Container>
  );
}

function SummaryItem({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div>
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-1 text-base font-semibold text-stone-900">{value}</p>
    </div>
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

function EditorialCard({ title, description }: Readonly<{ title: string; description: string }>) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
      <p className="font-semibold text-stone-900">{title}</p>
      <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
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
      offers: buildOfferSchema(tool.accessType, tool.link), // ← fixed: uses real accessType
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