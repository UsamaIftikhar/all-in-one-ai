import { organization } from "@/lib/content";
import { createMetadata } from "@/lib/seo";
import { Container } from "@/components/site-chrome";

export const metadata = createMetadata({
  title: "Privacy Policy",
  description:
    "Read the privacy policy for All in One AI, including how we handle visitor data, cookies, submissions, analytics, and third-party services used across the directory.",
  path: "/privacy",
  keywords: ["privacy policy", "AI tools directory privacy", "data policy", "cookies policy"]
});

const privacySections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "All in One AI is an AI tools directory built to help visitors discover, compare, and evaluate software across writing, coding, image generation, marketing, automation, and other workflows. This Privacy Policy explains what information we collect when you browse the site, search listings, submit a tool, or contact our team, and how we use that information to run the directory responsibly.",
      "We believe privacy language should be understandable. That means we describe our practices in plain English, avoid hiding important details in vague wording, and focus on the real ways information moves through a site like this one. If a feature changes how data is handled in a meaningful way, we will update this page so visitors can see what changed and why."
    ]
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    paragraphs: [
      "The information we collect depends on how you use the website. If you are simply browsing listings, we may receive standard technical signals such as browser type, approximate location, device information, pages viewed, referral sources, and interaction data that helps us understand how people navigate the directory.",
      "If you contact us or submit a tool, we may collect personal or business information you choose to provide. That can include your name, email address, company name, website URL, product details, category suggestions, and the message you send us."
    ],
    subsections: [
      {
        title: "Information you provide directly",
        paragraphs: [
          "When you fill out a contact or submission form, we collect the details needed to review your request, respond to your message, and maintain our publishing workflow."
        ],
        bullets: [
          "Contact details such as name and email address",
          "Business or product information included in a submission",
          "Any additional notes, screenshots, or descriptions you choose to send"
        ]
      },
      {
        title: "Information collected automatically",
        paragraphs: [
          "Like most modern websites, we may use analytics and server logs to understand traffic quality, performance, and which pages are most useful to visitors."
        ],
        bullets: [
          "IP-derived location data at a city or regional level",
          "Browser, operating system, and device characteristics",
          "Page views, on-site searches, clicks, and session-level usage patterns"
        ]
      }
    ]
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    paragraphs: [
      "We use information primarily to operate and improve the directory. That includes publishing and maintaining listings, reviewing tool submissions, responding to inquiries, monitoring abuse, understanding which categories are useful, and improving the way visitors discover tools across the site.",
      "We may also use information to measure performance, troubleshoot technical issues, detect spam or low-quality submissions, and understand how people move from category pages to tool detail pages and external product links. If we communicate with you directly, we use the contact information you provided to respond to that specific request."
    ],
    bullets: [
      "Operate search, listing, submission, and contact workflows",
      "Improve content quality, navigation, and site performance",
      "Review submissions, partnership requests, and support questions",
      "Monitor security, prevent abuse, and detect suspicious activity"
    ]
  },
  {
    id: "cookies",
    title: "Cookies and Tracking Technologies",
    paragraphs: [
      "We may use cookies, local storage, and similar technologies to understand site usage, improve performance, remember non-sensitive preferences, and measure how visitors interact with pages. These tools help us see which content people actually use, whether certain pages are performing poorly, and where the directory experience can be improved.",
      "Some cookies may come from analytics, hosting, embedded content, or future monetization tools. We do not treat cookies as a license to collect unlimited personal data. Our goal is to use only what is reasonably necessary to operate, measure, and improve the site."
    ],
    subsections: [
      {
        title: "How cookies may be used",
        paragraphs: [
          "Cookies can support both essential site behavior and measurement. If we add new tracking or marketing tools later, we will reflect that change here."
        ],
        bullets: [
          "Remembering form state or basic user preferences",
          "Measuring traffic sources, page performance, and content engagement",
          "Understanding which listings or categories lead to meaningful user actions"
        ]
      }
    ]
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    paragraphs: [
      "All in One AI may rely on third-party service providers for hosting, analytics, form delivery, spam prevention, email, performance monitoring, and other operational tasks. We may also link to external tools, partner websites, and vendor pages listed in the directory. Those services operate under their own privacy practices, and we encourage you to review their policies before sharing information with them.",
      "If you click a tool listing and leave our site, the data you provide on that external website is governed by that third party, not by this Privacy Policy. We do not control the content, security, or data practices of independently operated products we link to."
    ]
  },
  {
    id: "data-security",
    title: "Data Security",
    paragraphs: [
      "We use reasonable administrative, technical, and organizational measures to protect the information we hold. That includes limiting access to submitted information, using reputable infrastructure providers, and reviewing our forms and site integrations to reduce unnecessary exposure.",
      "No internet service can promise absolute security, and no system is risk-free. For that reason, we work to minimize the amount of sensitive information we collect in the first place and encourage users not to send confidential material that is not needed for a directory listing or support conversation."
    ]
  },
  {
    id: "user-rights",
    title: "User Rights",
    paragraphs: [
      "Depending on your location, you may have the right to request access to personal information we hold about you, ask for corrections, request deletion, object to certain processing, or ask questions about how your data is used. We will review reasonable requests in good faith and respond within a practical timeframe.",
      "If you submitted a tool or contacted us and want your information updated or removed, the easiest path is to email our team with enough detail for us to identify your request. We may ask for limited verification before processing a request, especially if it relates to account, business, or publication details."
    ]
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time to reflect product changes, legal requirements, new integrations, or improvements in how the site operates. When updates are material, we will revise the effective date and publish the new version on this page.",
      "Your continued use of the website after a policy update means you acknowledge the revised policy. If you do not agree with a change, you should stop using the affected service and contact us if you need clarification."
    ]
  },
  {
    id: "contact",
    title: "Contact Us",
    paragraphs: [
      `Questions about this Privacy Policy, your data, or a submission you previously sent can be directed to ${organization.email}. We use that inbox for privacy questions, listing corrections, and general support related to the directory.`,
      "When you contact us, please include enough context for us to understand your request clearly, such as the page involved, the listing name, or the email address used in a submission."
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

export default function PrivacyPage() {
  return (
    <Container className="py-16 lg:py-20">
      <div className="w-full">
        <header className="mb-12">
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-base leading-8 text-stone-600">
            Your trust matters when you browse, compare, and submit AI tools. This policy explains what information we
            collect, why we collect it, and how we handle it across the directory.
          </p>
        </header>

        <div className="space-y-10">
          {privacySections.map((section) => (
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
