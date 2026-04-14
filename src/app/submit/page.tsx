import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading } from "@/components/site-chrome";
import { SubmitForm } from "@/components/submit-form";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Submit an AI Tool",
  description:
    "Submit your AI tool for review, future featured placements, affiliate partnerships, and premium visibility in the directory.",
  path: "/submit",
  keywords: ["submit AI tool", "list AI tool", "AI directory submission"]
});

export default function SubmitPage() {
  return (
    <Container className="py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Submit an AI Tool",
          url: absoluteUrl("/submit"),
          description: "Submission page for AI tools directory listings."
        }}
      />

      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Submission funnel"
            title="Submit your AI tool"
            description="Use this page as the start of a free submission flow or turn it into a paid featured listing process later."
          />
          <div className="rounded-[2rem] border border-stone-200 bg-[#f5efe4] p-6 text-sm leading-7 text-stone-600 shadow-sm">
            <p className="font-semibold text-stone-900">Monetization ideas</p>
            <ul className="mt-3 space-y-2">
              <li>Free basic listing with moderation.</li>
              <li>Paid featured placement for homepage visibility.</li>
              <li>Affiliate review pages for high-intent search terms.</li>
            </ul>
          </div>
        </div>
        <SubmitForm />
      </section>
    </Container>
  );
}
