import { GuidePage } from "@/components/guide-page";
import { guideDefinitions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const guide = guideDefinitions.find((item) => item.slug === "best-ai-tools")!;

export const metadata = createMetadata({
  title: guide.title,
  description: guide.description,
  path: `/${guide.slug}`,
  keywords: ["best AI tools", "top AI tools", "AI tools 2026"]
});

export default function BestAiToolsPage() {
  return <GuidePage guide={guide} />;
}
