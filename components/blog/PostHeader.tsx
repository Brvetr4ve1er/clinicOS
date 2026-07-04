import * as React from "react";
import { Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DOCTOR } from "@/lib/constants";
import { formatDateAr, formatDateFr } from "@/lib/utils";
import type { PostMeta } from "@/lib/data/posts";

export interface PostHeaderProps {
  post: PostMeta;
  locale?: "fr" | "ar";
}

const META_LABELS: Record<"fr" | "ar", { by: string; min: string }> = {
  fr: { by: "Par", min: "min de lecture" },
  ar: { by: "بقلم", min: "دقائق قراءة" },
};

export function PostHeader({ post, locale = "fr" }: PostHeaderProps) {
  const dateLabel =
    locale === "ar" ? formatDateAr(post.date) : formatDateFr(post.date);
  const labels = META_LABELS[locale];
  const authorName = locale === "ar" ? "د. إبراهيم شرفية" : DOCTOR.fullName;

  return (
    <header className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="soft">{post.category}</Badge>
      </div>

      <h1 className="text-h1 md:text-display balance">{post.title}</h1>

      <p className="text-lg text-muted-foreground pretty">{post.excerpt}</p>

      <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
        <div className="inline-flex items-center gap-1.5">
          <User className="size-4" aria-hidden="true" />
          <dt className="sr-only">{labels.by}</dt>
          <dd className="font-medium text-foreground">{authorName}</dd>
        </div>

        <div className="inline-flex items-center gap-1.5">
          <Calendar className="size-4" aria-hidden="true" />
          <dt className="sr-only">Date</dt>
          <dd>
            <time dateTime={post.date}>{dateLabel}</time>
          </dd>
        </div>

        <div className="inline-flex items-center gap-1.5">
          <Clock className="size-4" aria-hidden="true" />
          <dd>
            {post.readingTime} {labels.min}
          </dd>
        </div>
      </dl>
    </header>
  );
}
