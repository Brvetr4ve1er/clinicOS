import * as React from "react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { cn, slugify } from "@/lib/utils";

export interface PostBodyProps {
  /** Raw MDX source (frontmatter stripped). */
  source: string;
  className?: string;
}

/**
 * Renders MDX with our prose styling. Adds anchor ids to H2/H3 so the
 * `TableOfContents` component can scroll to them.
 */
export function PostBody({ source, className }: PostBodyProps) {
  return (
    <div
      className={cn(
        "prose prose-neutral max-w-none",
        "prose-headings:font-display prose-headings:tracking-tight",
        "prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-2xl md:prose-h2:text-3xl",
        "prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-xl",
        "prose-p:leading-relaxed",
        "prose-a:font-medium prose-a:text-primary hover:prose-a:text-accent prose-a:no-underline hover:prose-a:underline",
        "prose-strong:text-foreground prose-strong:font-semibold",
        "prose-ul:my-6 prose-li:my-1.5",
        "prose-blockquote:border-primary prose-blockquote:not-italic prose-blockquote:text-foreground/80",
        className
      )}
    >
      <MDXRemote source={source} components={mdxComponents} />
    </div>
  );
}

/** Custom MDX renderers — inject heading ids for the TOC anchors. */
const mdxComponents = {
  h2: ({ children, ...rest }: React.HTMLAttributes<HTMLHeadingElement>) => {
    const text = childrenToText(children);
    const id = slugify(text);
    return (
      <h2 id={id} {...rest}>
        {children}
      </h2>
    );
  },
  h3: ({ children, ...rest }: React.HTMLAttributes<HTMLHeadingElement>) => {
    const text = childrenToText(children);
    const id = slugify(text);
    return (
      <h3 id={id} {...rest}>
        {children}
      </h3>
    );
  },
};

function childrenToText(node: React.ReactNode): string {
  if (node == null) return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(childrenToText).join("");
  if (typeof node === "object" && "props" in (node as unknown as Record<string, unknown>)) {
    const props = (node as unknown as { props: { children?: React.ReactNode } }).props;
    return childrenToText(props.children);
  }
  return "";
}
