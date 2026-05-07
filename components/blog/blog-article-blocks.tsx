import type { BlogContentBlock } from "@/types/blog-post";
import Image from "next/image";
import Link from "next/link";

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="my-6 overflow-x-auto rounded-xl border border-white/10 bg-[#1e1e1e] px-4 py-5 text-[13px] leading-[1.65] shadow-inner sm:px-5 sm:text-sm">
      <code className="font-mono text-[#e4e4e4] whitespace-pre">{code}</code>
    </pre>
  );
}

function InlineRichText({
  chunks,
}: {
  chunks: Array<{
    text: string;
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
    strikethrough?: boolean;
    code?: boolean;
    href?: string;
  }>;
}) {
  return (
    <>
      {chunks.map((chunk, i) => {
        let className = "";
        if (chunk.bold) className += " font-semibold";
        if (chunk.italic) className += " italic";
        if (chunk.underline) className += " underline underline-offset-2";
        if (chunk.strikethrough) className += " line-through";
        if (chunk.code)
          className += " rounded bg-muted px-1 py-0.5 font-mono text-[0.92em]";

        const content = (
          <span key={i} className={className.trim() || undefined}>
            {chunk.text}
          </span>
        );

        if (chunk.href) {
          const isExternal =
            chunk.href.startsWith("http://") ||
            chunk.href.startsWith("https://");
          if (isExternal) {
            return (
              <a
                key={i}
                href={chunk.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline underline-offset-2 hover:text-brand-hover"
              >
                {content}
              </a>
            );
          }
          return (
            <Link
              key={i}
              href={chunk.href}
              className="text-brand underline underline-offset-2 hover:text-brand-hover"
            >
              {content}
            </Link>
          );
        }

        return content;
      })}
    </>
  );
}

export function BlogArticleBlocks({ blocks }: { blocks: BlogContentBlock[] }) {
  return (
    <div className="max-w-none">
      {blocks.map((block, i) => {
        if (block.type === "paragraph") {
          const children =
            "children" in block
              ? block.children
              : [{ text: "text" in block ? block.text : "" }];
          return (
            <p
              key={i}
              className="text-base leading-relaxed text-foreground/90 sm:text-lg [&+p]:mt-5"
            >
              <InlineRichText chunks={children} />
            </p>
          );
        }
        if (block.type === "heading") {
          const HeadingTag =
            "level" in block && block.level && block.level >= 3 ? "h3" : "h2";
          const children =
            "children" in block
              ? block.children
              : [{ text: "text" in block ? block.text : "" }];
          return (
            <HeadingTag
              key={i}
              className="mb-4 mt-10 scroll-mt-24 text-base font-bold uppercase tracking-[0.06em] text-foreground first:mt-0 sm:text-lg"
            >
              <InlineRichText chunks={children} />
            </HeadingTag>
          );
        }
        if (block.type === "list") {
          const ListTag = block.format === "ordered" ? "ol" : "ul";
          return (
            <ListTag
              key={i}
              className="my-5 list-inside space-y-2 text-base leading-relaxed text-foreground/90 sm:text-lg"
            >
              {block.items.map((item, index) => (
                <li
                  key={index}
                  className={
                    block.format === "unordered" ? "list-disc" : "list-decimal"
                  }
                >
                  <InlineRichText chunks={item} />
                </li>
              ))}
            </ListTag>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={i}
              className="my-6 border-l-4 border-brand/30 pl-4 text-base italic leading-relaxed text-foreground/80 sm:text-lg"
            >
              <InlineRichText chunks={block.children} />
            </blockquote>
          );
        }
        if (block.type === "image") {
          return (
            <figure
              key={i}
              className="my-6 overflow-hidden rounded-2xl border border-muted-border bg-muted"
            >
              <div className="relative aspect-16/10 w-full">
                <Image
                  src={block.url}
                  alt={block.alt ?? ""}
                  fill
                  className="object-contain object-center"
                  sizes="(min-width: 1024px) 900px, 100vw"
                />
              </div>
              {block.caption ? (
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                  {block.caption}
                </figcaption>
              ) : null}
            </figure>
          );
        }
        return <CodeBlock key={i} code={block.code} />;
      })}
    </div>
  );
}
