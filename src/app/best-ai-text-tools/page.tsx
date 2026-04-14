import { GuidePage } from "@/components/guide-page";
import { guideDefinitions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const guide = guideDefinitions.find((item) => item.slug === "best-ai-text-tools")!;

export const metadata = createMetadata({
  title: guide.title,
  description: guide.description,
  path: `/${guide.slug}`,
  keywords: ["best AI text tools", "AI text tools", "AI writing tools"]
});

export default function BestAiTextToolsPage() {
  return <GuidePage guide={guide} />;
}
