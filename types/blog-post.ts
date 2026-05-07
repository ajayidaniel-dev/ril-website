/** Filter ids for the listing tabs — dynamic for Strapi categories. */
export type BlogCategoryFilterId = string;

export interface BlogInlineText {
  text: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  code?: boolean;
  href?: string;
}

/**
 * Rich article body for `/blogs/[slug]`.
 * Strapi: map blocks from rich text / dynamic zone into this shape.
 */
export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "code"; code: string }
  | { type: "paragraph"; children: BlogInlineText[] }
  | { type: "heading"; level?: number; children: BlogInlineText[] }
  | { type: "code"; code: string; language?: string }
  | { type: "list"; format: "ordered" | "unordered"; items: BlogInlineText[][] }
  | { type: "image"; url: string; alt?: string; caption?: string }
  | { type: "quote"; children: BlogInlineText[] };

/**
 * Blog article shape used on `/blogs` and `/blogs/[slug]`.
 * Later: map Strapi fields (e.g. `attributes.title`, `attributes.slug`, rich text) into this shape.
 */
export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Primary category key used for tab filtering */
  category: string;
  /** Primary category slug from CMS (if available) */
  categorySlug?: string;
  /** Display label, e.g. "Education" */
  categoryLabel: string;
  /** Full category slugs attached to post */
  categorySlugs?: string[];
  /** Shown on cards, e.g. "Feb. 27, 2023" */
  dateDisplay: string;
  readTime: string;
  coverImage: string;
  /** One hero row on the listing — only one post should be `true` */
  featured?: boolean;
  /**
   * Fallback plain body when `contentBlocks` is omitted (split on blank lines into paragraphs).
   */
  body: string;
  /** Structured detail content — overrides `body` on the article page when present */
  contentBlocks?: BlogContentBlock[];
  /** Hashtags without `#` prefix; we render `#` in the UI */
  tags?: string[];
  views?: number;
  /** Line above tags, e.g. thanks line */
  closing?: string;
  /** Optional curated “more articles” — else same-category fill from the catalogue */
  relatedSlugs?: string[];
}
