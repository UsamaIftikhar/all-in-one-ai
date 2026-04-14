import { GuidePage } from "@/components/guide-page";
import { guideDefinitions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const guide = guideDefinitions.find((item) => item.slug === "best-ai-code-tools")!;

export const metadata = createMetadata({
  title: guide.title,
  description: guide.description,
  path: `/${guide.slug}`,
  keywords: ["best AI coding tools", "AI code tools", "AI developer tools"]
});

export default function BestAiCodeToolsPage() {
  return <GuidePage guide={guide} />;
}
