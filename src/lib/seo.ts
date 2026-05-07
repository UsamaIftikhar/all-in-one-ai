// src/lib/seo.ts
import type { Metadata } from "next";

import type { FaqItem } from "@/lib/types";
import { absoluteUrl, getCanonicalUrl } from "@/lib/utils";

export const siteConfig = {
  name: "All in One AI",
  description:
    "A premium AI tools directory with SEO-friendly category pages, unique tool descriptions, and monetization-ready listings.",
  keywords: [
    // Core
    "best AI tools",
    "AI tools directory",
    "free AI tools",
    "generative AI tools",
    "AI tool finder",
    // Extended
    "AI tools 2026",
    "top AI tools",
    "AI software directory",
    "compare AI tools",
    "AI productivity tools",
    "AI writing tools",
    "AI image tools",
    "AI coding tools",
    "AI marketing tools",
    "AI video tools",
    "AI audio tools",
    "free generative AI",
    "best AI apps",
    "AI tools list"
  ],
  socialImage: absoluteUrl("/og-image.svg"),
  twitterHandle: "@allinoneai"
};

export function createMetadata({
  title,
  description,
  path = "",
  keywords = [],
  ogType = "website",
  ogImage
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogType?: "website" | "article";
  ogImage?: string;
}): Metadata {
  const canonicalUrl = getCanonicalUrl(path);
  const trimmedPath = path.trim();
  const isHome = !trimmedPath || trimmedPath === "/";
  const canonicalForMetadata = isHome ? "/" : canonicalUrl;
  const image = ogImage ?? siteConfig.socialImage;

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...keywords],
    alternates: {
      canonical: canonicalForMetadata
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title
        }
      ],
      locale: "en_US",
      type: ogType
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      site: siteConfig.twitterHandle,
      creator: siteConfig.twitterHandle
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

export function buildOfferSchema(accessType: string, link: string) {
  if (accessType === "free") {
    return {
      "@type": "Offer",
      url: link,
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/OnlineOnly"
    };
  }
  if (accessType === "freemium") {
    return {
      "@type": "Offer",
      url: link,
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/OnlineOnly",
      description: "Free plan available. Paid plans unlock additional features."
    };
  }
  return {
    "@type": "Offer",
    url: link,
    availability: "https://schema.org/OnlineOnly",
    description: "Paid tool. Visit the website for current pricing."
  };
}