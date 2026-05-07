import type { Metadata } from "next";
import { BLOG_PAGE } from "@/constants/blogs";
import { BlogHero } from "@/features/blogs/blog-hero";
import { BlogNewsletterCta } from "@/features/blogs/blog-newsletter-cta";
import type { BlogFilterTab } from "@/features/blogs/blogs-catalogue";
import { BlogsCatalogue } from "@/features/blogs/blogs-catalogue";
import { fetchBlogCategories, fetchBlogPosts } from "@/lib/strapi/blogs";

export const metadata: Metadata = {
  title: "Blog",
  description: BLOG_PAGE.hero.description,
};

export default async function BlogsPage() {
  let posts: Awaited<ReturnType<typeof fetchBlogPosts>>["posts"] = [];
  let tabs: BlogFilterTab[] = [
    { id: "all", label: "All Articles" },
    { id: "featured", label: "Featured" },
  ];
  try {
    const [response, categories] = await Promise.all([
      fetchBlogPosts({ page: 1, pageSize: 50 }),
      fetchBlogCategories(),
    ]);
    posts = response.posts;
    const categoryTabs = categories.map((category) => ({
      id: category.slug,
      label: category.name,
    }))
    .filter(
      (tab) =>
        tab.id.trim().toLowerCase() !== "featured" &&
        tab.label.trim().toLowerCase() !== "featured",
    );
    const seen = new Set(tabs.map((tab) => tab.id));
    tabs = [
      ...tabs,
      ...categoryTabs.filter((tab) => !seen.has(tab.id)),
    ];
  } catch {
    // Keep empty state when CMS is unreachable.
  }

  return (
    <>
      <BlogHero content={BLOG_PAGE.hero} />
      <BlogsCatalogue
        posts={posts}
        tabs={tabs}
        featuredHeading={BLOG_PAGE.featuredHeading}
        gridHeading={BLOG_PAGE.gridHeading}
      />
      <BlogNewsletterCta content={BLOG_PAGE.newsletter} />
    </>
  );
}
