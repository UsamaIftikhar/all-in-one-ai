import Link from "next/link";
import { ArrowRight, BadgeCheck, Mail, MessagesSquare } from "lucide-react";

import { JsonLd } from "@/components/json-ld";
import { ContactForm } from "@/components/contact-form";
import { Container } from "@/components/site-chrome";
import { organization } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/utils";

export const metadata = createMetadata({
  title: "Contact All in One AI",
  description:
    "Contact All in One AI for tool submissions, partnerships, featured placements, affiliate opportunities, and general questions.",
  path: "/contact",
  keywords: ["contact AI directory", "submit AI tool", "AI tool partnership"],
});

export default function ContactPage() {
  return (
    <Container className="space-y-10 py-16 lg:space-y-14 lg:py-20">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact All in One AI",
          url: absoluteUrl("/contact"),
          email: organization.email,
        }}
      />

      <section>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white p-8 shadow-[0_18px_50px_rgba(28,25,23,0.08)] sm:p-10">
          <div
            className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#f5efe4] to-transparent"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-[#faf7f1] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-700">
              <MessagesSquare className="size-4" />
              Contact us
            </span>

            <div className="mt-6 grid gap-8 xl:grid-cols-[minmax(0,1fr)_260px] xl:items-start">
              <div>
                <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
                  Start the conversation with a contact page that feels
                  complete.
                </h1>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
                  Use this page for partnerships, tool listings, support
                  questions, featured placements, or general business inquiries.
                  The form below collects more complete details without changing
                  the current submission logic.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
                  >
                    Open contact form
                    <ArrowRight className="size-4" />
                  </a>
                  <Link
                    href="/submit"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-700 transition hover:-translate-y-0.5 hover:border-orange-300 hover:text-stone-950"
                  >
                    Submit a tool instead
                  </Link>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-3">
                  <MetricCard label="Inquiry types" value="Flexible" />
                  <MetricCard label="Form coverage" value="More fields" />
                  <MetricCard label="Current behavior" value="Unchanged" />
                </div>
              </div>

              <div className="grid gap-4">
                <QuickCard
                  icon={<Mail className="size-4 text-orange-600" />}
                  title="Email"
                  description={organization.email}
                />
                <QuickCard
                  icon={<BadgeCheck className="size-4 text-orange-600" />}
                  title="Best for"
                  description="Partnerships, submissions, feedback, feature requests, and directory support."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div id="contact-form">
          <ContactForm />
        </div>
      </section>
    </Container>
  );
}

function MetricCard({
  label,
  value,
}: Readonly<{ label: string; value: string }>) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] px-5 py-4 shadow-sm">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="mt-1 text-lg font-semibold tracking-tight text-stone-950">
        {value}
      </p>
    </div>
  );
}

function QuickCard({
  icon,
  title,
  description,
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
