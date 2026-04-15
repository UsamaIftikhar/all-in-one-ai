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
    <Container className="space-y-10 py-16 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About All in One AI",
          url: absoluteUrl("/about"),
          description: organization.description
        }}
      />

      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
          <SectionHeading
            eyebrow="About"
            title="A directory built to make AI tool discovery clearer"
            description="All in One AI helps people explore tools by category, compare options quickly, and open detail pages that make decision-making feel more structured."
          />
          <div className="space-y-4 text-sm leading-7 text-stone-600">
            <p>
              The platform is designed to reduce noise and make AI tool discovery more practical. Instead of long
              unstructured lists, users get clear categories, searchable listings, and focused detail pages.
            </p>
            <p>
              Whether someone is looking for writing assistants, coding copilots, image generators, or marketing
              tools, the goal is to help them move from browsing to a confident shortlist quickly.
            </p>
          </div>
        </div>

        <div className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-6 shadow-sm">
          <p className="text-sm font-semibold text-stone-900">Platform purpose</p>
          <p className="mt-3 text-sm leading-7 text-stone-600">
            Organize AI tools into a cleaner experience so users can search, compare, and click through with more
            confidence.
          </p>
        </div>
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

      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
        <SectionHeading
          eyebrow="How the platform helps"
          title="Built around clarity, comparison, and navigation"
          description="The layout is designed to guide users through a simple progression from discovery to evaluation."
        />
        <div className="grid gap-4 md:grid-cols-3">
          <ProcessCard
            title="Discover"
            description="Start with the homepage, category cards, or guide pages to find the right area quickly."
          />
          <ProcessCard
            title="Compare"
            description="Use the directory grid, tags, and pricing filters to narrow down realistic options."
          />
          <ProcessCard
            title="Decide"
            description="Open detail pages, review the tool summary, then visit the product directly when ready."
          />
        </div>
      </section>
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

function ProcessCard({ title, description }: Readonly<{ title: string; description: string }>) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-5">
      <p className="text-lg font-semibold tracking-tight text-stone-950">{title}</p>
      <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
    </div>
  );
}
