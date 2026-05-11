export type ToolAlternative = {
  name: string;
  slug: string;
  categorySlug: string;
};

export type PricingDetail = {
  free: boolean;
  freeTrial: boolean;
  startingPrice: string;
  pricingModel: string;
};

export type ToolFaqItem = {
  question: string;
  answer: string;
};

export type Tool = {
  name: string;
  slug: string;
  category: string;
  categoryLabel: string;
  categorySlug: string;
  subcategory: string;
  description: string;
  originalDescription: string;
  link: string;
  accessType: "free" | "freemium" | "paid";
  tags: string[];
  features: string[];
  useCases: string[];
  pros: string[];
  cons: string[];
  featured: boolean;
  trending: boolean;
  sourceFile: string;
  alternatives: ToolAlternative[];
  // Enriched fields (present when enriched: true)
  enriched?: boolean;
  longDescription?: string;
  shortDescription?: string;
  bestFor?: string;
  pricingDetail?: PricingDetail;
  lastReviewed?: string;
  faqs?: ToolFaqItem[];
  alternativeSlugs?: string[];
};

export type CategorySummary = {
  name: string;
  label: string;
  slug: string;
  seoLabel: string;
  count: number;
  description: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};
