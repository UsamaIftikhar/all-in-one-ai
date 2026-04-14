import { GuidePage } from "@/components/guide-page";
import { guideDefinitions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const guide = guideDefinitions.find((item) => item.slug === "best-ai-marketing-tools")!;

export const metadata = createMetadata({
  title: guide.title,
  description: guide.description,
  path: `/${guide.slug}`,
  keywords: ["best AI marketing tools", "AI marketing tools", "AI tools for marketing"]
});

export default function BestAiMarketingToolsPage() {
  return <GuidePage guide={guide} />;
}
