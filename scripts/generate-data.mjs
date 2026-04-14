import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUTPUT_DIR = path.join(ROOT, "src", "data");
const OUTPUT_FILE = path.join(OUTPUT_DIR, "tools.generated.json");

const SOURCE_FILES = [
  { file: "README.md", defaultCategory: null, sourceLabel: "Main Directory" },
  { file: "marketing.md", defaultCategory: "Marketing", sourceLabel: "Marketing List" },
  { file: "IMAGE.md", defaultCategory: "Image", sourceLabel: "Image List" }
];

const PRIMARY_CATEGORY_MAP = {
  "editor's choice": "Editor's Choice",
  "editors choice": "Editor's Choice",
  text: "Text",
  code: "Code",
  image: "Image",
  video: "Video",
  audio: "Audio",
  "marketing ai tools": "Marketing",
  "phone calls": "Phone Calls",
  other: "Other"
};

const CATEGORY_CONFIG = {
  "Editor's Choice": {
    label: "Editor's Choice",
    slug: "editors-choice-ai-tools",
    seoLabel: "editor's choice AI tools"
  },
  Text: {
    label: "AI Text Tools",
    slug: "ai-text-tools",
    seoLabel: "AI text tools"
  },
  Code: {
    label: "AI Coding Tools",
    slug: "ai-code-tools",
    seoLabel: "AI coding tools"
  },
  Image: {
    label: "AI Image Tools",
    slug: "ai-image-tools",
    seoLabel: "AI image tools"
  },
  Video: {
    label: "AI Video Tools",
    slug: "ai-video-tools",
    seoLabel: "AI video tools"
  },
  Audio: {
    label: "AI Audio Tools",
    slug: "ai-audio-tools",
    seoLabel: "AI audio tools"
  },
  Marketing: {
    label: "AI Marketing Tools",
    slug: "ai-marketing-tools",
    seoLabel: "AI marketing tools"
  },
  "Phone Calls": {
    label: "AI Phone Call Tools",
    slug: "ai-phone-call-tools",
    seoLabel: "AI phone call tools"
  },
  Other: {
    label: "Other AI Tools",
    slug: "other-ai-tools",
    seoLabel: "AI tools"
  }
};

const TRENDING_SLUGS = new Set([
  "chatgpt",
  "claude-3",
  "gemini",
  "github-copilot",
  "midjourney",
  "runwayml",
  "notion-ai",
  "jasper",
  "jasper-ai",
  "elevenlabs",
  "perplexity-ai"
]);

