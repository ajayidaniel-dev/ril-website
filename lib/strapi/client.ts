import { getCmsUrl } from "@/lib/env";

type Primitive = string | number | boolean;
type QueryLeaf = Primitive | null | undefined;
type QueryParam = QueryLeaf | QueryObject | QueryParam[];

interface QueryObject {
  [key: string]: QueryParam;
}

export type QueryParams = QueryObject;

function appendQuery(
  params: URLSearchParams,
  key: string,
  value: QueryParam,
): void {
  if (value == null) return;

  if (Array.isArray(value)) {
    for (const entry of value) {
      if (entry == null) continue;
      if (typeof entry === "object") {
        appendQuery(params, key, entry as QueryParams);
      } else {
        params.append(key, String(entry));
      }
    }
    return;
  }

  if (typeof value === "object") {
    for (const [childKey, childValue] of Object.entries(value)) {
      appendQuery(params, `${key}[${childKey}]`, childValue);
    }
    return;
  }

  params.append(key, String(value));
}

export function toStrapiQueryString(query?: QueryParams): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    appendQuery(params, key, value);
  }
  const serialized = params.toString();
  return serialized ? `?${serialized}` : "";
}

export function getCmsBaseUrl(): string {
  return getCmsUrl().replace(/\/+$/, "");
}

export async function strapiFetch<T>({
  path,
  query,
  init,
  revalidateSeconds = 300,
}: {
  path: string;
  query?: QueryParams;
  init?: RequestInit;
  revalidateSeconds?: number | false;
}): Promise<T> {
  const baseUrl = getCmsBaseUrl();
  const route = path.startsWith("/api") ? path : `/api${path}`;
  const url = `${baseUrl}${route}${toStrapiQueryString(query)}`;

  const nextConfig =
    revalidateSeconds === false ? undefined : { revalidate: revalidateSeconds };

  const response = await fetch(url, {
    ...init,
    next: nextConfig,
    headers: {
      Accept: "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(
      `Strapi request failed (${response.status}) for ${route}`,
    );
  }

  return (await response.json()) as T;
}
