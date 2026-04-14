import type { FaqItem } from "@/lib/types";

export type GuideDefinition = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  bullets: string[];
  toolSlugs: string[];
  faqs: FaqItem[];
};

export const organization = {
  name: "All in One AI",
  legalName: "All in One AI",
  email: "support@allinoneai.site",
  description:
    "All in One AI helps people discover, compare, and evaluate the best AI tools across writing, coding, image, video, audio, marketing, and niche workflows.",
  url: "https://allinoneai.site"
};

export const homeFaqs: FaqItem[] = [
  {
    question: "What is All in One AI?",
    answer:
      "All in One AI is a curated AI tools directory designed to help visitors compare the best AI tools by category, use case, and feature set."
  },
  {
    question: "How do you choose which AI tools to feature?",
    answer:
      "We group tools by workflow, rewrite descriptions for clarity, add internal links, and highlight notable products in featured, trending, and category sections."
  },
  {
    question: "Are these AI tools free?",
    answer:
      "Some tools are free, some offer free plans, and others are paid. The directory is built to help users quickly compare free AI tools alongside premium options."
  },
  {
    question: "Can I submit my AI tool?",
    answer:
      "Yes. Use the submit page to send your product details for review and future featured placement opportunities."
  }
];

export function getCategoryFaqs(categoryLabel: string): FaqItem[] {
  const label = categoryLabel.toLowerCase();

  return [
    {
      question: `How do I choose the best ${label}?`,
      answer:
        "Start by comparing workflow fit, pricing, ease of use, and whether the product solves a specific job better than broader all-in-one platforms."
    },
    {
      question: `Are these ${label} good for beginners?`,
      answer:
        "Many are beginner friendly, but the best option depends on whether you need speed, automation, integrations, or more advanced customization."
    },
    {
      question: `What should I compare before buying ${label}?`,
      answer:
        "Look at output quality, reliability, export options, team features, available free plans, and how well each tool matches your real use case."
    }
  ];
}

export function getToolFaqs(name: string, categoryLabel: string, subcategory: string): FaqItem[] {
  const category = categoryLabel.toLowerCase();
  const useCase = subcategory.toLowerCase();

  return [
    {
      question: `What is ${name} best for?`,
      answer: `${name} is best for users researching ${category} with a focus on ${useCase} workflows and faster day-to-day execution.`
    },
    {
      question: `Is ${name} worth trying?`,
      answer:
        `If ${useCase} is a priority for your team, ${name} is worth comparing against similar tools before you commit to a longer subscription or migration.`
    },
    {
      question: `What should I compare ${name} against?`,
      answer:
        `Compare ${name} on output quality, pricing, integrations, setup time, and whether its strengths match your real ${useCase} requirements.`
    }
  ];
}

