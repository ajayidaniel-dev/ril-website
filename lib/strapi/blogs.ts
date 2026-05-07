import { strapiFetch, type QueryParams } from "@/lib/strapi/client";
import { toCmsMediaUrl } from "@/lib/strapi/media";
import type {
  BlogContentBlock,
  BlogInlineText,
  BlogPost,
} from "@/types/blog-post";

type StrapiEntity = {
  id?: number | string;
  documentId?: string;
  attributes?: Record<string, unknown>;
  [key: string]: unknown;
};

type StrapiCollectionResponse<T> = {
  data: T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
};

type StrapiBlocksNode = {
  type?: string;
  level?: number;
  children?: StrapiBlocksNode[];
  code?: string;
  language?: string;
  text?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  url?: string;
  format?: "ordered" | "unordered";
  image?: {
    url?: string;
    alternativeText?: string | null;
    caption?: string | null;
  };
};

function pickField<T>(entity: StrapiEntity, key: string): T | undefined {
  if (key in entity) return entity[key] as T | undefined;
  return entity.attributes?.[key] as T | undefined;
}

function pickArray(entity: StrapiEntity, key: string): StrapiEntity[] {
  const direct = pickField<unknown>(entity, key);
  if (!direct) return [];
  if (Array.isArray(direct)) return direct as StrapiEntity[];
  if (typeof direct === "object" && "data" in (direct as Record<string, unknown>)) {
    const nested = (direct as { data?: unknown }).data;
    if (Array.isArray(nested)) return nested as StrapiEntity[];
  }
  return [];
}

function pickMediaUrl(entity: StrapiEntity, key: string): string | null {
  const media = pickField<unknown>(entity, key);
  if (!media) return null;

  if (typeof media === "object" && media !== null && "url" in media) {
    return toCmsMediaUrl((media as { url?: string }).url ?? null);
  }
  if (typeof media === "object" && media !== null && "data" in media) {
    const nested = (media as { data?: StrapiEntity | null }).data;
    if (!nested) return null;
    return toCmsMediaUrl(pickField<string>(nested, "url") ?? null);
  }
  return null;
}

function flattenText(node: StrapiBlocksNode): string {
  if (node.text) return node.text;
  if (!node.children || node.children.length === 0) return "";
  return node.children.map((child) => flattenText(child)).join("").trim();
}

function mapInline(node: StrapiBlocksNode): BlogInlineText[] {
  if (node.type === "text" || (!node.type && typeof node.text === "string")) {
    const text = node.text ?? "";
    if (!text) return [];
    return [
      {
        text,
        bold: node.bold || undefined,
        italic: node.italic || undefined,
        underline: node.underline || undefined,
        strikethrough: node.strikethrough || undefined,
        code: node.type === "code" || Boolean(node.code) || undefined,
      },
    ];
  }

  if (node.type === "link") {
    const text = flattenText(node);
    if (!text) return [];
    return [{ text, href: node.url }];
  }

  if (!node.children) return [];
  return node.children.flatMap((child) => mapInline(child));
}

function mapListItems(node: StrapiBlocksNode): BlogInlineText[][] {
  if (!node.children || node.children.length === 0) return [];
  const items: BlogInlineText[][] = [];
  for (const child of node.children) {
    if (child.type !== "list-item") continue;
    const lines = child.children?.flatMap((n) => mapInline(n)) ?? [];
    if (lines.length > 0) items.push(lines);
  }
  return items;
}

function mapBlocksToContentBlocks(blocks: unknown): BlogContentBlock[] {
  if (!Array.isArray(blocks)) return [];
  const nodes = blocks as StrapiBlocksNode[];
  const mapped: BlogContentBlock[] = [];

  for (const node of nodes) {
    if (node.type === "paragraph") {
      const children = mapInline(node);
      if (children.length > 0) mapped.push({ type: "paragraph", children });
      continue;
    }
    if (node.type === "heading") {
      const children = mapInline(node);
      if (children.length > 0) {
        mapped.push({
          type: "heading",
          level: node.level,
          children,
        });
      }
      continue;
    }
    if (node.type === "list") {
      const items = mapListItems(node);
      if (items.length > 0) {
        mapped.push({
          type: "list",
          format: node.format === "ordered" ? "ordered" : "unordered",
          items,
        });
      }
      continue;
    }
    if (node.type === "quote") {
      const children = mapInline(node);
      if (children.length > 0) mapped.push({ type: "quote", children });
      continue;
    }
    if (node.type === "code") {
      const code = (node.code ?? flattenText(node)).trim();
      if (code) mapped.push({ type: "code", code, language: node.language });
      continue;
    }
    if (node.type === "image" && node.image?.url) {
      const url = toCmsMediaUrl(node.image.url);
      if (url) {
        mapped.push({
          type: "image",
          url,
          alt: node.image.alternativeText ?? undefined,
          caption: node.image.caption ?? undefined,
        });
      }
      continue;
    }
  }

  return mapped;
}

function getBodyBlocks(entity: StrapiEntity): unknown {
  const body = pickField<unknown>(entity, "body");
  if (Array.isArray(body)) return body;
  return pickField<unknown>(entity, "bodyBlocks");
}

function estimateReadTime(body: string): string {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 220));
  return `${mins} min read`;
}

