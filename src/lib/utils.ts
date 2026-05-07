import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const DEFAULT_SITE_URL = "https://allinoneai.site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function titleCase(value: string) {
  return value
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getSiteUrl() {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const siteUrl = configuredSiteUrl || DEFAULT_SITE_URL;

  return siteUrl.endsWith("/") ? siteUrl.slice(0, -1) : siteUrl;
}

export function getCanonicalUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const trimmed = path.trim();
  const normalizedPath = trimmed ? trimmed : "/";
  const pathname = normalizedPath.startsWith("/") ? normalizedPath : `/${normalizedPath}`;

  const url = new URL(pathname, `${getSiteUrl()}/`);
  let canonical = url.toString();

  if (url.pathname !== "/" && canonical.endsWith("/")) {
    canonical = canonical.slice(0, -1);
  }

  return canonical;
}

export function absoluteUrl(path = "/") {
  return getCanonicalUrl(path);
}

export function chunk<T>(items: T[], size: number) {
  const output: T[][] = [];
  for (let index = 0; index < items.length; index += size) {
    output.push(items.slice(index, index + size));
  }
  return output;
}
