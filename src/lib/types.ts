export type ToolAlternative = {
  name: string;
  slug: string;
  categorySlug: string;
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
