import { Search } from "lucide-react";

import { cn } from "@/lib/utils";

export function GlobalSearchForm({
  defaultValue = "",
  compact = false,
  className
}: Readonly<{
  defaultValue?: string;
  compact?: boolean;
  className?: string;
}>) {
  return (
    <form
      action="/search"
      className={cn(
        "flex items-center gap-3 rounded-full border border-stone-200 bg-white px-4 shadow-sm",
        compact ? "h-11 min-w-[260px]" : "h-14 w-full max-w-2xl",
        className
      )}
    >
      <Search className="size-4 shrink-0 text-stone-400" />
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search AI tools, categories, tags, or use cases"
        className="min-w-0 flex-1 bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
      />
      <button
        type="submit"
        className={cn(
          "shrink-0 rounded-full bg-stone-950 font-semibold text-white transition hover:bg-stone-800",
          compact ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm"
        )}
      >
        Search
      </button>
    </form>
  );
}
