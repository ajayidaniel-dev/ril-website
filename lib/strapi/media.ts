import { getCmsBaseUrl } from "@/lib/strapi/client";

export function toCmsMediaUrl(path?: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${getCmsBaseUrl()}${path}`;
}
