import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost } from "@/types/blog-post";

interface BlogPostCardProps {
  post: BlogPost;
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-muted-border bg-white p-3 md:p-5 shadow-[0_1px_0_rgba(0,0,0,0.02)]">
      <Link
        href={`/blogs/${post.slug}`}
        className="group relative aspect-16/11 w-full shrink-0 overflow-hidden rounded-2xl bg-muted"
      >
        <Image
          src={post.coverImage}
          alt=""
          fill
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          sizes="(min-width: 1024px) 400px, 50vw"
        />
        <span className="absolute right-3 top-3 z-10 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
          {post.readTime}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h2 className="text-lg font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-xl">
          <Link
            href={`/blogs/${post.slug}`}
            className="transition-colors hover:text-brand"
          >
            {post.title}
          </Link>
        </h2>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {post.excerpt}
        </p>
        <p className="mt-5 text-xs font-medium text-muted-foreground sm:text-sm">
          {post.categoryLabel}
          <span className="mx-2 text-muted-border">·</span>
          {post.dateDisplay}
        </p>
        <Link
          href={`/blogs/${post.slug}`}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          Enter
          <ArrowRight className="h-4 w-4" strokeWidth={2.5} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
