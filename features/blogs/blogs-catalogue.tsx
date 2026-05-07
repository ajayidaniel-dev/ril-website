"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { BlogFeaturedCard } from "@/components/blog/blog-featured-card";
import { BlogPostCard } from "@/components/blog/blog-post-card";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/cn";
import { BLOG_PAGE_SIZE } from "@/constants/blogs";
import type { BlogCategoryFilterId, BlogPost } from "@/types/blog-post";

export interface BlogFilterTab {
  id: BlogCategoryFilterId;
  label: string;
}

interface BlogsCatalogueProps {
  posts: BlogPost[];
  tabs: BlogFilterTab[];
  featuredHeading: string;
  gridHeading: string;
}

function matchesCategory(post: BlogPost, filterId: BlogCategoryFilterId) {
  if (filterId === "all") return true;
  if (filterId === "featured") return Boolean(post.featured);
  if (post.category === filterId) return true;
  return post.categorySlugs?.includes(filterId) ?? false;
}

function matchesSearch(post: BlogPost, q: string) {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return (
    post.title.toLowerCase().includes(s) ||
    post.excerpt.toLowerCase().includes(s)
  );
}

export function BlogsCatalogue({
  posts,
  tabs,
  featuredHeading,
  gridHeading,
}: BlogsCatalogueProps) {
  const featured = useMemo(
    () => posts.find((p) => p.featured),
    [posts],
  );
  const [filterId, setFilterId] = useState<BlogCategoryFilterId>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      posts.filter(
        (p) => matchesCategory(p, filterId) && matchesSearch(p, search),
      ),
    [posts, filterId, search],
  );

  const showFeatured =
    !search.trim() &&
    featured != null &&
    filtered.some((p) => p.slug === featured.slug) &&
    (filterId === "all" ||
      filterId === "featured" ||
      featured.category === filterId ||
      (featured.categorySlugs?.includes(filterId) ?? false));

  const gridSource = useMemo(() => {
    if (!showFeatured || featured == null) return filtered;
    return filtered.filter((p) => p.slug !== featured.slug);
  }, [filtered, showFeatured, featured]);

  const totalPages = Math.max(
    1,
    Math.ceil(gridSource.length / BLOG_PAGE_SIZE),
  );
  const clampedPage = Math.min(Math.max(1, page), totalPages);

  const pageSlice = useMemo(() => {
    const start = (clampedPage - 1) * BLOG_PAGE_SIZE;
    return gridSource.slice(start, start + BLOG_PAGE_SIZE);
  }, [gridSource, clampedPage]);

  function setFilter(next: BlogCategoryFilterId) {
    setFilterId(next);
    setPage(1);
  }

  function goPrev() {
    setPage((p) => {
      const c = Math.min(Math.max(1, p), totalPages);
      return Math.max(1, c - 1);
    });
  }

  function goNext() {
    setPage((p) => {
      const c = Math.min(Math.max(1, p), totalPages);
      return Math.min(totalPages, c + 1);
    });
  }

  return (
    <section className="border-t border-muted-border bg-background py-12 sm:py-14 lg:py-16">
      <Container className="max-w-[1280px]">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-6 border-b border-muted-border pb-px sm:gap-8">
            {tabs.map((tab) => {
              const active = filterId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "-mb-px border-b-2 pb-3 text-sm font-semibold transition-colors sm:text-base",
                    active
                      ? "border-brand text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              placeholder="Search…"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-11 rounded-full border-muted-border bg-card pl-10 pr-4"
              aria-label="Search articles"
            />
          </div>
        </div>

        {showFeatured && featured ? (
          <div className="mb-14 sm:mb-16 lg:mb-20">
            <p className="mb-6 text-lg font-semibold text-brand sm:text-xl">
              {featuredHeading}
            </p>
            <BlogFeaturedCard post={featured} />
          </div>
        ) : null}

        <h2 className="mb-8 text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
          {gridHeading}
        </h2>

        {pageSlice.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-muted-border bg-muted/30 px-6 py-14 text-center sm:px-10 sm:py-16">
            <div className="mx-auto max-w-2xl">
              <h3 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
                No blog posts yet
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                We&apos;re preparing new stories from inside the lab. Check back
                soon for updates on programs, innovation, and community
                highlights.
              </p>
              <div className="mt-8 flex justify-center">
                <BrandButton href="/contact" variant="surface">
                  Get in Touch
                </BrandButton>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {pageSlice.map((post) => (
                <BlogPostCard key={post.id} post={post} />
              ))}
            </div>

            {totalPages > 1 ? (
              <nav
                className="mt-12 flex items-center justify-center gap-3 sm:gap-4"
                aria-label="Pagination"
              >
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={clampedPage <= 1}
                  aria-label="Previous page"
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EBEBEB] bg-white text-[#212120] transition-colors",
                    clampedPage <= 1
                      ? "cursor-not-allowed opacity-40"
                      : "hover:bg-[#FAFAFA]",
                  )}
                >
                  <ArrowLeft className="h-5 w-5" strokeWidth={2} />
                </button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => {
                    const active = clampedPage === num;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPage(num)}
                        aria-label={`Page ${num}`}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                          active
                            ? "bg-brand text-white"
                            : "border border-[#EBEBEB] bg-white text-[#BABABA] hover:text-[#212120]",
                        )}
                      >
                        {String(num).padStart(2, "0")}
                      </button>
                    );
                  },
                )}

                <button
                  type="button"
                  onClick={goNext}
                  disabled={clampedPage >= totalPages}
                  aria-label="Next page"
                  className={cn(
                    "flex size-11 shrink-0 items-center justify-center rounded-full border border-[#EBEBEB] bg-white text-[#212120] transition-colors",
                    clampedPage >= totalPages
                      ? "cursor-not-allowed opacity-40"
                      : "hover:bg-[#FAFAFA]",
                  )}
                >
                  <ArrowRight className="h-5 w-5" strokeWidth={2} />
                </button>
              </nav>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
