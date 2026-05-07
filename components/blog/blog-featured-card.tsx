import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/blog-post";

interface BlogFeaturedCardProps {
  post: BlogPost;
}

export function BlogFeaturedCard({ post }: BlogFeaturedCardProps) {
  return (
    <article className="flex flex-col gap-8 lg:flex-row lg:items-stretch bg-white p-3 md:p-6 rounded-2xl lg:gap-12">
      <Link
        href={`/blogs/${post.slug}`}
        className="group relative block aspect-16/10 w-full shrink-0 overflow-hidden rounded-2xl bg-muted lg:aspect-auto lg:w-[min(100%,520px)] lg:max-w-[52%] lg:min-h-[320px]"
      >
        <Image
          src={post.coverImage}
          alt=""
          fill
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(min-width: 1024px) 520px, 100vw"
          priority
        />
        <span className="absolute right-4 top-4 z-10 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
          {post.readTime}
        </span>
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h2 className="text-2xl font-bold leading-tight tracking-[-0.03em] text-foreground sm:text-3xl lg:text-[32px]">
          <Link
            href={`/blogs/${post.slug}`}
            className="transition-colors hover:text-brand"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {post.excerpt}
        </p>
        <p className="mt-6 text-sm font-medium text-muted-foreground">
          {post.categoryLabel}
          <span className="mx-2 text-muted-border">·</span>
          {post.dateDisplay}
        </p>
      </div>
    </article>
  );
}
