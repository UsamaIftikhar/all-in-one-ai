import type { Metadata } from "next";

import { DirectoryExplorer } from "@/components/directory-explorer";
import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading } from "@/components/site-chrome";
import { allTools, categories } from "@/lib/data";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata: Metadata = {
  ...createMetadata({
    title: "AI Tools Directory",
    description:
      "Browse all AI tools with search, category tabs, and responsive cards to quickly find the right tools for your workflow.",
    path: "/tools",
    keywords: ["AI tools directory", "browse AI tools", "AI tools by category"]
  }),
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

export default function ToolsPage() {
  return (
    <Container className="space-y-10 py-16 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AI Tools Directory",
          url: absoluteUrl("/tools"),
          description: "Main listing page for all AI tools."
        }}
      />

      <section className="grid gap-6 rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)] lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Tools directory"
            title="Explore all AI tools"
            description="Search tools, switch categories, and open detail pages in a clean, responsive listing experience."
          />
        </div>
        <div className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-5">
          <p className="text-sm font-semibold text-stone-900">Browse faster</p>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Use the search bar first, then switch category tabs and pricing filters to narrow the grid without a page
            reload.
          </p>
        </div>
      </section>

      <DirectoryExplorer
        tools={allTools}
        categories={categories}
        title="All AI tools"
        description="Use the search bar and category tabs to filter tools by intent, workflow, pricing, and tags."
      />
    </Container>
  );
}
