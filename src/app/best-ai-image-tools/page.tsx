import { GuidePage } from "@/components/guide-page";
import { guideDefinitions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const guide = guideDefinitions.find((item) => item.slug === "best-ai-image-tools")!;

export const metadata = createMetadata({
  title: guide.title,
  description: guide.description,
  path: `/${guide.slug}`,
  keywords: ["best AI image tools", "AI image tools", "AI photo tools"]
});

export default function BestAiImageToolsPage() {
  return <GuidePage guide={guide} />;
}
