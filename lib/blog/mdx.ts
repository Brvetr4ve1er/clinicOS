/**
 * Filesystem MDX reader — runs at build time only.
 *
 * Scans `content/blog/<locale>/*.mdx`, parses frontmatter with `gray-matter`,
 * and returns typed Post objects. No runtime fetching, no network access.
 *
 * Used by `lib/data/posts.ts` and by `app/(fr)/blog/**` pages.
 */

import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { readingTime as readingTimeFromText } from "@/lib/utils";

export type PostLocale = "fr" | "ar";
export type PostCategory = "Diabète" | "Nutrition" | "Thyroïde" | "Prévention";

export interface PostFrontmatter {
  title: string;
  slug: string;
  category: PostCategory;
  excerpt: string;
  date: string; // ISO
  readingTime?: number;
  locale: PostLocale;
  coverImage?: string;
}

export interface Post extends PostFrontmatter {
  /** Computed at read-time when not present in frontmatter. */
  readingTime: number;
  /** Raw MDX source, frontmatter already stripped. */
  body: string;
}

export type PostMeta = Omit<Post, "body">;

const CONTENT_ROOT = path.join(process.cwd(), "content", "blog");

/** Memoise per-locale results across a build invocation. */
const cache = new Map<PostLocale, Post[]>();

async function readAllForLocale(locale: PostLocale): Promise<Post[]> {
  if (cache.has(locale)) return cache.get(locale)!;

  const dir = path.join(CONTENT_ROOT, locale);
  let files: string[] = [];
  try {
    files = await fs.readdir(dir);
  } catch {
    // Locale directory missing — return empty list rather than throw.
    cache.set(locale, []);
    return [];
  }

  const posts: Post[] = [];
  for (const file of files) {
    if (!file.endsWith(".mdx")) continue;
    const fullPath = path.join(dir, file);
    const raw = await fs.readFile(fullPath, "utf8");
    const { data, content } = matter(raw);
    const fm = data as Partial<PostFrontmatter>;

    // Derive slug from filename if frontmatter doesn't supply one.
    const slug = fm.slug ?? file.replace(/\.mdx$/i, "");

    if (!fm.title || !fm.category || !fm.excerpt || !fm.date) {
      // Skip malformed entries silently — author error, not a runtime failure.
      continue;
    }

    posts.push({
      title: fm.title,
      slug,
      category: fm.category as PostCategory,
      excerpt: fm.excerpt,
      date: fm.date,
      readingTime: fm.readingTime ?? readingTimeFromText(content),
      locale,
      coverImage: fm.coverImage,
      body: content,
    });
  }

  // Sort newest-first by ISO date string.
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  cache.set(locale, posts);
  return posts;
}

export async function getAllPostsRaw(locale: PostLocale): Promise<Post[]> {
  return readAllForLocale(locale);
}

export async function getPostBySlugRaw(
  slug: string,
  locale: PostLocale
): Promise<Post | null> {
  const all = await readAllForLocale(locale);
  return all.find((p) => p.slug === slug) ?? null;
}

/** Strip the body — useful for index pages, RSC payload size. */
export function toMeta(post: Post): PostMeta {
  const { body, ...meta } = post;
  void body;
  return meta;
}
