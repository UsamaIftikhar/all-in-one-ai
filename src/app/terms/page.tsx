import { Container, SectionHeading } from "@/components/site-chrome";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Terms of Service",
  description:
    "Read the terms of service placeholder for All in One AI covering listings, submissions, content ownership, and external links.",
  path: "/terms",
  keywords: ["terms of service", "AI directory terms"]
});

export default function TermsPage() {
  return (
    <Container className="space-y-8 py-16">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <SectionHeading
          eyebrow="Terms"
          title="Terms of Service"
          description="Replace this placeholder with legal text that matches your country, data policies, affiliate model, and submission workflow before launch."
        />
      </section>

      <LegalBlock
        title="Directory listings"
        body="Listings are provided for informational purposes and may be updated, removed, or reclassified as the directory evolves."
      />
      <LegalBlock
        title="External websites"
        body="Tool links direct to third-party websites. Visitors should evaluate those websites independently before sharing data or making purchases."
      />
      <LegalBlock
        title="Submissions and partnerships"
        body="Submitting a tool does not guarantee publication, featured placement, or endorsement unless separately agreed in writing."
      />
    </Container>
  );
}

function LegalBlock({ title, body }: Readonly<{ title: string; body: string }>) {
  return (
    <section className="rounded-[1.75rem] border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold tracking-tight text-stone-950">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-stone-600">{body}</p>
    </section>
  );
}
