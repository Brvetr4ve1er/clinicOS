/**
 * Public API for blog posts. Wraps `lib/blog/mdx.ts` so consumers don't
 * touch the filesystem reader directly.
 *
 * All functions are server-only — they run at build time and read MDX from
 * `content/blog/<locale>/`. No runtime fetching.
 */

import "server-only";
import {
  getAllPostsRaw,
  getPostBySlugRaw,
  toMeta,
  type Post,
  type PostMeta,
  type PostLocale,
  type PostCategory,
} from "@/lib/blog/mdx";

export type { Post, PostMeta, PostLocale, PostCategory };

/** All published categories in display order — drives the index filter tabs. */
export const POST_CATEGORIES: PostCategory[] = [
  "Diabète",
  "Nutrition",
  "Thyroïde",
  "Prévention",
];

/** Index pages and JSON-LD use this metadata-only view. */
export async function getAllPosts(locale: PostLocale): Promise<PostMeta[]> {
  const posts = await getAllPostsRaw(locale);
  return posts.map(toMeta);
}

/** Article pages need the body in addition to meta. */
export async function getPostBySlug(
  slug: string,
  locale: PostLocale
): Promise<Post | null> {
  return getPostBySlugRaw(slug, locale);
}

/** Latest N posts (newest-first) for homepage teaser. */
export async function getLatestPosts(
  locale: PostLocale,
  count = 3
): Promise<PostMeta[]> {
  const all = await getAllPosts(locale);
  return all.slice(0, count);
}

/** Other posts in the same category (excluding the current slug). */
export async function getRelatedPosts(
  currentSlug: string,
  category: PostCategory,
  locale: PostLocale,
  count = 3
): Promise<PostMeta[]> {
  const all = await getAllPosts(locale);
  const sameCategory = all.filter(
    (p) => p.slug !== currentSlug && p.category === category
  );
  if (sameCategory.length >= count) return sameCategory.slice(0, count);
  // Fallback: pad with most recent posts from other categories.
  const fallback = all.filter((p) => p.slug !== currentSlug && p.category !== category);
  return [...sameCategory, ...fallback].slice(0, count);
}
