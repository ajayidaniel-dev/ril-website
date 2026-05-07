import Image from "next/image";
import { BarChart2 } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleBlocks } from "@/components/blog/blog-article-blocks";
import { BlogArticleRelated } from "@/components/blog/blog-article-related";
import { Container } from "@/components/ui/container";
import { fetchBlogPostBySlug, fetchBlogPosts } from "@/lib/strapi/blogs";
import type { BlogPost } from "@/types/blog-post";

export async function generateStaticParams() {
  try {
    const { posts } = await fetchBlogPosts({ page: 1, pageSize: 200 });
    return posts.map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let post: BlogPost | null = null;
  try {
    post = await fetchBlogPostBySlug(slug);
  } catch {
    post = null;
  }
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post: BlogPost | null = null;
  let related: BlogPost[] = [];

  try {
    const [cmsPost, cmsListing] = await Promise.all([
      fetchBlogPostBySlug(slug),
      fetchBlogPosts({ page: 1, pageSize: 50 }),
    ]);

    if (cmsPost) {
      post = cmsPost;
      const others = cmsListing.posts.filter((item) => item.slug !== cmsPost.slug);
      const target = new Set([
        cmsPost.category,
        ...(cmsPost.categorySlugs ?? []),
      ]);
      const sameCategory = others.filter((item) => {
        const source = new Set([item.category, ...(item.categorySlugs ?? [])]);
        return Array.from(source).some((entry) => target.has(entry));
      });
      const rest = others.filter((item) => !sameCategory.includes(item));
      related = [...sameCategory, ...rest].slice(0, 2);
    }
  } catch {
    post = null;
    related = [];
  }

  if (!post) notFound();
  const paragraphs = post.body.trim()
    ? post.body.split(/\n\n+/).filter(Boolean)
    : [];
  const showOutro =
    Boolean(post.closing) ||
    (post.tags && post.tags.length > 0) ||
    post.views != null;

  return (
    <>
      <article className="border-b border-muted-border bg-background pb-4 pt-[calc(84px+2rem)] sm:pt-[calc(84px+2.5rem)] lg:pt-[calc(84px+3rem)]">
        <Container className="max-w-[1220px]">
          <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-brand bg-brand-surface px-4 py-2">
            <span
              className="size-2.5 shrink-0 rounded-full bg-brand"
              aria-hidden
            />
            <span className="text-[15px] font-medium text-foreground">
              {post.categoryLabel}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-[1.12] tracking-[-0.04em] text-foreground sm:text-4xl lg:text-[44px]">
            {post.title}
          </h1>
          <p className="sr-only">{post.excerpt}</p>
          <p className="mt-4 text-sm font-medium text-muted-foreground sm:text-base">
            {post.dateDisplay}
            <span className="mx-2 text-muted-border">·</span>
            {post.readTime}
          </p>

          <div className="relative mt-8 aspect-16/10 w-full overflow-hidden rounded-2xl bg-muted sm:mt-10">
            <Image
              src={post.coverImage}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 768px) 720px, 100vw"
              priority
            />
          </div>

          <div className="mt-8 rounded-2xl border border-muted-border bg-card p-6 shadow-[0_1px_0_rgba(0,0,0,0.02)] sm:mt-10 sm:p-8 lg:p-10">
            {post.contentBlocks && post.contentBlocks.length > 0 ? (
              <BlogArticleBlocks blocks={post.contentBlocks} />
            ) : (
              <div className="max-w-none">
                {paragraphs.map((block, i) => (
                  <p
                    key={i}
                    className="text-base leading-relaxed text-foreground/90 sm:text-lg [&+&]:mt-5"
                  >
                    {block}
                  </p>
                ))}
              </div>
            )}

            {showOutro ? (
              <footer className="mt-10 border-t border-muted-border pt-8">
                {post.closing ? (
                  <p className="text-base leading-relaxed text-foreground/90 sm:text-lg">
                    {post.closing}
                  </p>
                ) : null}

                {post.tags && post.tags.length > 0 ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <li key={tag}>
                        <span className="inline-flex rounded-full border border-muted-border bg-background px-3 py-1.5 text-xs font-medium text-foreground sm:text-sm">
                          #{tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {post.views != null ? (
                  <p className="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <BarChart2
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      aria-hidden
                    />
                    <span>{post.views} views</span>
                  </p>
                ) : null}
              </footer>
            ) : null}
          </div>
        </Container>
      </article>

      <BlogArticleRelated posts={related} />
    </>
  );
}
