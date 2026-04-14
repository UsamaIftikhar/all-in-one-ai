import { JsonLd } from "@/components/json-ld";
import { Container, SectionHeading } from "@/components/site-chrome";
import { organization } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Contact All in One AI",
  description:
    "Contact All in One AI for tool submissions, partnerships, featured placements, affiliate opportunities, and general questions.",
  path: "/contact",
  keywords: ["contact AI directory", "submit AI tool", "AI tool partnership"]
});

export default function ContactPage() {
  return (
    <Container className="space-y-10 py-16">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact All in One AI",
          url: absoluteUrl("/contact"),
          email: organization.email
        }}
      />

      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <SectionHeading
          eyebrow="Contact"
          title="Get in touch"
          description="Use this page for directory questions, AI tool submissions, featured placements, or partnership inquiries."
        />
        <div className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-6">
          <p className="text-sm font-semibold text-stone-900">Email</p>
          <p className="mt-2 text-sm leading-7 text-stone-600">{organization.email}</p>
        </div>
      </section>
    </Container>
  );
}
