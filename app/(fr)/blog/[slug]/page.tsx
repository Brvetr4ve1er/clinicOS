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
import { SITE } from "@/lib/constants";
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
  const posts = await getAllPosts("fr");
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug, "fr");
  if (!post) return { title: "Article introuvable" };

  const cover = post.coverImage ?? getBlogCover(post.slug);
  const url = `${SITE.url}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
      languages: {
        fr: `/blog/${post.slug}`,
        ar: `/ar/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      publishedTime: post.date,
      authors: ["Dr Brahim Cherfia"],
      images: [{ url: cover, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [cover],
    },
  };
}

const CTA_COPY = {
  title: "Vous avez des questions ?",
  sub: "Prenez rendez-vous — j'y réponds en consultation.",
  cta: "Prendre rendez-vous sur WhatsApp",
};

export default async function BlogArticlePage({ params }: PageProps) {
  const post = await getPostBySlug(params.slug, "fr");
  if (!post) notFound();

  const related = await getRelatedPosts(post.slug, post.category, "fr", 3);
  const waHref = buildReservationWhatsApp({ firstName: "", locale: "fr" });

  return (
    <main id="main" className="section">
      <div className="container">
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Retour au blog
          </Link>
        </div>

        {/* Two-column on desktop: TOC left rail, content right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[220px_minmax(0,1fr)]">
          {/* TOC */}
          <aside className="order-2 lg:order-1">
            <div className="lg:sticky lg:top-24">
              <TableOfContents source={post.body} locale="fr" />
            </div>
          </aside>

          {/* Article column */}
          <article className="order-1 min-w-0 max-w-3xl lg:order-2">
            <PostHeader post={post} locale="fr" />

            <div className="mt-10">
              <PostBody source={post.body} />
            </div>

            <hr className="my-12 border-border" />

            <AuthorBio locale="fr" />
          </article>
        </div>

        {/* Related */}
        <div className="mt-20">
          <RelatedPosts posts={related} locale="fr" />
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
    </main>
  );
}
