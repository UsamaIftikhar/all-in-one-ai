import type { Metadata } from "next";

import type { FaqItem } from "@/lib/types";
import { absoluteUrl, getCanonicalUrl } from "@/lib/utils";

export const siteConfig = {
  name: "All in One AI",
  description:
    "A premium AI tools directory with SEO-friendly category pages, unique tool descriptions, and monetization-ready listings.",
  keywords: [
    "best AI tools",
    "AI tools directory",
    "free AI tools",
    "generative AI tools",
    "AI tool finder"
  ],
  socialImage: absoluteUrl("/og-image.svg")
};

export function createMetadata({
  title,
  description,
  path = "",
  keywords = []
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const canonicalUrl = getCanonicalUrl(path);

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: siteConfig.socialImage,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      locale: "en_US",
      type: "website"
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [siteConfig.socialImage]
    }
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}
