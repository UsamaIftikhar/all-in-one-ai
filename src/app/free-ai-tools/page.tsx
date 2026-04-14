import { GuidePage } from "@/components/guide-page";
import { guideDefinitions } from "@/lib/content";
import { createMetadata } from "@/lib/seo";

const guide = guideDefinitions.find((item) => item.slug === "free-ai-tools")!;

export const metadata = createMetadata({
  title: guide.title,
  description: guide.description,
  path: `/${guide.slug}`,
  keywords: ["free AI tools", "best free AI tools", "AI tools free"]
});

export default function FreeAiToolsPage() {
  return <GuidePage guide={guide} />;
}
