/**
 * Arabic blog index. Mirrors (fr)/blog/page.tsx — reuses Station B's
 * BlogIndexClient with locale="ar" and the AR post list.
 */

import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getAllPosts, POST_CATEGORIES } from "@/lib/data/posts";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "المدونة — التثقيف الصحي",
  description:
    "مقالات بقلم د. إبراهيم شرفية: السكري، التغذية، الغدة الدرقية، الوقاية. افهم لتعيش أفضل.",
  path: "/blog",
  locale: "ar",
});

export default async function ArBlogIndexPage() {
  const posts = await getAllPosts("ar");

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "المدونة", url: "/ar/blog" },
        ]}
      />
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              التثقيف الصحي
            </p>
            <h1 className="text-h1 md:text-display mt-3 balance">
              افهم لتعيش أفضل
            </h1>
            <p className="mt-4 text-lg text-muted-foreground pretty">
              مقالات بقلم د. شرفية لمساعدتك على فهم صحتك بشكل أفضل: السكري،
              التغذية، الغدة الدرقية، الوقاية.
            </p>
          </div>

          <div className="mt-12">
            <BlogIndexClient
              posts={posts}
              categories={POST_CATEGORIES}
              locale="ar"
            />
          </div>
        </div>
      </section>
    </>
  );
}
