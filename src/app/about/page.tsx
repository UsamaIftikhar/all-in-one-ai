import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading } from "@/components/site-chrome";
import { organization } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "About All in One AI",
  description:
    "Learn what All in One AI is, how the site curates AI tools, and why the platform is built around comparison, trust, and discovery.",
  path: "/about",
  keywords: ["about AI tools directory", "AI tools reviews", "AI directory"]
});

export default function AboutPage() {
  return (
    <Container className="space-y-10 py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About All in One AI",
          url: absoluteUrl("/about"),
          description: organization.description
        }}
      />

      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <SectionHeading
          eyebrow="About"
          title="A directory built for comparison, not hype"
          description="All in One AI helps people discover the best AI tools by organizing products into useful categories, editorial guides, and comparison-ready tool pages."
        />
      </section>

      <div className="grid gap-6 md:grid-cols-3">
        <InfoCard
          title="What we publish"
          description="Category pages, editorial landing pages, and individual tool pages designed to help users compare products with clear intent."
        />
        <InfoCard
          title="How tools are organized"
          description="Tools are grouped by workflow, enriched with rewritten descriptions, and linked to related products to improve discovery."
        />
        <InfoCard
          title="Why this matters"
          description="Most visitors need a faster shortlist, not an endless list. The site is built to reduce friction and increase confident clicks."
        />
      </div>
    </Container>
  );
}

function InfoCard({ title, description }: Readonly<{ title: string; description: string }>) {
  return (
    <section className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold tracking-tight text-stone-950">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
    </section>
  );
}
