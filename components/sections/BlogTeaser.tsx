import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PostCard } from "@/components/blog/PostCard";
import { cn } from "@/lib/utils";
import { getLatestPosts } from "@/lib/data/posts";

export interface BlogTeaserProps {
  locale?: "fr" | "ar";
  className?: string;
}

const COPY = {
  fr: {
    superlabel: "Éducation santé",
    title: "Comprendre pour mieux vivre",
    subtitle:
      "Articles écrits par Dr Cherfia pour vous aider à mieux comprendre votre santé.",
    cta: "Voir tous les articles",
    blogHref: "/blog",
  },
  ar: {
    superlabel: "التثقيف الصحي",
    title: "نفهم لنعيش أفضل",
    subtitle: "مقالات بقلم د. شرفية لمساعدتكم على فهم صحتكم بشكل أفضل.",
    cta: "عرض كل المقالات",
    blogHref: "/ar/blog",
  },
} as const;

/**
 * Homepage section — 3-card teaser of latest blog posts.
 * RSC: reads the manifest at build time, no client-side fetching.
 */
export async function BlogTeaser({
  locale = "fr",
  className,
}: BlogTeaserProps) {
  const posts = await getLatestPosts(locale, 3);
  const c = COPY[locale];

  if (posts.length === 0) return null;

  return (
    <section
      id="blog-teaser"
      className={cn("section section-alt", className)}
      aria-labelledby="blog-teaser-heading"
    >
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            {c.superlabel}
          </p>
          <h2 id="blog-teaser-heading" className="text-h2 mt-3 balance">
            {c.title}
          </h2>
          <p className="mt-3 text-muted-foreground pretty">{c.subtitle}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" size="lg">
            <Link href={c.blogHref}>
              {c.cta}
              <ArrowRight
                className={cn("size-4", locale === "ar" && "rotate-180")}
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
