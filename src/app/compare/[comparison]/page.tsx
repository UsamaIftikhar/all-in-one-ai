import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, CircleSlash, ArrowUpRight } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/site-chrome";
import { getToolBySlug } from "@/lib/data";
import { buildFaqSchema, createMetadata } from "@/lib/seo";
import type { Tool } from "@/lib/types";
import { absoluteUrl, getCanonicalUrl } from "@/lib/utils";

type ComparisonPageProps = {
  params: Promise<{ comparison: string }>;
};

const STATIC_COMPARISONS = [
  "chatgpt-vs-claude-3",
  "chatgpt-vs-gemini",
  "claude-3-vs-gemini",
  "midjourney-vs-stable-diffusion",
  "github-copilot-vs-tabnine",
  "jasper-vs-copyai",
  "elevenlabs-vs-murf-ai",
  "perplexity-ai-vs-chatgpt",
  "notion-ai-vs-mem",
  "runwayml-vs-synthesia"
] as const;

function parseSlugs(comparison: string): [string, string] | null {
  const idx = comparison.indexOf("-vs-");
  if (idx === -1) return null;
  return [comparison.slice(0, idx), comparison.slice(idx + 4)];
}

export async function generateStaticParams() {
  return STATIC_COMPARISONS.map((comparison) => ({ comparison }));
}

export async function generateMetadata({ params }: ComparisonPageProps): Promise<Metadata> {
  const { comparison } = await params;
  const slugs = parseSlugs(comparison);
  if (!slugs) return {};

  const [slugA, slugB] = slugs;
  const toolA = getToolBySlug(slugA);
  const toolB = getToolBySlug(slugB);
  if (!toolA || !toolB) return {};

  const nameA = toolA.name;
  const nameB = toolB.name;

  return createMetadata({
    title: `${nameA} vs ${nameB} (2026) — Full Comparison`,
    description: `${nameA} vs ${nameB}: compare pricing, features, use cases, and which is better in 2026. An honest side-by-side breakdown for ${toolA.subcategory.toLowerCase()} workflows.`,
    path: `/compare/${comparison}`,
    keywords: [`${nameA} vs ${nameB}`, `${nameA} alternative`, `${nameB} alternative`, `best ${toolA.categoryLabel.toLowerCase()} 2026`],
    ogType: "article"
  });
}

