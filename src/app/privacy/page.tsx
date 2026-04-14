import { Container, SectionHeading } from "@/components/site-chrome";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Read the privacy policy for All in One AI, including data collection, analytics, cookies, and affiliate disclosure placeholders.",
  path: "/privacy",
  keywords: ["privacy policy", "AI directory privacy"]
});

export default function PrivacyPage() {
  return (
    <Container className="space-y-8 py-16">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-[0_12px_36px_rgba(28,25,23,0.06)]">
        <SectionHeading
          eyebrow="Privacy"
          title="Privacy Policy"
          description="Replace this placeholder policy with your final legal text before launch, especially if you add analytics, ad tracking, or submission storage."
        />
      </section>

      <LegalBlock
        title="Information we may collect"
        body="This site may collect analytics data, form submissions, referral data, and standard technical information required to operate the directory."
      />
      <LegalBlock
        title="Cookies and analytics"
        body="If analytics or ad platforms are installed, cookies may be used to measure performance, personalize ads, and understand visitor behavior."
      />
      <LegalBlock
        title="Affiliate disclosure"
        body="Some outbound links may become affiliate links, which means the site could earn a commission if a visitor purchases through a partner link."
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