export const guideDefinitions: GuideDefinition[] = [
  {
    slug: "best-ai-tools",
    title: "Best AI Tools in 2026",
    description:
      "A curated shortlist of the best AI tools in 2026 for writing, coding, design, marketing, video, and research.",
    intro:
      "This page targets broad high-intent searches around best AI tools and works as an editorial bridge between your homepage, category pages, and tool reviews.",
    bullets: [
      "Broad comparison page for top-of-funnel organic traffic",
      "Strong internal links to categories and tool detail pages",
      "Useful for homepage recirculation and affiliate comparisons"
    ],
    toolSlugs: ["chatgpt", "claude-3", "github-copilot", "midjourney", "runwayml", "jasper-ai"],
    faqs: [
      {
        question: "What are the best AI tools overall?",
        answer:
          "The best AI tools depend on the job, but broad leaders usually stand out in writing, coding, research, image generation, video creation, and marketing automation."
      },
      {
        question: "Should I use one AI tool or several?",
        answer:
          "Most teams get better results from a stack of specialist tools instead of relying on one general-purpose product for every workflow."
      }
    ]
  },
  {
    slug: "free-ai-tools",
    title: "Best Free AI Tools",
    description:
      "Discover free AI tools and freemium AI products for writing, image generation, coding, search, and productivity.",
    intro:
      "This landing page is designed to capture visitors comparing free AI tools before they narrow down into category-specific options.",
    bullets: [
      "Targets price-sensitive discovery searches",
      "Supports long-tail comparisons around free plans and trials",
      "Pairs well with affiliate CTAs on premium alternatives"
    ],
    toolSlugs: ["chatgpt", "perplexity-ai", "copyai", "ollama", "canva", "craiyon"],
    faqs: [
      {
        question: "Are free AI tools actually useful?",
        answer:
          "Yes. Many free AI tools are strong for testing workflows, but teams often outgrow limits around usage, exports, integrations, or team seats."
      },
      {
        question: "What is the downside of free AI tools?",
        answer:
          "Common downsides include credit limits, slower queues, restricted model access, branding, or fewer collaboration features."
      }
    ]
  },
  {
    slug: "best-ai-marketing-tools",
    title: "Best AI Marketing Tools",
    description:
      "Compare the best AI marketing tools for content, SEO, ads, lead generation, email, analytics, and personalization.",
    intro:
      "This guide supports one of the strongest commercial-intent categories in the site and can be expanded into sub-guides for SEO, ads, and email later.",
    bullets: [
      "Commercial intent category with strong buyer demand",
      "Great page for affiliate buttons and featured listings",
      "Supports internal links to SEO and content tools"
    ],
    toolSlugs: ["jasper-ai", "mutiny", "marketmuse", "surfer-seo", "smartlyio", "mailchimp"],
    faqs: [
      {
        question: "Which AI marketing tools are best for SEO?",
        answer:
          "SEO teams usually compare content optimization, internal linking support, SERP research, and publishing workflow integration before choosing."
      },
      {
        question: "Can AI marketing tools replace a team?",
        answer:
          "No. They help teams move faster, but strategy, positioning, QA, and brand judgment still need human oversight."
      }
    ]
  },
  {
    slug: "best-ai-text-tools",
    title: "Best AI Text Tools",
    description:
      "Find the best AI text tools for writing, summarization, chat, research, editing, and SEO content workflows.",
    intro:
      "This guide is designed for users who know they need an AI writing or chat product but still need help narrowing down the right fit.",
    bullets: [
      "High search demand across writing and chatbot use cases",
      "Good bridge between broad queries and tool detail pages",
      "Helpful for both informational and transactional search intent"
    ],
    toolSlugs: ["chatgpt", "claude-3", "copyai", "jasper", "quillbot", "deepseek-r1"],
    faqs: [
      {
        question: "What are AI text tools used for?",
        answer:
          "AI text tools help with drafting, rewriting, brainstorming, summarizing, editing, and turning rough ideas into cleaner written output."
      },
      {
        question: "Are AI writing tools good for SEO?",
        answer:
          "They can be helpful when paired with human editing, original insights, and proper content strategy instead of publishing low-value drafts as-is."
      }
    ]
  },
  {
    slug: "best-ai-image-tools",
    title: "Best AI Image Tools",
    description:
      "Compare the best AI image tools for generating, editing, enhancing, and managing visual content at scale.",
    intro:
      "This guide targets users looking for creative and design-focused AI products with clearer intent than a generic tool directory page.",
    bullets: [
      "Supports comparison intent around generation and editing",
      "Useful for creative traffic and visual workflow affiliates",
      "Complements image category pages and detailed tool reviews"
    ],
    toolSlugs: ["midjourney", "stable-diffusion", "dalle-2", "canva", "removebg", "clipdrop"],
    faqs: [
      {
        question: "Which AI image tools are best for beginners?",
        answer:
          "Beginners usually prefer tools with clean prompts, templates, and easy exports, while advanced users may want more control and model flexibility."
      },
      {
        question: "Can AI image tools help with ecommerce and ads?",
        answer:
          "Yes. They are especially useful for mockups, product clean-up, backgrounds, social graphics, and rapid concept testing."
      }
    ]
  },
  {
    slug: "best-ai-code-tools",
    title: "Best AI Coding Tools",
    description:
      "Explore the best AI coding tools for autocomplete, debugging, testing, code review, and faster product delivery.",
    intro:
      "This editorial page targets developer-intent searches and gives you a stronger SEO asset than relying only on the raw category page.",
    bullets: [
      "Captures developer and engineering search intent",
      "Good surface for side-by-side tooling recommendations",
      "Supports monetization through dev-tool referrals and reviews"
    ],
    toolSlugs: ["github-copilot", "codiumai", "coderabbit", "ollama", "langchain", "llamaindex"],
    faqs: [
      {
        question: "What is the best AI coding tool for teams?",
        answer:
          "Team fit depends on editor support, privacy requirements, review workflows, test generation quality, and whether you need local or cloud models."
      },
      {
        question: "Can AI coding tools replace developers?",
        answer:
          "No. They can reduce repetitive work and speed up implementation, but architecture, product judgment, debugging depth, and accountability still matter."
      }
    ]
  }
];
