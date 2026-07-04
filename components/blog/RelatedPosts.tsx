import * as React from "react";
import { PostCard } from "./PostCard";
import type { PostMeta } from "@/lib/data/posts";

export interface RelatedPostsProps {
  posts: PostMeta[];
  locale?: "fr" | "ar";
}

const TITLE: Record<"fr" | "ar", string> = {
  fr: "Articles connexes",
  ar: "مقالات ذات صلة",
};

export function RelatedPosts({ posts, locale = "fr" }: RelatedPostsProps) {
  if (posts.length === 0) return null;

  return (
    <section aria-labelledby="related-heading" className="space-y-6">
      <h2 id="related-heading" className="text-h2">
        {TITLE[locale]}
      </h2>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} locale={locale} />
        ))}
      </div>
    </section>
  );
}
