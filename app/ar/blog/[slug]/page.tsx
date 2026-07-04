/**
 * Arabic blog article detail. Mirrors (fr)/blog/[slug]/page.tsx — reuses
 * Station B's PostHeader / PostBody / AuthorBio / RelatedPosts / TableOfContents
 * with locale="ar" and the AR post bundle.
 */

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { AuthorBio } from "@/components/blog/AuthorBio";
import { PostBody } from "@/components/blog/PostBody";
import { PostHeader } from "@/components/blog/PostHeader";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ArticleSchema } from "@/components/seo/ArticleSchema";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";
import { buildPageMetadata } from "@/components/seo/metadata";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPosts,
} from "@/lib/data/posts";
import { getBlogCover } from "@/lib/data/assets";
import { buildReservationWhatsApp } from "@/lib/utils/whatsapp";

interface PageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const posts = await getAllPosts("ar");
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug, "ar");
  if (!post) return { title: "المقال غير موجود" };

  const cover = post.coverImage ?? getBlogCover(post.slug);

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    locale: "ar",
    ogImage: cover,
    keywords: [post.category, "السكري", "قسنطينة", "د. شرفية"],
    article: {
      publishedTime: post.date,
      modifiedTime: post.date,
      author: "Dr Brahim Cherfia",
    },
  });
}

const CTA_COPY = {
  title: "هل لديك أسئلة؟",
  sub: "احجز موعدًا — سأجيب عليها خلال الاستشارة.",
  cta: "احجز موعدًا عبر واتساب",
};

export default async function ArBlogArticlePage({ params }: PageProps) {
  const post = await getPostBySlug(params.slug, "ar");
  if (!post) notFound();

  const related = await getRelatedPosts(post.slug, post.category, "ar", 3);
  const waHref = buildReservationWhatsApp({ firstName: "", locale: "ar" });

  return (
    <>
      <ArticleSchema post={post} locale="ar" />
      <BreadcrumbSchema
        items={[
          { name: "الرئيسية", url: "/ar" },
          { name: "المدونة", url: "/ar/blog" },
          { name: post.title, url: `/ar/blog/${post.slug}` },
        ]}
      />
      <div className="section">
        <div className="container">
          {/* Back link */}
          <div className="mb-8">
            <Link
              href="/ar/blog"
              className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-4 rotate-180" aria-hidden="true" />
              العودة إلى المدونة
            </Link>
          </div>

          {/* Two-column on desktop: TOC right rail (RTL), content left */}
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
            <aside className="order-2 lg:order-1">
              <div className="lg:sticky lg:top-24">
                <TableOfContents source={post.body} locale="ar" />
              </div>
            </aside>

            <article className="order-1 min-w-0 max-w-3xl lg:order-2">
              <PostHeader post={post} locale="ar" />

              <div className="mt-10">
                <PostBody source={post.body} />
              </div>

              <hr className="my-12 border-border" />

              <AuthorBio locale="ar" />
            </article>
          </div>

          {/* Related */}
          <div className="mt-20">
            <RelatedPosts posts={related} locale="ar" />
          </div>

          {/* CTA */}
          <div className="mt-20">
            <div className="hero-gradient pattern-overlay relative overflow-hidden rounded-3xl px-8 py-12 text-center text-white md:px-12 md:py-16">
              <div className="relative z-10 mx-auto max-w-xl">
                <h2 className="text-h2 text-white balance">{CTA_COPY.title}</h2>
                <p className="mt-3 text-white/85 pretty">{CTA_COPY.sub}</p>
                <div className="mt-7 flex justify-center">
                  <Button asChild variant="whatsapp" size="xl">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cta-source="blog_cta"
                    >
                      <WhatsAppIcon className="size-5" />
                      {CTA_COPY.cta}
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