function formatDateDisplay(value?: string): string {
  if (!value) return "Date TBA";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(d);
}

function isFeaturedCategory(value?: string | null): boolean {
  if (!value) return false;
  return value.trim().toLowerCase() === "featured";
}

function mapStrapiPostToBlogPost(entity: StrapiEntity): BlogPost {
  const title = pickField<string>(entity, "title") ?? "Untitled";
  const slug = pickField<string>(entity, "slug") ?? "";
  const excerpt = pickField<string>(entity, "excerpt") ?? "";
  const publishDate = pickField<string>(entity, "publishDate");
  const rawBody = pickField<unknown>(entity, "body");
  const body = typeof rawBody === "string" ? rawBody : "";
  const blocks = mapBlocksToContentBlocks(getBodyBlocks(entity));
  const categories = pickArray(entity, "categories");
  const normalizedCategories = categories.map((cat) => ({
    name: pickField<string>(cat, "name") ?? "",
    slug: pickField<string>(cat, "slug") ?? "",
  }));
  const featured = normalizedCategories.some(
    (cat) => isFeaturedCategory(cat.slug) || isFeaturedCategory(cat.name),
  );
  const primaryCategory =
    normalizedCategories.find(
      (cat) =>
        !isFeaturedCategory(cat.slug) &&
        !isFeaturedCategory(cat.name) &&
        (cat.slug || cat.name),
    ) ?? normalizedCategories.find((cat) => cat.slug || cat.name);
  const categoryLabel = primaryCategory?.name || "General";
  const categorySlug = primaryCategory?.slug || "general";
  const categorySlugs = categories
    .map((cat) => pickField<string>(cat, "slug"))
    .filter((slug): slug is string => Boolean(slug))
    .filter((slug) => !isFeaturedCategory(slug));
  const tags = pickArray(entity, "tags")
    .map((tag) => pickField<string>(tag, "name"))
    .filter((tag): tag is string => Boolean(tag));

  const finalBody =
    body.trim().length > 0
      ? body
      : blocks
          .filter((b) => b.type === "paragraph" || b.type === "heading")
          .map((b) => {
            if ("children" in b) {
              return b.children.map((c) => c.text).join("");
            }
            return "";
          })
          .filter(Boolean)
          .join("\n\n");

  return {
    id: String(entity.documentId ?? entity.id ?? slug),
    slug,
    title,
    excerpt,
    category: categorySlug || "general",
    categorySlug: categorySlug || undefined,
    categoryLabel,
    categorySlugs: categorySlugs.length > 0 ? categorySlugs : undefined,
    dateDisplay: formatDateDisplay(publishDate),
    readTime: estimateReadTime(finalBody || excerpt || title),
    coverImage:
      pickMediaUrl(entity, "coverImage") ?? "/assets/images/programs/demo-days.jpg",
    body: finalBody || excerpt || title,
    contentBlocks: blocks.length > 0 ? blocks : undefined,
    tags: tags.length > 0 ? tags : undefined,
    featured,
  };
}

export async function fetchBlogPosts({
  page = 1,
  pageSize = 10,
}: {
  page?: number;
  pageSize?: number;
} = {}): Promise<{ posts: BlogPost[]; total: number; pageCount: number }> {
  const query: QueryParams = {
    fields: ["title", "slug", "excerpt", "publishDate", "authorName", "body"],
    populate: ["coverImage", "categories", "tags"],
    sort: "publishDate:desc",
    pagination: { page, pageSize, withCount: true },
  };

  const response = await strapiFetch<StrapiCollectionResponse<StrapiEntity>>({
    path: "/blog-posts",
    query,
    revalidateSeconds: 300,
  });

  const posts = response.data.map(mapStrapiPostToBlogPost).filter((p) => p.slug);
  const pagination = response.meta?.pagination;
  return {
    posts,
    total: pagination?.total ?? posts.length,
    pageCount: pagination?.pageCount ?? 1,
  };
}

export async function fetchBlogPostBySlug(
  slug: string,
): Promise<BlogPost | null> {
  const query: QueryParams = {
    filters: { slug: { $eq: slug } },
    fields: ["title", "slug", "excerpt", "publishDate", "authorName", "body"],
    populate: ["coverImage", "categories", "tags"],
    pagination: { page: 1, pageSize: 1 },
  };

  const response = await strapiFetch<StrapiCollectionResponse<StrapiEntity>>({
    path: "/blog-posts",
    query,
    revalidateSeconds: 300,
  });

  const first = response.data[0];
  return first ? mapStrapiPostToBlogPost(first) : null;
}

export async function fetchBlogCategories(): Promise<
  Array<{ id: string; name: string; slug: string; description?: string }>
> {
  const query: QueryParams = {
    fields: ["name", "slug", "description"],
    sort: "name:asc",
    pagination: { page: 1, pageSize: 100 },
  };

  const response = await strapiFetch<StrapiCollectionResponse<StrapiEntity>>({
    path: "/blog-categories",
    query,
    revalidateSeconds: 600,
  });

  return response.data
    .map((item) => ({
      id: String(item.documentId ?? item.id ?? ""),
      name: pickField<string>(item, "name") ?? "",
      slug: pickField<string>(item, "slug") ?? "",
      description: pickField<string>(item, "description") ?? undefined,
    }))
    .filter((entry) => entry.id && entry.name && entry.slug);
}