export default async function ComparisonPage({ params }: ComparisonPageProps) {
  const { comparison } = await params;
  const slugs = parseSlugs(comparison);

  if (!slugs) notFound();

  const [slugA, slugB] = slugs;
  const toolA = getToolBySlug(slugA);
  const toolB = getToolBySlug(slugB);

  if (!toolA || !toolB) notFound();

  const canonicalUrl = getCanonicalUrl(`/compare/${comparison}`);

  const comparisonFaqs = buildComparisonFaqs(toolA, toolB);

  return (
    <Container className="space-y-10 py-16 lg:py-20">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Compare", item: absoluteUrl("/compare") },
              { "@type": "ListItem", position: 3, name: `${toolA.name} vs ${toolB.name}`, item: canonicalUrl }
            ]
          },
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: `${toolA.name} vs ${toolB.name} (2026) — Full Comparison`,
            description: `An honest side-by-side comparison of ${toolA.name} and ${toolB.name} covering pricing, features, use cases, and a clear recommendation.`,
            url: canonicalUrl,
            dateModified: new Date().toISOString().split("T")[0]
          },
          buildFaqSchema(comparisonFaqs)
        ]}
      />

      {/* Breadcrumb + Hero */}
      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <p className="text-sm font-medium text-stone-500">
          <Link href="/" className="transition hover:text-stone-900">Home</Link>
          {" / "}
          <span>Compare</span>
          {" / "}
          <span>{toolA.name} vs {toolB.name}</span>
        </p>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
          {toolA.name} vs {toolB.name} — Which is Better in 2026?
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600">
          {toolA.name} and {toolB.name} are both leading tools in the{" "}
          {toolA.categorySlug === toolB.categorySlug
            ? toolA.categoryLabel.toLowerCase()
            : `${toolA.categoryLabel.toLowerCase()} and ${toolB.categoryLabel.toLowerCase()}`}{" "}
          space. This comparison breaks down their pricing, key features, ideal use cases, and limitations so you can
          choose the right one for your workflow.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={toolA.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
          >
            Visit {toolA.name}
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href={toolB.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-stone-950"
          >
            Visit {toolB.name}
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      {/* Quick comparison table */}
      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
          {toolA.name} vs {toolB.name} — At a Glance
        </h2>
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-stone-200">
                <th className="py-3 pr-6 text-left font-semibold text-stone-500">Feature</th>
                <th className="py-3 pr-6 text-left font-semibold text-stone-900">{toolA.name}</th>
                <th className="py-3 text-left font-semibold text-stone-900">{toolB.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              <CompareRow label="Category" a={toolA.categoryLabel} b={toolB.categoryLabel} />
              <CompareRow label="Primary focus" a={toolA.subcategory} b={toolB.subcategory} />
              <CompareRow
                label="Pricing"
                a={toolA.pricingDetail?.startingPrice ?? (toolA.accessType === "free" ? "Free" : toolA.accessType === "freemium" ? "Freemium" : "Paid")}
                b={toolB.pricingDetail?.startingPrice ?? (toolB.accessType === "free" ? "Free" : toolB.accessType === "freemium" ? "Freemium" : "Paid")}
              />
              <CompareRow
                label="Free tier"
                a={toolA.pricingDetail ? (toolA.pricingDetail.free ? "Yes" : "No") : toolA.accessType !== "paid" ? "Yes" : "No"}
                b={toolB.pricingDetail ? (toolB.pricingDetail.free ? "Yes" : "No") : toolB.accessType !== "paid" ? "Yes" : "No"}
              />
              <CompareRow
                label="Best for"
                a={toolA.bestFor ?? `${toolA.subcategory.toLowerCase()} users`}
                b={toolB.bestFor ?? `${toolB.subcategory.toLowerCase()} users`}
              />
            </tbody>
          </table>
        </div>
      </section>

      {/* Pros and Cons side by side */}
      <section className="grid gap-6 lg:grid-cols-2">
        <ProsConsCard tool={toolA} />
        <ProsConsCard tool={toolB} />
      </section>

      {/* Use cases side by side */}
      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold tracking-tight text-stone-950">Use Cases</h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <UseCasesPanel tool={toolA} />
          <UseCasesPanel tool={toolB} />
        </div>
      </section>

      {/* Recommendation */}
      <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
        <h2 className="text-2xl font-semibold tracking-tight text-stone-950">
          Which should you choose?
        </h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <RecommendationCard
            toolName={toolA.name}
            bestFor={toolA.bestFor ?? `teams focused on ${toolA.subcategory.toLowerCase()}`}
            pros={toolA.pros.slice(0, 2)}
            link={`/tools/${toolA.slug}`}
          />
          <RecommendationCard
            toolName={toolB.name}
            bestFor={toolB.bestFor ?? `teams focused on ${toolB.subcategory.toLowerCase()}`}
            pros={toolB.pros.slice(0, 2)}
            link={`/tools/${toolB.slug}`}
          />
        </div>
        <p className="mt-6 text-sm leading-7 text-stone-600">
          Both {toolA.name} and {toolB.name} are strong options. The right choice depends on your specific
          workflow, team size, and budget. Read the full detail pages for each tool, test the free tiers where
          available, and compare them on one real task before committing.
        </p>
      </section>

      {/* FAQ */}
      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-stone-950">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          {comparisonFaqs.map((faq) => (
            <div key={faq.question} className="rounded-[1.5rem] border border-stone-100 bg-[#faf7f1] p-5">
              <p className="font-semibold text-stone-900">{faq.question}</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Links back to tool pages */}
      <section className="rounded-[2rem] border border-stone-200 bg-[#faf7f1] p-8 shadow-sm">
        <h2 className="text-xl font-semibold tracking-tight text-stone-950">Explore full tool reviews</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/tools/${toolA.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
          >
            {toolA.name} full review →
          </Link>
          <Link
            href={`/tools/${toolB.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
          >
            {toolB.name} full review →
          </Link>
          <Link
            href={`/${toolA.categorySlug}`}
            className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-orange-300 hover:text-stone-950"
          >
            Browse all {toolA.categoryLabel} →
          </Link>
        </div>
      </section>
    </Container>
  );
}

function CompareRow({ label, a, b }: { label: string; a: string; b: string }) {
  return (
    <tr>
      <td className="py-3 pr-6 font-medium text-stone-500">{label}</td>
      <td className="py-3 pr-6 text-stone-700">{a}</td>
      <td className="py-3 text-stone-700">{b}</td>
    </tr>
  );
}

function ProsConsCard({ tool }: { tool: Tool }) {
  return (
    <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold tracking-tight text-stone-950">{tool.name}</h3>
      <div className="mt-4 space-y-4">
        <div>
          <p className="mb-2 text-sm font-semibold text-emerald-700">Pros</p>
          <ul className="space-y-2">
            {tool.pros.map((pro) => (
              <li key={pro} className="flex gap-2 text-sm leading-6 text-stone-600">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-500" />
                {pro}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-sm font-semibold text-rose-600">Cons</p>
          <ul className="space-y-2">
            {tool.cons.map((con) => (
              <li key={con} className="flex gap-2 text-sm leading-6 text-stone-600">
                <CircleSlash className="mt-0.5 size-4 shrink-0 text-rose-400" />
                {con}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function UseCasesPanel({ tool }: { tool: Tool }) {
  return (
    <div>
      <p className="mb-3 font-semibold text-stone-900">{tool.name}</p>
      <ul className="space-y-2">
        {tool.useCases.map((uc) => (
          <li key={uc} className="rounded-2xl bg-[#faf7f1] px-4 py-3 text-sm leading-6 text-stone-600">
            {uc}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RecommendationCard({
  toolName,
  bestFor,
  pros,
  link
}: {
  toolName: string;
  bestFor: string;
  pros: string[];
  link: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
      <p className="font-semibold text-stone-900">Choose {toolName} if:</p>
      <p className="mt-2 text-sm leading-6 text-stone-600">You need {bestFor}.</p>
      <ul className="mt-3 space-y-1">
        {pros.map((pro) => (
          <li key={pro} className="flex gap-2 text-sm text-stone-600">
            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
            {pro}
          </li>
        ))}
      </ul>
      <Link
        href={link}
        className="mt-4 inline-block text-sm font-semibold text-orange-700 transition hover:text-orange-900"
      >
        Read full review →
      </Link>
    </div>
  );
}

function buildComparisonFaqs(toolA: Tool, toolB: Tool) {
  return [
    {
      question: `What is the main difference between ${toolA.name} and ${toolB.name}?`,
      answer: `${toolA.name} is primarily used for ${toolA.subcategory.toLowerCase()} workflows, while ${toolB.name} focuses on ${toolB.subcategory.toLowerCase()}. The best choice depends on your specific use case, team size, and budget.`
    },
    {
      question: `Which is cheaper, ${toolA.name} or ${toolB.name}?`,
      answer: `${toolA.name} starts at ${toolA.pricingDetail?.startingPrice ?? toolA.accessType} and ${toolB.name} starts at ${toolB.pricingDetail?.startingPrice ?? toolB.accessType}. Compare the free tiers and paid plans carefully based on your usage volume.`
    },
    {
      question: `Does ${toolA.name} have a free plan?`,
      answer: toolA.pricingDetail
        ? `${toolA.name} ${toolA.pricingDetail.free ? "offers a free tier" : "does not have a free tier"}. ${toolA.pricingDetail.freeTrial ? "A free trial is available." : ""} Paid plans start from ${toolA.pricingDetail.startingPrice}.`
        : `${toolA.name} is ${toolA.accessType === "free" ? "completely free" : toolA.accessType === "freemium" ? "freemium with a free plan available" : "a paid tool"}.`
    },
    {
      question: `Can I use both ${toolA.name} and ${toolB.name} together?`,
      answer: `Many teams use both ${toolA.name} and ${toolB.name} for different parts of their workflow. ${toolA.name} may be better suited for ${toolA.subcategory.toLowerCase()} tasks, while ${toolB.name} covers ${toolB.subcategory.toLowerCase()} needs. Using them together can cover more ground than either tool alone.`
    }
  ];
}
