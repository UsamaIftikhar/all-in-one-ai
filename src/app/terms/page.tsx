import { organization } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/site-chrome";

export const metadata = createMetadata({
  title: "Terms & Conditions",
  description:
    "Read the terms and conditions for All in One AI, including acceptable use, intellectual property, third-party links, disclaimers, and limitations of liability.",
  path: "/terms",
  keywords: ["terms and conditions", "AI tools directory terms", "website terms", "acceptable use"]
});

const termsSections = [
  {
    id: "introduction",
    title: "Introduction / Acceptance of Terms",
    paragraphs: [
      "These Terms & Conditions govern your access to and use of All in One AI, including our homepage, category pages, tool detail pages, search features, contact forms, and submission workflows. By accessing or using the website, you agree to be bound by these terms and by any additional policies referenced on the site, including our Privacy Policy.",
      "If you do not agree with these terms, you should not use the website. We provide the directory as an informational platform to help visitors discover AI products and to help software companies present their tools to interested users. Use of the site should always be lawful, respectful, and consistent with the purpose of the platform."
    ]
  },
  {
    id: "use-of-website",
    title: "Use of the Website",
    paragraphs: [
      "You may use All in One AI to browse listings, compare tools, research categories, submit a product for review, or contact us about partnerships and support. You may not use the website in a way that damages the platform, interferes with other visitors, attempts to gain unauthorized access, scrapes the site at scale without permission, or misrepresents your identity or business.",
      "We reserve the right to protect the directory from spam, automated abuse, misleading submissions, or activity that creates legal, security, or reputational risk. Reasonable browsing and legitimate research are welcome; abusive automation and deceptive conduct are not."
    ],
    bullets: [
      "Do not submit false, deceptive, or infringing product information",
      "Do not attempt to reverse engineer, overload, or disrupt the site",
      "Do not use the platform to distribute malware, spam, or harmful code"
    ]
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "Unless otherwise stated, the design of the website, our editorial copy, logos, branding elements, page structure, and original directory content are owned by or licensed to All in One AI. These materials are protected by intellectual property and unfair competition laws.",
      "Tool names, trademarks, product screenshots, and brand references that appear in listings remain the property of their respective owners. Their appearance on the site does not imply ownership by us, nor does it necessarily imply sponsorship, endorsement, or formal partnership unless expressly stated."
    ],
    subsections: [
      {
        title: "Submitting content to the directory",
        paragraphs: [
          "If you submit a tool, message, or business detail to us, you represent that you have the right to share that material. You also grant us a non-exclusive right to review, store, edit for clarity, and publish submission content as part of the directory, subject to our editorial standards."
        ]
      }
    ]
  },
  {
    id: "user-responsibilities",
    title: "User Responsibilities",
    paragraphs: [
      "You are responsible for the accuracy of any information you submit, the legality of your conduct on the site, and the decisions you make based on content published in the directory. Because many listed products are third-party services, you should independently evaluate whether a tool is suitable for your technical, legal, privacy, security, or business needs before adopting it.",
      "If you rely on a listing, article, or comparison page to make a purchase or workflow decision, that choice remains your responsibility. The directory is a discovery and comparison resource, not a substitute for legal, financial, technical, or procurement advice."
    ]
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    paragraphs: [
      "The website contains links to third-party tools, software vendors, partner sites, and other external resources. Those websites are operated independently from All in One AI, and we do not control their availability, pricing, claims, privacy practices, or terms of service.",
      "A listing on our site does not guarantee that a third-party tool is appropriate for your needs, error-free, secure, or available in every jurisdiction. You should review each provider's own terms, privacy policy, security posture, and pricing before using their services. Some external links may be affiliate or referral links, which means we may earn a commission at no additional cost to you."
    ]
  },
  {
    id: "disclaimer",
    title: "Disclaimer of Warranties",
    paragraphs: [
      "All in One AI is provided on an as-is and as-available basis. We make reasonable efforts to keep listings accurate, useful, and current, but we do not guarantee that the website will always be uninterrupted, error-free, complete, or suitable for every use case.",
      "We do not warrant the accuracy of third-party claims, the future availability of listed tools, or the performance of products you discover through the directory. Rankings, descriptions, categories, and editorial commentary are provided for informational purposes and may change over time."
    ]
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, All in One AI and its operators will not be liable for any indirect, incidental, special, consequential, or punitive damages arising from or related to your use of the website, your reliance on directory content, or your use of any third-party product linked from the site.",
      "That limitation includes, without limitation, lost revenue, business interruption, loss of data, procurement decisions, reputational harm, security incidents involving third-party services, or other commercial losses. If liability is imposed despite these terms, our total liability will be limited to the amount you paid us directly for the specific service at issue, if any."
    ]
  },
  {
    id: "termination",
    title: "Termination",
    paragraphs: [
      "We may suspend, restrict, or terminate access to the website or to specific submission workflows at our discretion if we believe a user has violated these terms, submitted misleading information, engaged in abuse, or created a legal or security risk for the platform.",
      "We may also remove or edit listings, decline submissions, or discontinue features without prior notice when necessary for editorial quality, operational reasons, legal compliance, or product direction."
    ]
  },
  {
    id: "changes",
    title: "Changes to Terms",
    paragraphs: [
      "We may update these Terms & Conditions from time to time to reflect changes in the business, new features, legal developments, or revised operational practices. When we do, we will update the effective date shown on this page and publish the revised terms here.",
      "By continuing to use the website after updated terms become effective, you agree to the revised version. If you do not agree with a change, you should stop using the site and contact us if you need clarification."
    ]
  },
  {
    id: "contact",
    title: "Contact Information",
    paragraphs: [
      `Questions about these Terms & Conditions, listing disputes, editorial corrections, or partnership-related concerns can be sent to ${organization.email}. We review legal and operational questions in good faith and will respond as reasonably as possible.`,
      "Please include your name, company, the relevant page or listing, and a clear explanation of the issue so we can route your request efficiently."
    ]
  }
] as const;

