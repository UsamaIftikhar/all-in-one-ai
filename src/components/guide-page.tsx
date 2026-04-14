import Link from "next/link";

import { FaqSection } from "@/components/faq-section";
import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading, ToolCard } from "@/components/site-chrome";
import type { GuideDefinition } from "@/lib/content";
import { getToolsBySlugs } from "@/lib/data";
import { buildFaqSchema } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export function GuidePage({ guide }: Readonly<{ guide: GuideDefinition }>) {
  const tools = getToolsBySlugs(guide.toolSlugs);

  return (
    <Container className="space-y-10 py-16">
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: guide.title,
            description: guide.description,
            url: absoluteUrl(`/${guide.slug}`)
          },
          buildFaqSchema(guide.faqs)
        ]}
      />

      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <p className="text-sm font-medium text-stone-500">
          <Link href="/" className="transition hover:text-stone-900">
            Home
          </Link>{" "}
          / <span>{guide.title}</span>
        </p>
        <SectionHeading eyebrow="Editorial guide" title={guide.title} description={guide.description} />
        <p className="max-w-3xl text-base leading-8 text-stone-600">{guide.intro}</p>
      </section>

      <section className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-8 shadow-sm">
        <SectionHeading
          eyebrow="Why this page matters"
          title="Built to satisfy search intent before the click"
          description="Guide pages give search engines and visitors more context than a plain listing page, which can improve click quality and recirculation."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {guide.bullets.map((bullet) => (
            <div key={bullet} className="rounded-[1.5rem] border border-stone-200 bg-white p-5 shadow-sm">
              <p className="text-sm leading-7 text-stone-600">{bullet}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow="Recommended tools"
          title={`Tools featured in ${guide.title}`}
          description="These tools are linked into the wider directory so users can keep comparing alternatives instead of bouncing after one click."
        />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      <FaqSection title={`${guide.title} FAQ`} items={guide.faqs} />
    </Container>
  );
}
