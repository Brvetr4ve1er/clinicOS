import type { Metadata } from "next";
import { BlogIndexClient } from "@/components/blog/BlogIndexClient";
import { getAllPosts, POST_CATEGORIES } from "@/lib/data/posts";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blog — Éducation Santé",
  description:
    "Articles écrits par Dr Brahim Cherfia : diabète, nutrition, thyroïde, prévention. Comprendre pour mieux vivre.",
  alternates: {
    canonical: "/blog",
    languages: {
      fr: "/blog",
      ar: "/ar/blog",
    },
  },
  openGraph: {
    title: "Blog — Éducation Santé",
    description:
      "Articles écrits par Dr Brahim Cherfia : diabète, nutrition, thyroïde, prévention.",
    url: `${SITE.url}/blog`,
    type: "website",
  },
};

export default async function BlogIndexPage() {
  const posts = await getAllPosts("fr");

  return (
    <main id="main">
      <section className="section">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Éducation Santé
            </p>
            <h1 className="text-h1 md:text-display mt-3 balance">
              Comprendre pour mieux vivre
            </h1>
            <p className="mt-4 text-lg text-muted-foreground pretty">
              Articles écrits par Dr Cherfia pour vous aider à mieux comprendre
              votre santé : diabète, nutrition, thyroïde, prévention.
            </p>
          </div>

          <div className="mt-12">
            <BlogIndexClient
              posts={posts}
              categories={POST_CATEGORIES}
              locale="fr"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