function slugify(value) {
  return value
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function titleCase(value) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function cleanMarkdown(value) {
  return value
    .replace(/!\[[^\]]*]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)]\(([^)]+)\)/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/`/g, "")
    .replace(/#/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeHeading(value) {
  return cleanMarkdown(value)
    .replace(/^:+/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sentence(value) {
  const trimmed = value.trim().replace(/\.+$/, "");
  if (!trimmed) {
    return "";
  }

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1) + ".";
}

function withIndefiniteArticle(value) {
  const normalized = value.trim().toLowerCase();
  const useAn = /^[aeiou]/.test(normalized) || normalized.startsWith("ai ");
  return `${useAn ? "an" : "a"} ${value}`;
}

function normalizeStandaloneSentence(value) {
  const normalized = cleanMarkdown(value)
    .replace(/^is\s+/i, "It is ")
    .replace(/^lets?\s+/i, "It lets ")
    .replace(/^offers\s+/i, "It offers ")
    .replace(/^provides\s+/i, "It provides ")
    .replace(/^supports\s+/i, "It supports ")
    .replace(/^builds\s+/i, "It builds ")
    .replace(/^creates?\s+/i, "It creates ")
    .replace(/^generates?\s+/i, "It generates ")
    .replace(/^allows\s+/i, "It allows ")
    .replace(/^enables\s+/i, "It enables ")
    .replace(/^turns\s+/i, "It turns ")
    .replace(/^makes\s+/i, "It makes ")
    .trim();

  return sentence(normalized);
}

function cleanUrl(rawUrl) {
  const candidates = [...rawUrl.matchAll(/https?:\/\/[^\s)]+/g)].map((match) =>
    match[0].replace(/\]+$/, "")
  );

  if (candidates.length === 0) {
    return "";
  }

  const first = candidates[0];
  if (first.includes("](")) {
    return first.split("](").pop() ?? first;
  }

  return first;
}

function extractToolLine(line) {
  if (!line.trim().startsWith("-")) {
    return null;
  }

  const nameMatch = line.match(/\[([^\]]+)\]/);
  if (!nameMatch) {
    return null;
  }

  const rawUrls = [...line.matchAll(/https?:\/\/[^\s)]+/g)];
  if (rawUrls.length === 0) {
    return null;
  }

  const name = cleanMarkdown(nameMatch[1]);
  const link = cleanUrl(line);
  const withoutBullet = line.replace(/^-+\s*/, "").trim();
  const parts = withoutBullet.split(/\s[-–—]\s/).map((part) => cleanMarkdown(part));
  const description = parts.length > 1 ? parts[parts.length - 1] : `${name} is an AI tool.`;

  if (!name || !link || !description) {
    return null;
  }

  return {
    name,
    link,
    description: sentence(description)
  };
}

function inferPrimaryCategory(heading, fallback) {
  const normalized = slugify(heading).replace(/-/g, " ");
  return PRIMARY_CATEGORY_MAP[normalized] ?? fallback;
}

function buildTags(category, subcategory, originalDescription, sourceLabel) {
  const tags = new Set([category, subcategory, sourceLabel]);

  const description = originalDescription.toLowerCase();
  const keywordMap = [
    ["free", "Free"],
    ["open source", "Open Source"],
    ["opensource", "Open Source"],
    ["seo", "SEO"],
    ["video", "Video"],
    ["image", "Image"],
    ["audio", "Audio"],
    ["voice", "Voice"],
    ["marketing", "Marketing"],
    ["chat", "Chatbot"],
    ["code", "Code"],
    ["developer", "Developer"],
    ["search", "Search"],
    ["productivity", "Productivity"],
    ["api", "API"],
    ["automation", "Automation"]
  ];

  keywordMap.forEach(([needle, tag]) => {
    if (description.includes(needle)) {
      tags.add(tag);
    }
  });

  return [...tags]
    .filter(Boolean)
    .map((tag) => tag.trim())
    .filter((tag, index, array) => array.indexOf(tag) === index)
    .slice(0, 6);
}

function inferAccessType({ description, link }) {
  const haystack = `${description} ${link}`.toLowerCase();

  const freeSignals = [
    " free ",
    "free.",
    "free,",
    "free-",
    "free-to-use",
    "free tool",
    "for free",
    "no-signup",
    "open source",
    "opensource",
    "#opensource",
    "github.com"
  ];

  const freemiumSignals = ["free trial", "free plan", "trial", "get 5 free", "offers a free", "starts free"];

  if (freemiumSignals.some((signal) => haystack.includes(signal))) {
    return "freemium";
  }

  if (freeSignals.some((signal) => haystack.includes(signal))) {
    return "free";
  }

  return "paid";
}

function rewriteDescription({ name, category, subcategory, originalDescription, slug }) {
  const cleanOriginal = normalizeStandaloneSentence(
    cleanMarkdown(originalDescription)
      .replace(new RegExp(`^${name}\\s+`, "i"), "")
      .replace(/^by\s+.+?\s+is\s+/i, "It is ")
      .trim()
  );
  const categoryLabel = CATEGORY_CONFIG[category]?.seoLabel ?? "AI tools";
  const subcategoryLabel = subcategory === "General" ? categoryLabel : subcategory.toLowerCase();
  const variants = [
    `${name} is ${withIndefiniteArticle(categoryLabel)} platform built for ${subcategoryLabel} workflows. ${cleanOriginal} It is a strong fit for users comparing the best AI tools in 2026.`,
    `If you are comparing the best ${categoryLabel} in 2026, ${name} stands out for ${subcategoryLabel} use cases. ${cleanOriginal} It is worth a look if you want a cleaner shortlist of AI tools.`,
    `${name} belongs in any shortlist of ${categoryLabel} for ${subcategoryLabel} workflows. ${cleanOriginal} It can help teams move faster without adding unnecessary complexity.`,
    `If you are researching ${categoryLabel} in 2026, ${name} is aimed at ${subcategoryLabel} work. ${cleanOriginal} It is especially relevant for buyers looking for practical AI tools instead of hype.`
  ];

  return variants[hash(slug) % variants.length];
}

function hash(value) {
  return [...value].reduce((accumulator, char) => accumulator + char.charCodeAt(0), 0);
}

function buildFeatureList(tool) {
  const features = new Set();
  const original = tool.originalDescription.toLowerCase();

  features.add(`${tool.subcategory} workflow support`);
  features.add(`Built for ${CATEGORY_CONFIG[tool.category]?.seoLabel ?? "AI"} discovery`);

  if (original.includes("api")) features.add("API or integration potential");
  if (original.includes("real-time")) features.add("Real-time assistance");
  if (original.includes("chat")) features.add("Conversational interface");
  if (original.includes("automation")) features.add("Workflow automation");
  if (original.includes("open source") || original.includes("opensource")) {
    features.add("Open-source friendly setup");
  }
  if (original.includes("free")) features.add("Accessible free entry point");
  if (original.includes("video")) features.add("Media generation or editing");
  if (original.includes("image")) features.add("Visual content support");
  if (original.includes("analytics")) features.add("Performance tracking");

  return [...features].slice(0, 4);
}

function buildUseCases(tool) {
  const categoryUseCases = {
    Text: ["Write first drafts faster", "Summarize research and documents", "Create SEO-friendly content"],
    Code: ["Speed up coding tasks", "Review or test code", "Prototype product ideas faster"],
    Image: ["Generate campaign visuals", "Edit images without complex software", "Create branded creative assets"],
    Video: ["Turn scripts into videos", "Repurpose long-form content", "Produce ads and social clips faster"],
    Audio: ["Create voiceovers at scale", "Clone or enhance voices", "Generate podcast-ready audio"],
    Marketing: ["Launch campaigns faster", "Improve SEO and content performance", "Automate repetitive growth work"],
    "Phone Calls": ["Automate inbound calls", "Qualify leads by phone", "Handle routine customer conversations"],
    Other: ["Explore niche AI workflows", "Test new productivity ideas", "Compare emerging AI tools"],
    "Editor's Choice": ["Compare standout AI products", "Find popular tools quickly", "Shortlist proven options"]
  };

  return (categoryUseCases[tool.category] ?? categoryUseCases.Other).slice(0, 3);
}

function buildPros(tool) {
  const pros = new Set([
    `Focused on ${tool.subcategory.toLowerCase()} use cases`,
    "Useful for teams evaluating the best AI tools quickly",
    "Designed to reduce manual work in day-to-day workflows"
  ]);

  const original = tool.originalDescription.toLowerCase();
  if (original.includes("free")) pros.add("Easy to test without a large upfront commitment");
  if (original.includes("open source") || original.includes("opensource")) {
    pros.add("Open-source angle can improve flexibility and trust");
  }
  if (original.includes("api")) pros.add("Integration potential for custom stacks");

  return [...pros].slice(0, 3);
}

function buildCons(tool) {
  const cons = [
    "Output quality still depends on prompts, setup, or source inputs",
    "Advanced plans may be required for teams with heavier usage",
    `You will want to compare it against related ${tool.subcategory.toLowerCase()} options before deciding`
  ];

  return cons.slice(0, 3);
}

function parseSource({ file, defaultCategory, sourceLabel }) {
  const content = fs.readFileSync(path.join(ROOT, file), "utf8");
  const lines = content.split(/\r?\n/);
  const tools = [];

  let currentPrimary = defaultCategory;
  let currentSubcategory = "General";

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      continue;
    }

    const headingMatch = line.match(/^(#{2,3})\s+(.*)$/);
    if (headingMatch) {
      const heading = normalizeHeading(headingMatch[2]);
      const maybePrimary = inferPrimaryCategory(heading, null);

      if (maybePrimary) {
        currentPrimary = maybePrimary;
        currentSubcategory = "General";
        continue;
      }

      if (currentPrimary) {
        currentSubcategory = heading;
      }

      continue;
    }

    if (!currentPrimary) {
      continue;
    }

    const entry = extractToolLine(line);
    if (!entry) {
      continue;
    }

    const categoryConfig = CATEGORY_CONFIG[currentPrimary] ?? CATEGORY_CONFIG.Other;
    const slug = slugify(entry.name);
    const originalDescription = sentence(entry.description);
    const description = rewriteDescription({
      name: entry.name,
      category: currentPrimary,
      subcategory: currentSubcategory,
      originalDescription,
      slug
    });

    tools.push({
      name: entry.name,
      slug,
      category: currentPrimary,
      categoryLabel: categoryConfig.label,
      categorySlug: categoryConfig.slug,
      subcategory: currentSubcategory,
      description,
      originalDescription,
      link: entry.link,
      accessType: inferAccessType({
        description: originalDescription,
        link: entry.link
      }),
      tags: buildTags(currentPrimary, currentSubcategory, originalDescription, sourceLabel),
      features: [],
      useCases: [],
      pros: [],
      cons: [],
      featured: currentPrimary === "Editor's Choice",
      trending: TRENDING_SLUGS.has(slug),
      sourceFile: file
    });
  }

  return tools;
}

function mergeTools(tools) {
  const bySlug = new Map();

  for (const tool of tools) {
    const existing = bySlug.get(tool.slug);

    if (!existing) {
      bySlug.set(tool.slug, tool);
      continue;
    }

    const merged = {
      ...existing,
      link: existing.link.length >= tool.link.length ? existing.link : tool.link,
      accessType:
        existing.accessType === "free" || tool.accessType === "free"
          ? "free"
          : existing.accessType === "freemium" || tool.accessType === "freemium"
            ? "freemium"
            : "paid",
      originalDescription:
        existing.originalDescription.length >= tool.originalDescription.length
          ? existing.originalDescription
          : tool.originalDescription,
      description:
        existing.description.length >= tool.description.length ? existing.description : tool.description,
      tags: [...new Set([...existing.tags, ...tool.tags])],
      featured: existing.featured || tool.featured,
      trending: existing.trending || tool.trending
    };

    bySlug.set(tool.slug, merged);
  }

  return [...bySlug.values()]
    .map((tool) => {
      const enriched = {
        ...tool,
        features: buildFeatureList(tool),
        useCases: buildUseCases(tool),
        pros: buildPros(tool),
        cons: buildCons(tool)
      };

      return enriched;
    })
    .sort((left, right) => left.name.localeCompare(right.name));
}

function buildAlternatives(tools) {
  return tools.map((tool) => {
    const alternatives = tools
      .filter(
        (candidate) =>
          candidate.slug !== tool.slug &&
          candidate.categorySlug === tool.categorySlug &&
          (candidate.subcategory === tool.subcategory || candidate.trending || candidate.featured)
      )
      .slice(0, 4)
      .map((candidate) => ({
        name: candidate.name,
        slug: candidate.slug,
        categorySlug: candidate.categorySlug
      }));

    return {
      ...tool,
      alternatives
    };
  });
}

function ensureOutputDirectory() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

function main() {
  const tools = SOURCE_FILES.flatMap(parseSource);
  const merged = mergeTools(tools);
  const withAlternatives = buildAlternatives(merged);

  ensureOutputDirectory();
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(withAlternatives, null, 2) + "\n");

  console.log(`Generated ${withAlternatives.length} tools into ${path.relative(ROOT, OUTPUT_FILE)}`);
}

main();
