import Link from "next/link";
import { ArrowRight, BadgeCheck, Layers3, Sparkles } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { Container } from "@/components/site-chrome";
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
    <Container className="space-y-10 py-16 lg:space-y-14 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Submit an AI Tool",
          url: absoluteUrl("/submit"),
          description: "Submission page for AI tools directory listings."
        }}
      />

      <section>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white p-8 shadow-[0_18px_50px_rgba(28,25,23,0.08)] sm:p-10">
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f5efe4] to-transparent" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#faf7f1] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
              <Sparkles className="size-4" />
              Submit tool
            </span>

            <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_260px] xl:items-start">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
                  Put your AI tool in front of people who are already exploring.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
                  This page is designed to make submissions feel clear and premium. Add the essentials, describe the
                  value simply, and keep the tool easy to review.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#submit-form"
                    className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
                  >
                    Start submission
                    <ArrowRight className="size-4" />
                  </a>
                  <Link
                    href="/tools"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-stone-950"
                  >
                    Explore current tools
                  </Link>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  <MetricCard label="Submission flow" value="Simple" />
                  <MetricCard label="Review-ready" value="Clear fields" />
                  <MetricCard label="Best outcome" value="Strong description" />
                </div>
              </div>

              <div className="grid gap-4">
                <HighlightCard
                  icon={<BadgeCheck className="size-4 text-orange-600" />}
                  title="What to include"
                  description="Tool name, working URL, the best-fit category, and a concise description of the product."
                />
                <HighlightCard
                  icon={<Layers3 className="size-4 text-orange-600" />}
                  title="What happens next"
                  description="A clear submission makes it easier to review the tool, place it correctly, and feature it confidently."
                />
              </div>
            </div>
          </div>
        </div>

      </section>

      <section>
        <div id="submit-form">
          <SubmitForm />
        </div>
      </section>
    </Container>
  );
}

function MetricCard({ label, value }: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] px-5 py-4 shadow-sm">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-1 text-lg font-semibold tracking-tight text-stone-950">{value}</p>
    </div>
  );
}

function HighlightCard({
  icon,
  title,
  description
}: Readonly<{
  icon: React.ReactNode;
  title: string;
  description: string;
}>) {
  return (
    <div className="rounded-[1.75rem] border border-stone-200 bg-[#faf7f1] p-5 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
        {icon}
        {title}
      </div>
      <p className="mt-3 text-sm leading-7 text-stone-600">{description}</p>
    </div>
  );
}