function hasBullets(value: unknown): value is { bullets: readonly string[] } {
  return (
    typeof value === "object" &&
    value !== null &&
    "bullets" in value &&
    Array.isArray((value as { bullets?: unknown }).bullets)
  );
}

function hasSubsections(
  value: unknown
): value is { subsections: readonly { title: string; paragraphs: readonly string[]; bullets?: readonly string[] }[] } {
  return (
    typeof value === "object" &&
    value !== null &&
    "subsections" in value &&
    Array.isArray((value as { subsections?: unknown }).subsections)
  );
}

export default function TermsPage() {
  return (
    <Container className="py-16 lg:py-20">
      <div className="w-full">
        <header className="mb-12">
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">Terms & Conditions</h1>
          <p className="mt-4 text-base leading-8 text-stone-600">
            These terms explain the rules for using All in One AI, what visitors can expect from the directory, and
            the responsibilities that apply when browsing listings, submitting products, or relying on information
            published on the site.
          </p>
        </header>

        <div className="space-y-10">
          {termsSections.map((section) => (
            <section key={section.id}>
              <h2 className="text-2xl font-semibold tracking-tight text-stone-950">{section.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-8 text-stone-600">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {hasBullets(section) && section.bullets.length ? (
                <div className="mt-4 space-y-3 text-base leading-8 text-stone-600">
                  {section.bullets.map((bullet) => (
                    <p key={bullet}>{bullet}</p>
                  ))}
                </div>
              ) : null}

              {hasSubsections(section) && section.subsections.length ? (
                <div className="mt-6 space-y-8">
                  {section.subsections.map((subsection) => (
                    <div key={subsection.title}>
                      <h3 className="text-xl font-semibold tracking-tight text-stone-900">{subsection.title}</h3>
                      <div className="mt-3 space-y-4 text-base leading-8 text-stone-600">
                        {subsection.paragraphs.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                        {hasBullets(subsection)
                          ? subsection.bullets.map((bullet) => <p key={bullet}>{bullet}</p>)
                          : null}
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </Container>
  );
}
