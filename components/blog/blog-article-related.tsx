import { BlogPostCard } from "@/components/blog/blog-post-card";
import { BrandButton } from "@/components/ui/brand-button";
import { Container } from "@/components/ui/container";
import type { BlogPost } from "@/types/blog-post";

export function BlogArticleRelated({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="border-t border-muted-border bg-muted/50 py-14 sm:py-16 lg:py-20">
      <Container className="max-w-[1280px]">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-2xl font-bold tracking-[-0.03em] text-foreground sm:text-3xl">
            More articles from us
          </h2>
          <BrandButton href="/blogs" variant="solid">
            All Articles
          </BrandButton>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {posts.map((post) => (
            <BlogPostCard key={post.id} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
