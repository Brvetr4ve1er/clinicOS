import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn, formatDateFr, formatDateAr, withBasePath } from "@/lib/utils";
import type { PostMeta } from "@/lib/data/posts";
import { getBlogCover } from "@/lib/data/assets";

export interface PostCardProps {
  post: PostMeta;
  /** "fr" | "ar" — controls date locale and "Read more" copy. */
  locale?: "fr" | "ar";
  className?: string;
}

const READ_MORE: Record<"fr" | "ar", string> = {
  fr: "Lire l'article",
  ar: "اقرأ المقال",
};

const MIN_LABEL: Record<"fr" | "ar", string> = {
  fr: "min",
  ar: "د",
};

export function PostCard({ post, locale = "fr", className }: PostCardProps) {
  const href = `${locale === "ar" ? "/ar" : ""}/blog/${post.slug}`;
  const dateLabel =
    locale === "ar" ? formatDateAr(post.date) : formatDateFr(post.date);
  const cover = post.coverImage ?? getBlogCover(post.slug);

  return (
    <Card
      className={cn(
        "group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md",
        className
      )}
    >
      {/* Cover — uses standard <img> with brand-color fallback background.
          If the file is absent, the bg-primary-light parent shows through. */}
      <Link href={href} className="block" aria-label={post.title}>
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-primary-light">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(cover)}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-2">
          <Badge variant="soft">{post.category}</Badge>
        </div>

        <Link href={href} className="group/title">
          <h3 className="font-display text-xl leading-snug text-foreground transition-colors group-hover/title:text-primary">
            {post.title}
          </h3>
        </Link>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="size-3.5" aria-hidden="true" />
              <time dateTime={post.date}>{dateLabel}</time>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3.5" aria-hidden="true" />
              {post.readingTime} {MIN_LABEL[locale]}
            </span>
          </div>

          <Link
            href={href}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-accent"
          >
            {READ_MORE[locale]}
            <ArrowRight
              className={cn(
                "size-3.5 transition-transform group-hover:translate-x-0.5",
                locale === "ar" && "rotate-180"
              )}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </Card>
  );
}
